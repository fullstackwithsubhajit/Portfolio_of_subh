export type BlogAccent = "emerald" | "diamond" | "redstone";

export type BlogCategory = "Web Security" | "Next.js" | "Backend" | "Notes";

export type CodeLanguage = "js" | "ts" | "bash" | "json" | "text" | "python";
export type CodeTone = "default" | "vulnerable" | "safe";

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
      tone?: CodeTone;
    }
  | {
      type: "subheading";
      text: string;
      accent?: BlogAccent;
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
  {
    slug: "api-security-mass-assignment-sspp",
    title:
      "API Security Deep Dive: Mass Assignment & Server-Side Parameter Pollution (With Code Fixes)",
    summary:
      "A practical guide to two API logic flaws: mass assignment in profile and account updates, and server-side parameter pollution in internal HTTP requests.",
    category: "Web Security",
    tags: ["cybersecurity", "safe webapp"],
    publishedAt: "2026-12-31",
    displayDate: "Dec 31, 2026",
    accent: "redstone",
    featured: true,
    intro: [
      [
        t("Modern web apps and custom APIs often connect several layers: a Next.js or browser client, Node.js/Express or Django routes, databases, and internal services. The convenience of frameworks can hide a serious assumption: "),
        b("the user input is trustworthy"),
        t("."),
      ],
      [
        t("A polished frontend does not make an API secure. When an endpoint binds request data directly to objects or interpolates it into server-side URLs, a small payload change can alter application behavior, authorization, or the data returned by an internal service."),
      ],
    ],
    sections: [
      {
        id: "mass-assignment",
        index: "01",
        heading: "Vulnerability #1: Mass Assignment (Auto-Binding)",
        accent: "redstone",
        blocks: [
          {
            type: "paragraph",
            segments: [
              t("Mass assignment happens when a framework or ORM automatically maps fields from a request into a model. A developer may intend to update a biography, but the same object also contains an "),
              c("isAdmin"),
              t(", "),
              c("role"),
              t(", "),
              c("walletBalance"),
              t(", or "),
              c("verified"),
              t(" field. If model binding has no allowlist, the attacker-supplied field can become a real database update."),
            ],
          },
          {
            type: "callout",
            variant: "danger",
            title: "Real-world impact",
            segments: [
              t("For "),
              c("PATCH /api/user/profile"),
              t(' with a body of '),
              c('{"bio":"Hello","isAdmin":true}'),
              t(", a vulnerable route can promote a normal account to an administrator. The same flaw can inflate balances, change an owner ID, bypass paid states, or overwrite sensitive lifecycle fields."),
            ],
          },
          {
            type: "subheading",
            text: "Vulnerable Express code",
            accent: "redstone",
          },
          {
            type: "code",
            language: "js",
            filename: "routes/profile.js",
            label: "Express",
            tone: "vulnerable",
            code: `app.patch("/api/user/profile", async (req, res) => {
  const user = await User.findByIdAndUpdate(
    req.user.id,
    req.body,
    { new: true }
  );

  res.json(user);
});`,
          },
          {
            type: "paragraph",
            segments: [
              t("Passing "),
              c("req.body"),
              t(" directly is convenient, but the API exposes every field the ORM accepts. Explicit destructuring is a small but important boundary: read only fields the endpoint is authorized to update."),
            ],
          },
          {
            type: "subheading",
            text: "Safe Express code",
            accent: "emerald",
          },
          {
            type: "code",
            language: "js",
            filename: "routes/profile.js",
            label: "Allowlist",
            tone: "safe",
            code: `app.patch("/api/user/profile", async (req, res) => {
  const { bio } = req.body;

  const isValidBio =
    typeof bio === "string" && bio.length <= 500;

  if (!isValidBio) {
    return res.status(400).json({ error: "Invalid bio" });
  }

  const user = await User.findByIdAndUpdate(
    req.user.id,
    { bio },
    { new: true, runValidators: true }
  );

  res.json({ bio: user.bio });
});`,
          },
          {
            type: "callout",
            variant: "tip",
            title: "Framework-specific hardening",
            items: [
              {
                lead: "Next.js App Router:",
                body: [
                  t(" validate JSON inside the route handler with Zod. Parse once, reject unknown keys with "),
                  c("z.object({ bio: z.string().max(500) }).strict()"),
                  t(", then pass only parsed data to the database."),
                ],
              },
              {
                lead: "Django REST Framework:",
                body: [
                  t(" never use "),
                  c("fields = '__all__'"),
                  t(" for a writable profile serializer. Use "),
                  c("fields = ['bio']"),
                  t(" and keep role, balance, owner, and verification fields read-only or outside the public serializer."),
                ],
              },
            ],
          },
          {
            type: "callout",
            variant: "warning",
            title: "Quick bug bounty checklist",
            items: [
              {
                lead: "Compare collection and object responses:",
                body: [
                  t(" send extra fields to "),
                  c("GET"),
                  t(", "),
                  c("POST"),
                  t(", and "),
                  c("PATCH"),
                  t(" requests; compare whether hidden fields appear or change behavior."),
                ],
              },
              {
                lead: "Test privileged and financial fields:",
                body: [
                  t(" with authorization in mind, probe role, owner, status, price, balance, coupon, and paid fields on profile, checkout, and order endpoints."),
                ],
              },
              {
                lead: "Review state transitions:",
                body: [
                  t(" check whether a cart or order response can be reused after changing its amount or status, and report only against systems you are authorized to test."),
                ],
              },
            ],
          },
        ],
      },
      {
        id: "server-side-parameter-pollution",
        index: "02",
        heading: "Vulnerability #2: Server-Side Parameter Pollution (SSPP)",
        accent: "diamond",
        blocks: [
          {
            type: "paragraph",
            segments: [
              t("Server-side parameter pollution occurs when a backend copies unencoded user input into a request for another server or internal API. The boundary is easy to miss because the browser may receive only ordinary JSON while the server constructs a malicious second URL."),
            ],
          },
          {
            type: "callout",
            variant: "info",
            title: "Example request chain",
            segments: [
              t("A public route receives "),
              c("/userSearch?name=peter"),
              t(" and calls an internal API with "),
              c("/users/search?name=peter&publicProfile=true"),
              t(". If the public "),
              c("name"),
              t(" value is interpolated without encoding, a special character can change the internal query's meaning."),
            ],
          },
          {
            type: "subheading",
            text: "Attack vectors",
            accent: "diamond",
          },
          {
            type: "list",
            items: [
              [
                b("Override parameters with URL-encoded &: "),
                t("sending "),
                c("peter%26publicProfile=false"),
                t(" can become two server-side parameters when decoded, potentially overriding "),
                c("publicProfile=true"),
                t("."),
              ],
              [
                b("Truncate with URL-encoded #: "),
                t("sending "),
                c("peter%23"),
                t(" may introduce a fragment marker or truncate downstream parsing, depending on how each URL parser handles it."),
              ],
              [
                b("Inject unintended parameters: "),
                t("an encoded value such as "),
                c("peter%26field=email%23"),
                t(" can introduce "),
                c("field=email"),
                t(" and alter which data the internal service selects or filters."),
              ],
            ],
          },
          {
            type: "subheading",
            text: "Vulnerable fetch code",
            accent: "redstone",
          },
          {
            type: "code",
            language: "js",
            filename: "services/userSearch.js",
            label: "Concatenation",
            tone: "vulnerable",
            code: `const name = req.query.name;

// Unsafe: user input becomes URL syntax.
const internalUrl =
  "http://internal/users/search?name=" +
  name +
  "&publicProfile=true";

const response = await fetch(internalUrl);`,
          },
          {
            type: "subheading",
            text: "Safe fetch code",
            accent: "emerald",
          },
          {
            type: "code",
            language: "js",
            filename: "services/userSearch.js",
            label: "Structured params",
            tone: "safe",
            code: `const name = String(req.query.name ?? "");

if (!name || name.length > 100) {
  return res.status(400).json({ error: "Invalid name" });
}

const internalUrl = new URL(
  "/users/search",
  "http://internal"
);
internalUrl.search = new URLSearchParams({
  name,
  publicProfile: "true",
}).toString();

const response = await fetch(internalUrl);`,
          },
          {
            type: "paragraph",
            segments: [
              t("Using "),
              c("URLSearchParams"),
              t(" or "),
              c("encodeURIComponent(name)"),
              t(" keeps "),
              c("&"),
              t(" and "),
              c("#"),
              t(" inside the value instead of treating them as URL syntax. In Python, prefer "),
              c("requests.get(url, params={\"name\": name, \"publicProfile\": \"true\"})"),
              t(" so the HTTP library encodes and serializes each key/value pair."),
            ],
          },
          {
            type: "code",
            language: "python",
            filename: "services/user_search.py",
            label: "Python",
            tone: "safe",
            code: `import requests

response = requests.get(
    "http://internal/users/search",
    params={
        "name": name,
        "publicProfile": "true",
    },
    timeout=5,
)`,
          },
          {
            type: "callout",
            variant: "warning",
            title: "Burp Suite testing checklist",
            items: [
              {
                lead: "Encode and compare:",
                body: [
                  t(" test both an unencoded "),
                  c("&"),
                  t(" and an encoded "),
                  c("%26"),
                  t(" in the same input position, then compare status, data, and timing."),
                ],
              },
              {
                lead: "Try a fragment marker:",
                body: [
                  t(" send "),
                  c("%23"),
                  t(" and observe whether downstream filtering or response content changes."),
                ],
              },
              {
                lead: "Test parameter injection:",
                body: [
                  t(" try a payload such as "),
                  c("peter%26field=email%23"),
                  t(" and verify that no unintended field or parameter reaches the internal API."),
                ],
              },
            ],
          },
        ],
      },
      {
        id: "safe-webapp-checklist",
        index: "03",
        heading: "Takeaway: Building Safe Web Apps",
        accent: "emerald",
        blocks: [
          {
            type: "callout",
            variant: "tip",
            title: "Four-point checklist",
            items: [
              {
                lead: "Allowlist fields:",
                body: [
                  t(" bind only explicitly permitted properties, and keep roles, balances, owners, and statuses outside public update inputs."),
                ],
              },
              {
                lead: "Validate schemas:",
                body: [
                  t(" use Zod, a framework serializer, or another strict schema to validate types, lengths, and unknown keys before data reaches a database or service."),
                ],
              },
              {
                lead: "Never concatenate URLs:",
                body: [
                  t(" use "),
                  c("URLSearchParams"),
                  t(", structured URL APIs, or HTTP-client parameter objects rather than manual query-string concatenation."),
                ],
              },
              {
                lead: "Review AI-generated API routes:",
                body: [
                  t(" generated code often uses direct auto-binding or string interpolation. Treat it as untrusted code and verify authorization, validation, and URL construction."),
                ],
              },
            ],
          },
        ],
      },
    ],
    takeaway: {
      title: "Build it defensively",
      segments: [
        t("Allowlists and schemas protect application state; structured URL parameters protect server-side request boundaries. Test both paths as an attacker would, with explicit authorization and safe lab or production-approved targets."),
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
      } else if (block.type === "subheading") {
        words += countWords(block.text);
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
