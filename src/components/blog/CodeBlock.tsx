"use client";

import { useMemo, useState, type ReactNode } from "react";
import { Check, Copy, Terminal, FileCode2, ShieldAlert, ShieldCheck } from "lucide-react";
import type { CodeLanguage, CodeTone } from "@/data/posts";

interface CodeBlockProps {
  code: string;
  language: CodeLanguage;
  filename?: string;
  label?: string;
  tone?: CodeTone;
}

type TokenKind =
  | "plain"
  | "comment"
  | "string"
  | "keyword"
  | "number"
  | "property"
  | "flag"
  | "command"
  | "url";

const TOKEN_CLASSES: Record<TokenKind, string> = {
  plain: "text-[#e2e8f0]",
  comment: "text-[#64748b] italic",
  string: "text-[#4ade80]",
  keyword: "text-[#38bdf8]",
  number: "text-[#f87171]",
  property: "text-[#93c5fd]",
  flag: "text-[#38bdf8]",
  command: "text-[#4ade80]",
  url: "text-[#7dd3fc] underline decoration-[#38bdf8]/30 underline-offset-2",
};

const JS_KEYWORDS = new Set([
  "const",
  "let",
  "var",
  "async",
  "await",
  "return",
  "export",
  "default",
  "import",
  "from",
  "function",
  "if",
  "else",
  "true",
  "false",
  "null",
  "undefined",
  "process",
  "env",
  "new",
  "type",
]);

