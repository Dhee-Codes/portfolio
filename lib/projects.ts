export interface Project {
  slug: string;
  title: string;
  summary: string;
  description: string;
  role?: string;
  context?: string;
  period?: string;
  highlights?: string[];
  approach?: string;
  challenges?: string[];
  techStack: string[];
  myUrl: string;
  officialUrl?: string;
  githubUrl?: string;
  demoVideo?: string;
  coverImage: string;
  featured: boolean;
  gallery?: { src: string; alt: string }[];
}

export const projects: Project[] = [
  {
    slug: "forpsie",
    title: "Forpsie",
    summary:
      "A platform where creators publish reports and briefs, with a community verification process before content goes live.",
    description:
      "Forpsie is a publishing platform for reports and briefs, with separate experiences for readers, creators and admins. I built the frontend independently during my internship at DecisionSpaak Group, working against a FastAPI backend and its API documentation.",
    role: "Frontend developer",
    context: "Internship at DecisionSpaak Group",
    period: "Jul 2026 to Dec 2026",
    highlights: [
      "Creator publication flow with a Tiptap rich-text editor, including tables and images",
      "Multi-step publication form with an automatic reading-time estimate",
      "Admin pages for content management and publishing",
      "Community review pages with leaderboard and reputation views",
      "Public landing page",
    ],
    approach:
      "The publication form is split into step screens because the rich-text editor is complex, with the token price set in the last step since content is written before its price is decided. Reading time is estimated from the word count and sent with the content on save.",
    challenges: [
      "Writing long-form content with tables and images made a single-page form unwieldy, so the form was restructured into steps.",
      "The backend's community verification flow differed from the original product spec, so the review pages were designed around what the API supports.",
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Shadcn UI", "Tiptap"],
    myUrl: "https://forpsie.myspaak.com",
    coverImage: "/images/projects/forpsie.png",
    featured: true,
    gallery: [
      {
        src: "/images/projects/forpsie/landing.png",
        alt: "Forpsie landing page, standards section",
      },
      {
        src: "/images/projects/forpsie/editor.png",
        alt: "Forpsie publication content editor",
      },
      {
        src: "/images/projects/forpsie/reputation.png",
        alt: "Forpsie creator page shoing creator standing",
      },
      {
        src: "/images/projects/forpsie/admin-analytics.png",
        alt: "Forpsie admin page showing platform analytics data and visualization",
      },
    ],
  },
  {
    slug: "elphs-ai",
    title: "Elphs AI",
    summary:
      "A university admissions platform with a complete authentication flow: Google sign-in, OTP verification and password recovery.",
    description:
      "Elphs AI is a university admissions platform. I built its frontend during my internship at DecisionSpaak Group, including the full authentication flow against a separate backend API.",
    role: "Frontend developer",
    context: "Internship at DecisionSpaak Group",
    period: "Jul 2026 to Dec 2026",
    highlights: [
      "Google OAuth sign-in",
      "Password recovery: forgot password, OTP verification and reset",
      "Session handling with httpOnly cookies and Next.js server actions",
    ],
    approach:
      "Authentication runs through server actions that call the backend and keep the session token in an httpOnly cookie, so it never reaches client-side code. Forms use React Hook Form with Zod validation, and API failures are handled through a typed API client.",
    techStack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "React Hook Form",
      "Zod",
    ],
    myUrl: "https://elphsai.com",
    coverImage: "/images/projects/elphs-ai.png",
    featured: true,
    gallery: [
      {
        src: "/images/projects/elphs-ai/landing.png",
        alt: "Elphs AI landing page, hero section",
      },
      {
        src: "/images/projects/elphs-ai/chatbot.png",
        alt: "Elphs AI chat page",
      },
    ],
  },
  {
    slug: "upora-ai",
    title: "Upora AI",
    summary:
      "An AI career platform that audits your skills against live job market data and builds a personalised career roadmap.",
    description:
      "Upora AI compares a person's skills with real job descriptions, identifies the gaps, and recommends a roadmap and what to learn next. I built the frontend independently during my internship at DecisionSpaak Group.",
    role: "Frontend developer",
    context: "Internship at DecisionSpaak Group",
    period: "Jul 2026 to Dec 2026",
    highlights: [
      "Onboarding flow for the free career assessment",
      "Career dashboard showing skill gaps and roadmap progress",
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
    myUrl: "https://upora.myspaak.com",
    coverImage: "/images/projects/upora-ai.png",
    featured: true,
    gallery: [
      {
        src: "/images/projects/upora-ai/landing.png",
        alt: "Upora AI landing page, hero section",
      },
      {
        src: "/images/projects/upora-ai/analysis.png",
        alt: "Upora AI onboarding analysis form",
      },
    ],
  },
  {
    slug: "zentinal-intelligence",
    title: "Zentinal Intelligence",
    summary:
      "A single-page website presenting DecisionSpaak's human-centred approach to AI through a three-step story.",
    description:
      "Zentinal Intelligence is a philosophy of AI guided and safeguarded by human intelligence. I built its website independently during my internship at DecisionSpaak Group.",
    role: "Frontend developer",
    context: "Internship at DecisionSpaak Group",
    period: "Jul 2026 to Dec 2026",
    highlights: [
      "Single-page layout with anchored Philosophy, Equation and Approach sections",
      "Dark theme with optimised imagery through next/image",
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
    myUrl: "https://zentinalintelligence.com",
    coverImage: "/images/projects/zentinal-intelligence.png",
    featured: true,
  },
  {
    slug: "osip",
    title: "One-Shot Innovation Program",
    summary:
      "A landing page for a 6 to 8 week accelerator that pairs early-stage innovators with tech talent to build real products.",
    description:
      "The One-Shot Innovation Program is DecisionSpaak's accelerator for turning early-stage tech ideas into buildable products. I built its landing page during my internship at DecisionSpaak Group.",
    role: "Frontend developer",
    context: "Internship at DecisionSpaak Group",
    period: "Jul 2026 to Dec 2026",
    highlights: [
      "Landing page with separate sign-up paths for innovators, tech talent and training institutions",
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
    myUrl: "https://osip.decisionspaak.com",
    coverImage: "/images/projects/osip.png",
    featured: true,
  },
  {
    slug: "nerstagric",
    title: "NerstAgric",
    summary:
      "A full multi-page marketing website for a Nigerian agribusiness consulting firm, built independently from Figma designs with self-directed responsive implementation.",
    description:
      "NerstAgric is a marketing and consulting website built during my internship at Int+ Technology Limited. The project covered six pages; Landing, About, Services, Contact, Blog, and Blog Detail, translated directly from Figma designs into a production-ready Next.js application.",
    context: "Internship at Int+ Technology Limited",
    period: "Jan 2026 to Mar 2026",
    highlights: [
      "Six pages built from Figma: Landing, About, Services, Contact, Blog and Blog Detail",
      "Responsive layouts designed independently, since no mobile designs were provided",
      "Blog with dynamic routing, structured for future Sanity.io CMS integration",
    ],
    approach:
      "The blog section was architected with dynamic routing and structured for future Sanity.io CMS integration, with the content pipeline to be connected after delivery. The site works with real client data, partner information, and agricultural imagery throughout.",
    challenges: [
      "No mobile designs were provided in the Figma, responsive layouts across all pages were designed and implemented independently.",
      "Several design instructions were incomplete or absent, requiring judgment calls on component behavior, spacing, and interactive states.",
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
    myUrl: "https://nerstagric.vercel.app/",
    officialUrl: "https://nerstagric.com/",
    coverImage: "/images/projects/nerstagric.png",
    featured: false,
  },
  {
    slug: "chuks-kitchen",
    title: "Chuks Kitchen",
    summary:
      "A high-fidelity food ordering platform frontend built from a complex Figma spec, featuring URL-driven filtering logic and a modular component architecture.",
    description:
      "Chuks Kitchen is a food ordering platform frontend built during my internship at Trueminds Innovations Ltd. The project focused on design-to-code translation across the core pages; Onboarding, Sign In, Sign Up, Home, and Menu, with full mobile responsiveness and type-safe implementation throughout.",
    role: "Frontend developer",
    context: "Internship at Trueminds Innovations Ltd",
    period: "Feb 2026 to Apr 2026",
    highlights: [
      "Five pages from a complex Figma spec: Onboarding, Sign In, Sign Up, Home and Menu",
      "URL-driven category filtering that supports bookmarking and sharing",
      "A Popular virtual category built with an isPopular flag and array reduction",
    ],
    approach:
      "Category filtering is driven by URL search params, allowing filtered views to be bookmarked and shared without a global state manager. The 'Popular' category is a virtual filter, not a real data category, implemented using an isPopular flag and array reduction to group items dynamically. Route groups keep auth and main app layouts cleanly separated.",
    challenges: [
      "The Figma presented 'Popular' as a sibling category to food types, which would have produced a flat, confusing list. I implemented a grouped view that maintains menu structure while surfacing popular items correctly.",
      "Synchronizing active category state with URL parameters required careful state initialization to avoid cascading renders during navigation.",
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Shadcn UI"],
    myUrl: "https://chuks-kitchen-gamma.vercel.app/",
    githubUrl: "https://github.com/Dhee-codes/chuks-kitchen",
    coverImage: "/images/projects/chuks-kitchen.png",
    featured: true,
  },
  {
    slug: "spryone",
    title: "SpryOne",
    summary:
      "A responsive multi-page marketing website for a creative agency, built independently as sole developer from Figma designs during my internship at Int+ Technology Limited.",
    description:
      "SpryOne is a creative agency website I built as the sole developer during my internship at Int+ Technology Limited. The project covered five pages; Home, Services, Projects, About, and Contact, implemented from Figma designs into a production-ready Next.js application.",
    role: "Sole developer",
    context: "Internship at Int+ Technology Limited",
    period: "Jan 2026 to Mar 2026",
    highlights: [
      "Five pages built from Figma: Home, Services, Projects, About and Contact",
      "Responsive layouts designed independently, since no mobile designs were provided",
      "Multi-breakpoint layouts with fluid typography and accessibility fundamentals",
    ],
    approach:
      "The implementation prioritized multi-breakpoint layouts, fluid typography, and accessibility fundamentals including semantic HTML, proper heading hierarchy, and readable spacing. It was my first experience owning an entire codebase independently from design handoff to deployment.",
    challenges: [
      "No mobile designs were provided, all responsive layouts were designed and implemented independently across every page.",
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
    myUrl: "https://spryone.vercel.app/",
    coverImage: "/images/projects/spryone.png",
    featured: false,
  },
];

export function getFeaturedProjects() {
  return projects.filter((p) => p.featured).slice(0, 6);
}

export function getProjectBySlug(slug: string) {
  return projects.find((p) => p.slug === slug);
}
