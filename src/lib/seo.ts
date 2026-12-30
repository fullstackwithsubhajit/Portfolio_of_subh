import { EDUCATION, PROFILE, PROJECTS, STACK_GROUPS } from "@/data/portfolio";
import { estimateReadingTime, getAllPosts, type BlogPost } from "@/data/posts";

export const SITE_URL = "https://realsubh.dev";
export const SITE_NAME = "DevWithSubh";
export const SITE_TITLE =
  "Subhajit Paramanik — Freelance Full-Stack & Next.js Developer";
export const SITE_DESCRIPTION =
  "Subhajit Paramanik (DevWithSubh) — Freelance Next.js & full-stack developer in Kolkata, India. Node.js, Express, MongoDB, Firebase, Clerk auth & technical SEO.";

export const OG_IMAGE_PATH = "/og-image.png";
export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;

export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const SERVICE_ID = `${SITE_URL}/#freelance-service`;

export const SAME_AS_LINKS = [
  PROFILE.github,
  PROFILE.x,
] as const;

export const FREELANCE_FAQS = [
  {
    question: "Is Subhajit Paramanik available for freelance web development?",
    answer:
      "Yes. I take on freelance Next.js frontend builds, full-stack Node.js and Express.js backends with MongoDB or Firebase, Clerk authentication integrations, technical SEO setup, and student or startup engineering collaborations.",
  },
  {
    question: "What technologies does Subhajit Paramanik specialize in?",
    answer:
      "Frontend interfaces with Next.js, React 19, TypeScript, Tailwind CSS, HTML, CSS, and JavaScript; backends with Node.js, Express.js, MongoDB, Firebase, and Clerk Auth; plus C++, Git/GitHub, Google Search Console SEO, and IoT prototyping.",
  },
  {
    question: "What live projects has Subhajit shipped?",
    answer:
      "Notable builds include Aakriti Boutiques (a live freelance Next.js storefront with technical SEO and Google Search Console indexing at aakritiboutiques.in), LarpCheck (a Next.js 19 + TypeScript + Tailwind CSS v4 web app on GitHub), and Luna (an interactive IoT desk buddy).",
  },
  {
    question: "How can I hire or contact Subhajit Paramanik?",
    answer:
      "Email devwithsubhajit@gmail.com, call +91 8617212357, or reach out via GitHub (github.com/fullstackwithsubhajit) and X (@devwithsubhajit). Based in Kolkata, West Bengal, India, and open to remote projects worldwide.",
  },
] as const;

export function absoluteUrl(path = "/"): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return new URL(normalized, SITE_URL).toString();
}

export function getAllKeywords(): string[] {
  const skills = STACK_GROUPS.flatMap((group) => group.items);
  return Array.from(
    new Set([
      PROFILE.name,
      SITE_NAME,
      "realsubh",
      "realsubh.dev",
      "Freelance Full-Stack Developer",
      "Freelance Next.js Developer",
      "Freelance Web Developer India",
      "Freelance Web Developer Kolkata",
      "Hire Next.js Developer",
      "Next.js Portfolio",
      "Netaji Subhash Engineering College",
      "Aakriti Boutiques developer",
      "LarpCheck",
      "Luna Desk Buddy",
      ...skills,
    ])
  );
}

