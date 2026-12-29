export type BlogAccent = "emerald" | "diamond" | "redstone";

export type BlogCategory = "Web Security" | "Next.js" | "Backend" | "Notes";

export type CodeLanguage = "js" | "ts" | "bash" | "json" | "text";

export interface InlineSegment {
  type: "text" | "code" | "strong" | "em" | "link";
  value: string;
  href?: string;
}

export interface RiskItem {
  number: string;
  title: string;
  headerBadge: string;
  summary: InlineSegment[];
  bullets?: InlineSegment[][];
  accent: BlogAccent;
}

export type BlogBlock =
  | {
      type: "paragraph";
      segments: InlineSegment[];
    }
  | {
      type: "callout";
      variant: "danger" | "warning" | "tip" | "info";
      title: string;
      segments?: InlineSegment[];
      items?: { lead: string; body: InlineSegment[] }[];
    }
  | {
      type: "risk-list";
      items: RiskItem[];
    }
  | {
      type: "list";
      items: InlineSegment[][];
    }
  | {
      type: "code";
      language: CodeLanguage;
      filename?: string;
      label?: string;
      code: string;
    };

export interface BlogSection {
  id: string;
  index: string;
  heading: string;
  accent?: BlogAccent;
  blocks: BlogBlock[];
}

export interface BlogPost {
  slug: string;
  title: string;
  summary: string;
  category: BlogCategory;
  tags: string[];
  publishedAt: string; // ISO YYYY-MM-DD
  displayDate: string;
  accent: BlogAccent;
  featured?: boolean;
  intro: InlineSegment[][];
  sections: BlogSection[];
  takeaway?: {
    title: string;
    segments: InlineSegment[];
  };
}