function tokenizeJsLine(line: string): Array<{ kind: TokenKind; text: string }> {
  const tokens: Array<{ kind: TokenKind; text: string }> = [];
  let i = 0;

  while (i < line.length) {
    const ch = line[i];

    // Single-line comment
    if (ch === "/" && line[i + 1] === "/") {
      tokens.push({ kind: "comment", text: line.slice(i) });
      break;
    }

    // JSDoc / block comment line
    if (
      (ch === "/" && line[i + 1] === "*") ||
      (i === line.search(/\S/) && ch === "*")
    ) {
      const end = line.indexOf("*/", i);
      if (end !== -1) {
        tokens.push({ kind: "comment", text: line.slice(i, end + 2) });
        i = end + 2;
        continue;
      }
      tokens.push({ kind: "comment", text: line.slice(i) });
      break;
    }

    // Strings (single, double, backtick)
    if (ch === "'" || ch === '"' || ch === "`") {
      const quote = ch;
      let j = i + 1;
      while (j < line.length) {
        if (line[j] === "\\") {
          j += 2;
          continue;
        }
        if (line[j] === quote) {
          j += 1;
          break;
        }
        j += 1;
      }
      tokens.push({ kind: "string", text: line.slice(i, j) });
      i = j;
      continue;
    }

    // Numbers
    if (/\d/.test(ch) && (i === 0 || !/[A-Za-z0-9_$]/.test(line[i - 1]))) {
      let j = i;
      while (j < line.length && /[\d._]/.test(line[j])) j += 1;
      tokens.push({ kind: "number", text: line.slice(i, j) });
      i = j;
      continue;
    }

    // Identifiers / keywords / object keys
    if (/[A-Za-z_$]/.test(ch)) {
      let j = i;
      while (j < line.length && /[A-Za-z0-9_$]/.test(line[j])) j += 1;
      const word = line.slice(i, j);
      const rest = line.slice(j);
      if (JS_KEYWORDS.has(word)) {
        tokens.push({ kind: "keyword", text: word });
      } else if (/^\s*:/.test(rest)) {
        tokens.push({ kind: "property", text: word });
      } else if (/^\s*\(/.test(rest)) {
        tokens.push({ kind: "keyword", text: word });
      } else {
        tokens.push({ kind: "plain", text: word });
      }
      i = j;
      continue;
    }

    // Single punctuation/whitespace character (merged with previous plain token)
    const prev = tokens[tokens.length - 1];
    if (prev && prev.kind === "plain") {
      prev.text += ch;
    } else {
      tokens.push({ kind: "plain", text: ch });
    }
    i += 1;
  }

  return tokens;
}

function tokenizeBashLine(line: string): Array<{ kind: TokenKind; text: string }> {
  const tokens: Array<{ kind: TokenKind; text: string }> = [];
  const trimmedStart = line.search(/\S/);
  if (trimmedStart !== -1 && line[trimmedStart] === "#") {
    return [{ kind: "comment", text: line }];
  }

  let i = 0;
  let expectCommand = true;

  while (i < line.length) {
    const ch = line[i];

    if (ch === " " || ch === "\t") {
      let j = i;
      while (j < line.length && (line[j] === " " || line[j] === "\t")) j += 1;
      tokens.push({ kind: "plain", text: line.slice(i, j) });
      i = j;
      continue;
    }

    if (ch === "|") {
      tokens.push({ kind: "keyword", text: "|" });
      expectCommand = true;
      i += 1;
      continue;
    }

    if (ch === '"' || ch === "'") {
      const quote = ch;
      let j = i + 1;
      while (j < line.length) {
        if (line[j] === "\\" && quote === '"') {
          j += 2;
          continue;
        }
        if (line[j] === quote) {
          j += 1;
          break;
        }
        j += 1;
      }
      tokens.push({ kind: "string", text: line.slice(i, j) });
      expectCommand = false;
      i = j;
      continue;
    }

    let j = i;
    while (j < line.length && !/[\s|]/.test(line[j])) j += 1;
    const word = line.slice(i, j);

    if (expectCommand) {
      tokens.push({ kind: "command", text: word });
      expectCommand = false;
    } else if (/^https?:\/\//.test(word)) {
      tokens.push({ kind: "url", text: word });
    } else if (word.startsWith("-")) {
      tokens.push({ kind: "flag", text: word });
    } else {
      tokens.push({ kind: "plain", text: word });
    }
    i = j;
  }

  return tokens;
}

const PYTHON_KEYWORDS = new Set([
  "class",
  "def",
  "from",
  "import",
  "return",
  "if",
  "elif",
  "else",
  "True",
  "False",
  "None",
  "and",
  "or",
  "not",
  "in",
  "is",
  "as",
  "with",
  "try",
  "except",
  "pass",
]);

function tokenizePythonLine(line: string): Array<{ kind: TokenKind; text: string }> {
  const tokens: Array<{ kind: TokenKind; text: string }> = [];
  let i = 0;

  while (i < line.length) {
    const ch = line[i];

    // Single-line comment
    if (ch === "#") {
      tokens.push({ kind: "comment", text: line.slice(i) });
      break;
    }

    // Strings (single or double quotes)
    if (ch === "'" || ch === '"') {
      const quote = ch;
      let j = i + 1;
      while (j < line.length) {
        if (line[j] === "\\") {
          j += 2;
          continue;
        }
        if (line[j] === quote) {
          j += 1;
          break;
        }
        j += 1;
      }
      tokens.push({ kind: "string", text: line.slice(i, j) });
      i = j;
      continue;
    }

    // Numbers
    if (/\d/.test(ch) && (i === 0 || !/[A-Za-z0-9_]/.test(line[i - 1]))) {
      let j = i;
      while (j < line.length && /[\d._]/.test(line[j])) j += 1;
      tokens.push({ kind: "number", text: line.slice(i, j) });
      i = j;
      continue;
    }

    // Identifiers / keywords / function calls
    if (/[A-Za-z_]/.test(ch)) {
      let j = i;
      while (j < line.length && /[A-Za-z0-9_]/.test(line[j])) j += 1;
      const word = line.slice(i, j);
      const rest = line.slice(j);
      if (PYTHON_KEYWORDS.has(word)) {
        tokens.push({ kind: "keyword", text: word });
      } else if (/^\s*=/.test(rest) && !/^\s*==/.test(rest)) {
        tokens.push({ kind: "property", text: word });
      } else if (/^\s*\(/.test(rest)) {
        tokens.push({ kind: "keyword", text: word });
      } else {
        tokens.push({ kind: "plain", text: word });
      }
      i = j;
      continue;
    }

    const prev = tokens[tokens.length - 1];
    if (prev && prev.kind === "plain") {
      prev.text += ch;
    } else {
      tokens.push({ kind: "plain", text: ch });
    }
    i += 1;
  }

  return tokens;
}

function renderHighlightedLines(code: string, language: CodeLanguage): ReactNode[] {
  const lines = code.replace(/\r\n/g, "\n").split("\n");
  return lines.map((line, lineIdx) => {
    const tokens =
      language === "js" || language === "ts" || language === "json"
        ? tokenizeJsLine(line)
        : language === "python"
        ? tokenizePythonLine(line)
        : language === "bash"
        ? tokenizeBashLine(line)
        : [{ kind: "plain" as const, text: line }];

    return (
      <span key={lineIdx} className="block min-h-[1.5em]">
        {tokens.length === 0 ? (
          "\n"
        ) : (
          tokens.map((tok, tokIdx) => (
            <span key={tokIdx} className={TOKEN_CLASSES[tok.kind]}>
              {tok.text}
            </span>
          ))
        )}
      </span>
    );
  });
}

export default function CodeBlock({
  code,
  language,
  filename,
  label,
  tone = "default",
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const highlighted = useMemo(
    () => renderHighlightedLines(code, language),
    [code, language]
  );

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      try {
        const textarea = document.createElement("textarea");
        textarea.value = code;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
      } catch {
        setCopied(false);
      }
    }
  }

  const isTerminal = language === "bash";
  const lineCount = code.replace(/\r\n/g, "\n").split("\n").length;
  const showLineNumbers = !isTerminal && lineCount > 4;

  const toneStyles = {
    default: {
      panel: "",
      cornerTL: "border-[#22c55e]",
      cornerBR: "border-[#38bdf8]",
      header: "border-white/[0.08] bg-[#0b0d12]/80",
      badge: null as null | { text: string; classes: string; Icon: typeof ShieldAlert },
    },
    vulnerable: {
      panel: "border-[#ef4444]/30",
      cornerTL: "border-[#ef4444]",
      cornerBR: "border-[#ef4444]",
      header: "border-[#ef4444]/20 bg-[#ef4444]/[0.07]",
      badge: {
        text: "Vulnerable",
        classes: "border-[#ef4444]/30 bg-[#ef4444]/10 text-[#fca5a5]",
        Icon: ShieldAlert,
      },
    },
    safe: {
      panel: "border-[#22c55e]/30",
      cornerTL: "border-[#22c55e]",
      cornerBR: "border-[#22c55e]",
      header: "border-[#22c55e]/20 bg-[#22c55e]/[0.07]",
      badge: {
        text: "Safe",
        classes: "border-[#22c55e]/30 bg-[#22c55e]/10 text-[#4ade80]",
        Icon: ShieldCheck,
      },
    },
  }[tone];

  const ToneBadgeIcon = toneStyles.badge?.Icon;

  return (
    <div className={`voxel-panel group my-6 overflow-hidden rounded-sm ${toneStyles.panel}`}>
      <span
        aria-hidden="true"
        className={`voxel-corner left-0 top-0 border-l-2 border-t-2 ${toneStyles.cornerTL}`}
      />
      <span
        aria-hidden="true"
        className={`voxel-corner bottom-0 right-0 border-b-2 border-r-2 ${toneStyles.cornerBR}`}
      />

      <div className={`flex items-center justify-between gap-3 border-b px-4 py-2.5 ${toneStyles.header}`}>
        <div className="flex min-w-0 items-center gap-2.5">
          {isTerminal ? (
            <Terminal className="h-3.5 w-3.5 shrink-0 text-[#4ade80]" aria-hidden="true" />
          ) : (
            <FileCode2
              className={`h-3.5 w-3.5 shrink-0 ${
                tone === "vulnerable"
                  ? "text-[#f87171]"
                  : tone === "safe"
                  ? "text-[#4ade80]"
                  : "text-[#38bdf8]"
              }`}
              aria-hidden="true"
            />
          )}
          <span className="truncate font-mono text-xs text-[#e2e8f0]">
            {filename ?? language}
          </span>
          {toneStyles.badge && ToneBadgeIcon && (
            <span
              className={`inline-flex shrink-0 items-center gap-1 rounded-sm border px-1.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider ${toneStyles.badge.classes}`}
            >
              <ToneBadgeIcon className="h-3 w-3 shrink-0" aria-hidden="true" />
              <span>{toneStyles.badge.text}</span>
            </span>
          )}
          {label && (
            <span className="hidden rounded-sm border border-white/[0.09] bg-white/[0.03] px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#7c8ca3] sm:inline-block">
              {label}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={handleCopy}
          aria-label={copied ? "Code copied" : "Copy code to clipboard"}
          className="btn-voxel-secondary inline-flex shrink-0 items-center gap-1.5 rounded-sm border border-white/[0.12] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] font-medium text-[#cbd5e1]"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-[#22c55e]" aria-hidden="true" />
              <span className="text-[#4ade80]">Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5 text-[#94a3b8]" aria-hidden="true" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      <div className="overflow-x-auto bg-[#080a0f]/90">
        <div className="flex min-w-max py-4 pr-5 font-mono text-[12.5px] leading-[1.65] sm:text-[13px]">
          {showLineNumbers && (
            <div
              aria-hidden="true"
              className="select-none border-r border-white/[0.06] pl-4 pr-3.5 text-right text-[#475569]"
            >
              {Array.from({ length: lineCount }, (_, idx) => (
                <span key={idx} className="block min-h-[1.5em]">
                  {idx + 1}
                </span>
              ))}
            </div>
          )}
          <pre className={showLineNumbers ? "pl-4" : "pl-4"}>
            <code>{highlighted}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}