export function getHomeJsonLd() {
  const knowsAbout = Array.from(
    new Set(STACK_GROUPS.flatMap((group) => group.items))
  );

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: SITE_URL,
        name: `${SITE_NAME} — ${PROFILE.name}`,
        alternateName: ["realsubh.dev", "realsubh", "Subhajit Paramanik Portfolio"],
        description: SITE_DESCRIPTION,
        inLanguage: "en-IN",
        publisher: { "@id": PERSON_ID },
      },
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/#profilepage`,
        url: SITE_URL,
        name: SITE_TITLE,
        description: SITE_DESCRIPTION,
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": PERSON_ID },
        mainEntity: { "@id": PERSON_ID },
        inLanguage: "en-IN",
        dateModified: "2026-12-30",
      },
      {
        "@type": "Person",
        "@id": PERSON_ID,
        name: PROFILE.name,
        givenName: "Subhajit",
        familyName: "Paramanik",
        alternateName: [SITE_NAME, "realsubh", "devwithsubhajit", "fullstackwithsubhajit"],
        url: SITE_URL,
        image: absoluteUrl(OG_IMAGE_PATH),
        email: `mailto:${PROFILE.email}`,
        telephone: PROFILE.phone.replace(/\s+/g, ""),
        jobTitle: "Freelance Full-Stack & Next.js Developer",
        description: PROFILE.bio,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Kolkata",
          addressRegion: "West Bengal",
          addressCountry: "IN",
        },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: EDUCATION[0].institution,
          address: {
            "@type": "PostalAddress",
            addressLocality: "Kolkata",
            addressRegion: "West Bengal",
            addressCountry: "IN",
          },
        },
        knowsAbout,
        sameAs: [...SAME_AS_LINKS],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Freelance Web Development Services",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Freelance Next.js & Frontend Development",
                description:
                  "Fast, responsive, SEO-ready websites, storefronts, and web applications built with Next.js, React 19, TypeScript, and Tailwind CSS.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Full-Stack Backend, Database & Auth Integration",
                description:
                  "REST APIs and production integrations using Node.js, Express.js, MongoDB, Firebase Realtime/Firestore Database, and Clerk Auth.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Technical SEO & Search Console Setup",
                description:
                  "On-page metadata, XML sitemaps, robots.txt, structured JSON-LD schema, HTTP security headers, and Google Search Console indexing.",
              },
            },
          ],
        },
      },
      {
        "@type": "ProfessionalService",
        "@id": SERVICE_ID,
        name: `${PROFILE.name} — Freelance Web Development`,
        alternateName: SITE_NAME,
        url: SITE_URL,
        image: absoluteUrl(OG_IMAGE_PATH),
        description:
          "Freelance Next.js frontend engineering, Node.js/Express backends, MongoDB/Firebase databases, Clerk authentication, technical SEO, and IoT prototyping by Subhajit Paramanik.",
        email: PROFILE.email,
        telephone: PROFILE.phone.replace(/\s+/g, ""),
        founder: { "@id": PERSON_ID },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Kolkata",
          addressRegion: "West Bengal",
          addressCountry: "IN",
        },
        areaServed: [
          { "@type": "Country", name: "India" },
          { "@type": "Place", name: "Worldwide (Remote)" },
        ],
        availableLanguage: ["English", "Bengali", "Hindi"],
        serviceType: [
          "Freelance Web Development",
          "Next.js Frontend Development",
          "Full-Stack Development",
          "API & Database Integration",
          "Technical SEO & Security Headers",
          "IoT Prototyping",
        ],
        sameAs: [...SAME_AS_LINKS],
      },
      {
        "@type": "ItemList",
        "@id": `${SITE_URL}/#projects`,
        name: "Featured Projects by Subhajit Paramanik",
        numberOfItems: PROJECTS.length,
        itemListElement: PROJECTS.map((project, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          item: {
            "@type": project.title === "LarpCheck" ? "SoftwareSourceCode" : "CreativeWork",
            name: project.title,
            description: project.summary,
            url: project.href ?? `${SITE_URL}/#projects`,
            creator: { "@id": PERSON_ID },
            keywords: project.stack.join(", "),
            ...(project.title === "LarpCheck"
              ? {
                  codeRepository: project.href,
                  programmingLanguage: "TypeScript",
                }
              : {}),
          },
        })),
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: FREELANCE_FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };
}

export function getBlogIndexJsonLd() {
  const posts = getAllPosts();
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Blog",
        "@id": `${SITE_URL}/blog#blog`,
        url: absoluteUrl("/blog"),
        name: `Blog & Security Notes — ${SITE_NAME}`,
        description:
          "Practical engineering notes, Next.js guides, and web security cheat sheets by Subhajit Paramanik.",
        inLanguage: "en-IN",
        author: { "@id": PERSON_ID },
        publisher: { "@id": PERSON_ID },
        isPartOf: { "@id": WEBSITE_ID },
        blogPost: posts.map((post) => ({
          "@type": "TechArticle",
          headline: post.title,
          description: post.summary,
          url: absoluteUrl(`/blog/${post.slug}`),
          datePublished: post.publishedAt,
          author: { "@id": PERSON_ID },
          keywords: post.tags.join(", "),
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Blog",
            item: absoluteUrl("/blog"),
          },
        ],
      },
    ],
  };
}

export function getBlogPostJsonLd(post: BlogPost) {
  const readTime = estimateReadingTime(post);
  const url = absoluteUrl(`/blog/${post.slug}`);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TechArticle",
        "@id": `${url}#article`,
        headline: post.title,
        description: post.summary,
        url,
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": url,
        },
        image: absoluteUrl(OG_IMAGE_PATH),
        datePublished: post.publishedAt,
        dateModified: post.publishedAt,
        inLanguage: "en-IN",
        articleSection: post.category,
        keywords: post.tags.join(", "),
        timeRequired: `PT${readTime}M`,
        author: {
          "@type": "Person",
          "@id": PERSON_ID,
          name: PROFILE.name,
          url: SITE_URL,
        },
        publisher: {
          "@type": "Person",
          "@id": PERSON_ID,
          name: `${PROFILE.name} (${SITE_NAME})`,
          url: SITE_URL,
        },
        isPartOf: { "@id": WEBSITE_ID },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Blog",
            item: absoluteUrl("/blog"),
          },
          {
            "@type": "ListItem",
            position: 3,
            name: post.title,
            item: url,
          },
        ],
      },
    ],
  };
}