/** Convenience helpers to keep authoring future posts concise and type-safe. */
const t = (value: string): InlineSegment => ({ type: "text", value });
const c = (value: string): InlineSegment => ({ type: "code", value });
const b = (value: string): InlineSegment => ({ type: "strong", value });
const em = (value: string): InlineSegment => ({ type: "em", value });

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "nextjs-security-headers-guide",
    title:
      "Web Security Headers in Next.js: What Attackers Can Do Without Them (And How to Fix It)",
    summary:
      "A practical breakdown of the 5 browser-level attacks enabled by missing HTTP security headers in Next.js, plus production-ready next.config.mjs code covering what to add and what to avoid.",
    category: "Web Security",
    tags: ["Web Security", "Next.js", "HTTP Headers", "CSP", "HSTS"],
    publishedAt: "2026-12-30",
    displayDate: "Dec 30, 2026",
    accent: "emerald",
    featured: true,
    intro: [
      [
        t("Shipping a clean Next.js UI is only half the story. Whenever a browser loads your app, it looks at your "),
        b("HTTP response headers"),
        t(" to decide what to trust, what can embed your site, whether scripts are allowed to run, and how links share URLs."),
      ],
      [
        t("Without those headers, browsers fall back to permissive defaults. Here is a quick, practical cheat sheet covering the five real-world attacks that become possible, the exact "),
        c("next.config.mjs"),
        t(" configuration to drop into production, and the mistakes that commonly break sites."),
      ],
    ],
    sections: [
      {
        id: "the-5-risks",
        index: "01",
        heading: "The 5 Risks Without Security Headers",
        accent: "redstone",
        blocks: [
          {
            type: "paragraph",
            segments: [
              t("Think of HTTP security headers as browser-enforced guardrails. When they are missing, these five attacks require far less effort:"),
            ],
          },
          {
            type: "risk-list",
            items: [
              {
                number: "01",
                title: "Clickjacking",
                headerBadge: "Missing X-Frame-Options / CSP frame-ancestors",
                accent: "redstone",
                summary: [
                  t("An attacker can embed your real website inside an invisible "),
                  c("<iframe>"),
                  t(" on a fake site (e.g., a fake \"Win a Free Coupon!\" page). When a logged-in user clicks the fake button, they actually click a real button on your site underneath (like "),
                  em("Add to Cart"),
                  t(", "),
                  em("Place Order"),
                  t(", "),
                  em("Delete Account"),
                  t(", or "),
                  em("Change Email"),
                  t(")."),
                ],
              },
              {
                number: "02",
                title: "Full-Blast XSS if One Mistake Slips In",
                headerBadge: "Missing Content-Security-Policy",
                accent: "diamond",
                summary: [
                  t("React automatically escapes normal JSX text, keeping standard inputs safe. However, if you, a teammate, or an AI-generated component ever introduces just "),
                  em("one"),
                  t(" XSS hole—like "),
                  c("dangerouslySetInnerHTML"),
                  t(", an unvalidated "),
                  c("javascript:"),
                  t(" link, or a vulnerable third-party npm package—there is no safety net. An attacker's script can run freely to:"),
                ],
                bullets: [
                  [
                    t("Steal session cookies (if "),
                    c("HttpOnly"),
                    t(" is also missing) and hijack accounts."),
                  ],
                  [t("Secretly make API requests as the logged-in user.")],
                  [
                    t("Redirect visitors to phishing sites or swap checkout/payment forms for fake ones."),
                  ],
                ],
              },
              {
                number: "03",
                title: "Downgrade / Man-in-the-Middle Attacks",
                headerBadge: "Missing Strict-Transport-Security / HSTS",
                accent: "emerald",
                summary: [
                  t("If a user types your domain without "),
                  c("https://"),
                  t(" on untrusted public Wi-Fi, an attacker on the same network can intercept that first plain "),
                  c("http://"),
                  t(" request before Cloudflare redirects to "),
                  c("https://"),
                  t(", stealing cookies (if "),
                  c("Secure"),
                  t(" is missing) or serving a fake version of the site."),
                ],
              },
              {
                number: "04",
                title: "MIME-Sniffing Attacks",
                headerBadge: "Missing X-Content-Type-Options: nosniff",
                accent: "redstone",
                summary: [
                  t("If your site allows file uploads (like profile pictures or review images), an attacker could upload a file disguised as an image or "),
                  c(".txt"),
                  t(" file containing JavaScript. Without "),
                  c("nosniff"),
                  t(", browsers might \"guess\" the content type and execute it as code."),
                ],
              },
              {
                number: "05",
                title: "URL & Token Leakage",
                headerBadge: "Missing Referrer-Policy",
                accent: "diamond",
                summary: [
                  t("If a user lands on a sensitive URL containing an order ID, email, or password-reset token (e.g., "),
                  c("yoursite.com/reset?token=abc123"),
                  t(") and clicks an external link (like an Instagram or WhatsApp icon in the footer), the browser can send that full URL in the "),
                  c("Referer"),
                  t(" header to the third-party site—leaking the token into their server logs."),
                ],
              },
            ],
          },
        ],
      },
      {
        id: "what-to-add",
        index: "02",
        heading: "What to Add (Production-Ready next.config.mjs)",
        accent: "emerald",
        blocks: [
          {
            type: "paragraph",
            segments: [
              t("Drop the headers block below into "),
              c("next.config.mjs"),
              t(" (or adapt it into "),
              c("next.config.ts"),
              t(" if your project uses TypeScript config). The first five headers are safe to enforce immediately, while CSP starts in "),
              c("Report-Only"),
              t(" mode so nothing breaks unexpectedly."),
            ],
          },
          {
            type: "code",
            language: "js",
            filename: "next.config.mjs",
            label: "Next.js config",
            code: `/** @type {import('next').NextConfig} */
const nextConfig = {
  // Hide the "X-Powered-By: Next.js" response header
  poweredByHeader: false,

  // Strip console.log calls in production builds
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },

  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          // Zero-risk baseline headers (safe to enforce immediately)
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },

          // Start CSP in Report-Only mode so you don't break scripts/fonts/animations.
          // Check DevTools -> Console, tune allowlists, then rename to 'Content-Security-Policy'.
          {
            key: 'Content-Security-Policy-Report-Only',
            value:
              "default-src 'self'; frame-ancestors 'none'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self' data: https:; connect-src 'self' https:;",
          },
        ],
      },
    ];
  },
};

export default nextConfig;`,
          },
          {
            type: "callout",
            variant: "tip",
            title: "Rollout tip for Next.js apps",
            segments: [
              t("Keep "),
              c("Content-Security-Policy-Report-Only"),
              t(" active for a few days while clicking through every route, font, GSAP animation, modal, and API call. Once DevTools Console shows zero false-positive violations, rename the header key to "),
              c("Content-Security-Policy"),
              t("."),
            ],
          },
        ],
      },
      {
        id: "what-not-to-do",
        index: "03",
        heading: "What NOT to Do (Common Mistakes)",
        accent: "redstone",
        blocks: [
          {
            type: "callout",
            variant: "danger",
            title: "Avoid These",
            items: [
              {
                lead: "Do NOT jump straight to strict enforcing Content-Security-Policy in production",
                body: [
                  t(" without testing in "),
                  c("Report-Only"),
                  t(" mode first—it can silently break GSAP animations, fonts, images, or API calls."),
                ],
              },
              {
                lead: "Do NOT add preload or includeSubDomains to HSTS",
                body: [
                  t(" unless every single subdomain you own serves valid HTTPS."),
                ],
              },
              {
                lead: "Do NOT leave X-XSS-Protection enabled",
                body: [t("—modern browsers have dropped it.")],
              },
              {
                lead: "Do NOT duplicate the same headers in both next.config.mjs AND Cloudflare Transform Rules / Middleware",
                body: [
                  t("—two conflicting CSP headers both apply, and the strictest mix wins."),
                ],
              },
              {
                lead: "Do NOT use dangerouslySetInnerHTML, innerHTML, eval(), or unvalidated href={userInput}",
                body: [
                  t("—headers are a safety net, not a replacement for clean code."),
                ],
              },
              {
                lead: "Do NOT expose secrets via NEXT_PUBLIC_* env vars",
                body: [
                  t(" or enable "),
                  c("productionBrowserSourceMaps: true"),
                  t(" in production."),
                ],
              },
              {
                lead: "Do NOT rely on frontend headers to protect backend bugs",
                body: [
                  t("—keep "),
                  c("DEBUG = False"),
                  t(" and proper "),
                  c("ALLOWED_HOSTS"),
                  t(" on the backend (e.g., Django)."),
                ],
              },
            ],
          },
        ],
      },
      {
        id: "quick-verification",
        index: "04",
        heading: "Quick Verification Commands",
        accent: "diamond",
        blocks: [
          {
            type: "paragraph",
            segments: [
              t("After deploying, verify the live response headers straight from your terminal. You should see all configured headers returned and "),
              c("x-powered-by"),
              t(" completely absent:"),
            ],
          },
          {
            type: "code",
            language: "bash",
            filename: "terminal",
            label: "curl",
            code: `curl -sI https://yourdomain.com | grep -iE "content-security-policy|x-frame-options|x-content-type-options|strict-transport-security|referrer-policy|x-powered-by"`,
          },
          {
            type: "callout",
            variant: "info",
            title: "What good output looks like",
            segments: [
              t("Look for "),
              c("x-frame-options: DENY"),
              t(", "),
              c("x-content-type-options: nosniff"),
              t(", "),
              c("referrer-policy: strict-origin-when-cross-origin"),
              t(", "),
              c("strict-transport-security"),
              t(", and "),
              c("content-security-policy-report-only"),
              t(" (or enforcing "),
              c("content-security-policy"),
              t(" once tuned). You should NOT see "),
              c("x-powered-by: Next.js"),
              t("."),
            ],
          },
        ],
      },
    ],
    takeaway: {
      title: "TL;DR Checklist",
      segments: [
        t("Ship the five zero-risk baseline headers today, disable "),
        c("poweredByHeader"),
        t(", test CSP in "),
        c("Report-Only"),
        t(" mode before enforcing, and run the "),
        c("curl -sI"),
        t(" check after every config or edge-rule change."),
      ],
    },
  },
];

export function getAllPosts(): BlogPost[] {
  return [...BLOG_POSTS].sort((a, b) =>
    b.publishedAt.localeCompare(a.publishedAt)
  );
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}

export function getAllCategories(): BlogCategory[] {
  const seen = new Set<BlogCategory>();
  for (const post of BLOG_POSTS) {
    seen.add(post.category);
  }
  return Array.from(seen);
}

function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function countSegmentWords(segments?: InlineSegment[]): number {
  if (!segments) return 0;
  return segments.reduce((sum, seg) => sum + countWords(seg.value), 0);
}

/** Estimate reading time in minutes (prose at ~200 wpm, code slightly lighter). */
export function estimateReadingTime(post: BlogPost): number {
  let words = countWords(post.title) + countWords(post.summary);

  for (const para of post.intro) {
    words += countSegmentWords(para);
  }

  for (const section of post.sections) {
    words += countWords(section.heading);
    for (const block of section.blocks) {
      if (block.type === "paragraph") {
        words += countSegmentWords(block.segments);
      } else if (block.type === "list") {
        for (const item of block.items) words += countSegmentWords(item);
      } else if (block.type === "risk-list") {
        for (const item of block.items) {
          words += countWords(item.title) + countWords(item.headerBadge);
          words += countSegmentWords(item.summary);
          if (item.bullets) {
            for (const bullet of item.bullets) words += countSegmentWords(bullet);
          }
        }
      } else if (block.type === "callout") {
        words += countWords(block.title) + countSegmentWords(block.segments);
        if (block.items) {
          for (const item of block.items) {
            words += countWords(item.lead) + countSegmentWords(item.body);
          }
        }
      } else if (block.type === "code") {
        words += Math.ceil(countWords(block.code) * 0.45);
      }
    }
  }

  if (post.takeaway) {
    words += countWords(post.takeaway.title) + countSegmentWords(post.takeaway.segments);
  }

  return Math.max(1, Math.ceil(words / 200));
}
