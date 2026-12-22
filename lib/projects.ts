export interface Project {
  slug: string;
  title: string;
  summary: string;

  productOverview: string;

  responsibilities: string[];

  architecture: {
    overview: string;
    technologies: {
      category: string;
      tools: string[];
    }[];
  };

  implementations: string[];

  engineeringDecisions: string[];

  outcomes: string[];

  projectStatus: "in-development" | "completed" | "discontinued";

  liveUrl?: string;
  repositoryUrl?: string;
  demoVideoUrl?: string;

  coverImage: string;

  gallery?: {
    src: string;
    alt: string;
  }[];

  featured: boolean;
}

export const projects: Project[] = [
  {
    slug: "forpsie",
    title: "Forpsie",
    summary:
      "A research publishing platform for discovering and reading reports and briefs, with creator publishing and community review workflows.",

    productOverview:
      "Forpsie brings readers, creators, and administrators together around research reports and briefs. The product includes publication discovery and reading, creator publishing tools, and community and administrative review workflows.",

    responsibilities: [
      "Developed frontend features for Forpsie during my internship at DecisionSpaak Group, integrating with the separate FastAPI service through its documented API.",
      "Implemented reader, creator, and administrator workflows across the public site, publication views, creator workspace, community review, and admin portal.",
      "Built creator report and brief authoring flows, including rich-text editing, pricing controls, draft editing, and submission for review.",
      "Implemented client-side API modules and same-origin route handlers for authenticated requests, with session tokens held in HTTP-only cookies.",
    ],

    architecture: {
      overview:
        "The Next.js App Router frontend separates marketing, authentication, reader and creator, and admin route areas. Domain API modules and server loaders call same-origin route handlers, which forward requests to a separate FastAPI service; the proxy handles session refresh and role-based route checks.",

      technologies: [
        {
          category: "Frontend",
          tools: ["Next.js", "TypeScript"],
        },
        {
          category: "Styling & UI",
          tools: ["Tailwind CSS", "shadcn", "Base UI"],
        },
        {
          category: "Rich-text editing",
          tools: ["Tiptap"],
        },
      ],
    },

    implementations: [
      "Implemented report and brief authoring with Tiptap extensions for rich text, tables, links, underline, and image insertion, alongside draft editing and submission actions.",
      "Connected publication forms to backend pricing bands and validated token prices before saving or submitting; report and brief flows reflect different editorial and community-review stages.",
      "Built reader discovery and reading interfaces with category filters, sort options, publication actions, bookmarks, collections, history, and downloads.",
      "Implemented community review feeds, challenge submission and history, creator reputation views, and admin review and moderation screens against backend APIs.",
      "Added API-backed reading and creator features including token checkout, wallet views, and report AI tools; these interfaces consume backend services rather than implement payment or AI systems.",
    ],

    engineeringDecisions: [
      "Kept request construction in domain API modules and used shared same-origin handlers for authenticated forwarding, so UI components do not manage backend URLs or session tokens.",
      "Modeled report and brief submission separately because their backend review and publication transitions differ.",
      "Used the backend's pricing-band response to constrain creator pricing instead of hard-coding allowed prices in the form.",
    ],

    outcomes: [
      "Delivered frontend workflows for publication discovery and reading, creator publishing, community review, and platform administration.",
      "Connected publication, wallet, and review interfaces to the platform API, including distinct report and brief lifecycle controls.",
    ],

    projectStatus: "in-development",
    liveUrl: "https://forpsie.myspaak.com",

    coverImage: "/images/projects/forpsie.png",
    gallery: [
      {
        src: "/images/projects/forpsie/landing.png",
        alt: "Forpsie landing page showing the standards section",
      },
      {
        src: "/images/projects/forpsie/editor.png",
        alt: "Forpsie publication content editor",
      },
      {
        src: "/images/projects/forpsie/reputation.png",
        alt: "Forpsie creator page showing contributor standing",
      },
      {
        src: "/images/projects/forpsie/admin-analytics.png",
        alt: "Forpsie administrative analytics dashboard",
      },
    ],

    featured: true,
  },

  {
    slug: "elphs-ai",
    title: "Elphs AI",
    summary:
      "A student admissions frontend for exploring UK universities, managing applications, and accessing student and administrator workspaces.",

    productOverview:
      "Elphs AI helps prospective students explore UK universities and courses, prepare and track applications, and use student support features. Administrators have a separate workspace for managing applications, students, universities, and platform users.",

    responsibilities: [
      "Developed the frontend application during my internship at DecisionSpaak Group, integrating with a separate backend API.",
      "Built student and administrator authentication flows, including Google sign-in, email verification, and password recovery, against backend authentication endpoints.",
      "Implemented student onboarding, university discovery, application drafting and submission, document uploads, chat, profile, and notification interfaces.",
      "Developed administrative views and actions for applications, students, universities, courses, and administrator accounts.",
    ],

    architecture: {
      overview:
        "The App Router frontend groups public, auth, student, application-flow, and admin routes. Server actions coordinate validation, service calls, and cookie-backed sessions; domain services and a shared API client communicate with the separate backend.",

      technologies: [
        {
          category: "Frontend",
          tools: ["Next.js", "TypeScript"],
        },
        {
          category: "Styling & UI",
          tools: ["Tailwind CSS"],
        },
        {
          category: "Forms & validation",
          tools: ["React Hook Form", "Zod"],
        },
        {
          category: "Backend integration",
          tools: ["Next.js Server Actions", "Backend API"],
        },
      ],
    },

    implementations: [
      "Implemented Google OAuth sign-in, email verification, and password reset screens and actions that call backend authentication services.",
      "Built the student application wizard for personal and academic details, preferences, documents, and review, with draft and submission actions.",
      "Implemented university search and discovery interfaces, student application tracking, and AI chat session interfaces backed by API calls.",
      "Added Zod-validated forms and a shared typed API client; server actions read session tokens from HTTP-only cookies for authenticated service requests.",
    ],

    engineeringDecisions: [
      "Kept authenticated service calls and session-cookie handling in server actions and server-side services, while client components own interactive form state.",
      "Separated domain service methods from the shared API transport layer to keep endpoint communication out of most page components.",
      "Used Zod schemas with React Hook Form for client form validation, while backend services remain responsible for authentication and application data.",
    ],

    outcomes: [
      "Delivered student-facing university discovery and application workflows alongside a separate administrative workspace.",
      "Implemented frontend authentication, application, and chat interactions that rely on the platform's separate API services.",
    ],

    projectStatus: "completed",
    liveUrl: "https://elphsai.com",

    coverImage: "/images/projects/elphs-ai.png",
    gallery: [
      {
        src: "/images/projects/elphs-ai/landing.png",
        alt: "Elphs AI landing page showing the hero section",
      },
      {
        src: "/images/projects/elphs-ai/chatbot.png",
        alt: "Elphs AI chat interface",
      },
    ],

    featured: true,
  },

  {
    slug: "upora-ai",
    title: "Upora AI",
    summary:
      "A career-planning platform where users submit a profile and resume, then review skill analysis, learning plans, and career resources.",

    productOverview:
      "Upora AI is designed to help people explore career options and plan development toward a target role. Users provide current and target career details and a resume; the platform presents analysis results, a learning roadmap, and related resources.",

    responsibilities: [
      "Developed frontend features during my internship at DecisionSpaak Group, integrating with backend endpoints and frontend mock handlers.",
      "Implemented account access, resume-based onboarding, analysis status, dashboard, and role-exploration interfaces.",
      "Built the forms and upload flow that collect current and target career details and submit a resume for backend analysis.",
      "Implemented dashboard views for backend-provided skills, gaps, roadmap items, and resources.",
    ],

    architecture: {
      overview:
        "The App Router frontend separates marketing, auth, onboarding, analysis, and protected dashboard routes. Domain API modules share an API client that can route to the configured service or development mocks; the submitted onboarding form is multipart and the analysis page polls the backend by analysis ID.",

      technologies: [
        {
          category: "Frontend",
          tools: ["Next.js", "TypeScript"],
        },
        {
          category: "Styling & UI",
          tools: ["Tailwind CSS", "Base UI"],
        },
      ],
    },

    implementations: [
      "Implemented a Zod-validated onboarding form with resume upload and multipart submission, followed by analysis-status polling until completion or failure.",
      "Built dashboard tabs for the skills report, learning roadmap, and recommended resources using API response data.",
      "Implemented role exploration with debounced search, category and work-mode filters, and cursor-based loading.",
    ],

    engineeringDecisions: [
      "Kept API calls behind a shared client and domain modules, with registered mock handlers available through the same request path during frontend development.",
    ],

    outcomes: [
      "Delivered the frontend assessment workflow, from resume submission and analysis tracking to the career dashboard.",
      "Implemented interfaces for reviewing skill gaps, learning roadmaps, recommended resources, and exploring available roles.",
    ],

    projectStatus: "completed",
    liveUrl: "https://upora.myspaak.com",

    coverImage: "/images/projects/upora-ai.png",
    gallery: [
      {
        src: "/images/projects/upora-ai/landing.png",
        alt: "Upora AI landing page showing the hero section",
      },
      {
        src: "/images/projects/upora-ai/analysis.png",
        alt: "Upora AI career assessment onboarding interface",
      },
    ],

    featured: true,
  },

  {
    slug: "zentinal-intelligence",
    title: "Zentinal Intelligence",
    summary:
      "A motion-led presentation website explaining DecisionSpaak's human-centred approach to artificial intelligence.",

    productOverview:
      "Zentinal Intelligence is a presentation of a human-centred AI philosophy. Its single-page site introduces the philosophy, an AI-and-human-intelligence equation, and a three-stage approach; the repository implements the website rather than AI services.",

    responsibilities: [
      "Independently developed the website during my internship at DecisionSpaak Group.",
      "Translated the product's messaging and visual direction into a single-page web experience.",
      "Built the page sections, mobile navigation, animated interactions, and visual presentation, including a neural-field canvas and scroll-controlled video.",
    ],

    architecture: {
      overview:
        "A single-page App Router site composed from section components and shared navigation, footer, and animation utilities. Motion handles scroll-linked transitions, a canvas component renders the decorative neural field, and a custom hook scrubs the video against scroll progress.",

      technologies: [
        {
          category: "Frontend",
          tools: ["Next.js", "TypeScript"],
        },
        {
          category: "Styling & UI",
          tools: ["Tailwind CSS"],
        },
        {
          category: "Animation",
          tools: ["Motion"],
        },
      ],
    },

    implementations: [
      "Implemented the Philosophy, Intelligence Equation, and Approach sections as a continuous page narrative.",
      "Built scroll-scrubbed video and animated text transitions, with reduced-motion support in shared UI and CSS.",
      "Implemented a decorative animated neural-field canvas and responsive navigation with a mobile menu.",
    ],

    engineeringDecisions: [
      "Used a single-page section structure to carry the site's narrative, with scroll-linked motion and video scrubbing for visual transitions.",
    ],

    outcomes: [
      "Delivered a responsive presentation site with a three-part narrative and scroll-driven visual sections.",
      "Implemented the site's motion and canvas effects entirely in the frontend; the project does not contain an AI model or AI service integration.",
    ],

    projectStatus: "completed",
    liveUrl: "https://zentinalintelligence.com",

    coverImage: "/images/projects/zentinal-intelligence.png",
    featured: true,
  },

  {
    slug: "osip",
    title: "One-Shot Innovation Program",
    summary:
      "A landing page for an eight-week innovation program connecting early-stage innovators with technology talent to develop product ideas.",

    productOverview:
      "The One-Shot Innovation Program (OSIP) is DecisionSpaak's eight-week program for innovators and early-stage founders to shape ideas into buildable products. Its site presents the program and directs innovators and tech talent to separate external application forms.",

    responsibilities: [
      "Developed the program's landing page during my internship at DecisionSpaak Group.",
      "Translated the program's value proposition and participation requirements into a public-facing web experience.",
      "Added calls to action linking innovators and tech talent to separate Google Forms; the repository does not implement those application forms.",
    ],

    architecture: {
      overview:
        "A single-page App Router site composed from program sections, with Framer Motion animations and responsive Tailwind CSS styling. Participant calls to action are external links rather than an in-site registration flow.",

      technologies: [
        {
          category: "Frontend",
          tools: ["Next.js", "TypeScript"],
        },
        {
          category: "Styling & UI",
          tools: ["Tailwind CSS", "Framer Motion"],
        },
      ],
    },

    implementations: [
      "Developed a landing page communicating the program's objectives, structure, and participation opportunities.",
      "Implemented separate external application links for innovators and tech talent.",
    ],

    engineeringDecisions: [
      "Kept the program information and participant calls to action in one composed landing page; the repository does not implement a registration workflow.",
    ],

    outcomes: [
      "Delivered a public-facing landing page for the One-Shot Innovation Program.",
      "Established two participant pathways through external application forms; application processing is outside this frontend.",
    ],

    projectStatus: "completed",
    liveUrl: "https://osip.decisionspaak.com",

    coverImage: "/images/projects/osip.png",
    featured: true,
  },

  {
    slug: "nerstagric",
    title: "NerstAgric",
    summary:
      "A responsive agribusiness consulting website with company, services, contact, and blog pages.",

    productOverview:
      "NerstAgric is a Nigerian agribusiness consulting firm with a website designed to communicate its services, company information, and industry insights. The website provides visitors with access to the firm's service offerings, company background, contact information, and agricultural content.",

    responsibilities: [
      "Developed the website during my internship at Int+ Technology Limited, translating supplied Figma designs into a responsive Next.js application.",
      "Implemented six pages covering the landing page, About, Services, Contact, Blog, and Blog Detail experiences.",
      "Designed and implemented mobile and intermediate screen layouts independently because mobile-specific designs were not provided.",
      "Implemented dynamic blog article routes backed by local, in-repository content.",
    ],

    architecture: {
      overview:
        "A Next.js App Router site with separate pages for company information, services, contact, and blog listings. Dynamic article routes resolve slugs against static content in lib/blog.ts; there is no CMS integration in this repository.",

      technologies: [
        {
          category: "Frontend",
          tools: ["Next.js", "TypeScript"],
        },
        {
          category: "Styling & UI",
          tools: ["Tailwind CSS"],
        },
      ],
    },

    implementations: [
      "Implemented home, About, Services, Contact, Blog, and dynamic Blog Detail pages from supplied designs.",
      "Designed responsive layouts independently across screen sizes without supplied mobile design references.",
      "Resolved blog article slugs against local post data and rendered article blocks on dynamic detail routes.",
      "Added client and partner information and agricultural imagery to the marketing pages.",
    ],

    engineeringDecisions: [
      "Used a dynamic [slug] route for article pages while keeping the current content source in a local typed data module.",
      "Developed responsive layouts from the supplied desktop designs, making independent layout decisions for smaller screen sizes.",
    ],

    outcomes: [
      "Delivered a six-page responsive website covering the client's marketing, service, contact, and blog content.",
    ],

    projectStatus: "completed",
    liveUrl: "https://nerstagric.vercel.app/",

    coverImage: "/images/projects/nerstagric.png",
    featured: true,
  },

  {
    slug: "chuks-kitchen",
    title: "Chuks Kitchen",
    summary:
      "A responsive food-ordering frontend prototype for browsing menu items, with category filters reflected in the URL.",

    productOverview:
      "Chuks Kitchen is a food-ordering frontend prototype with onboarding, authentication, home, and menu-browsing screens. Account, cart, and contact routes are present as planned areas but are not implemented as complete flows.",

    responsibilities: [
      "Developed the frontend during my internship at Trueminds Innovations Ltd, translating a detailed Figma specification into a responsive application.",
      "Implemented five core pages covering Onboarding, Sign In, Sign Up, Home, and Menu.",
      "Built menu category navigation and filtering with query parameters and a derived Popular grouping.",
      "Organized auth and main layouts with route groups and shared menu and navigation components.",
    ],

    architecture: {
      overview:
        "A component-driven Next.js application built with TypeScript and Tailwind CSS. The application uses route groups to separate authentication and main application layouts, while URL search parameters manage menu filtering state.",

      technologies: [
        {
          category: "Frontend",
          tools: ["Next.js", "TypeScript"],
        },
        {
          category: "Styling & UI",
          tools: ["Tailwind CSS", "Radix UI primitives"],
        },
      ],
    },

    implementations: [
      "Implemented responsive onboarding, sign-in, sign-up, home, and menu screens from the supplied Figma specification.",
      "Implemented URL-driven category filtering using search parameters, allowing users to bookmark and share filtered menu views.",
      "Developed a virtual Popular category using an isPopular flag and array reduction to dynamically group popular menu items without introducing a separate data category.",
      "Organized authentication and main application layouts using Next.js route groups.",
    ],

    engineeringDecisions: [
      "Synchronized menu categories with URL search parameters so category links can carry the selected filter between the home and menu views.",
      "Implemented Popular as a virtual category derived from the existing menu data using an isPopular flag and array reduction, avoiding duplication of category data.",
      "Used Next.js route groups to separate authentication layouts from the main application without affecting URL structure.",
    ],

    outcomes: [
      "Delivered five responsive prototype screens; cart and account functionality remain outside the implemented scope.",
      "Implemented menu category filtering and a grouped Popular view using the existing menu data.",
      "Established a modular application structure separating authentication and main application layouts.",
    ],

    projectStatus: "completed",
    liveUrl: "https://chuks-kitchen-gamma.vercel.app/",
    repositoryUrl: "https://github.com/Dhee-codes/chuks-kitchen",

    coverImage: "/images/projects/chuks-kitchen.png",
    featured: false,
  },

  {
    slug: "spryone",
    title: "SpryOne",
    summary:
      "A responsive five-page website for a creative agency, independently developed from Figma designs as the sole developer.",

    productOverview:
      "SpryOne is a creative agency website designed to present the agency's services, showcase its projects, communicate its identity, and provide a channel for prospective clients to make contact. The website brings these functions together through a multi-page marketing experience.",

    responsibilities: [
      "Developed the website as the sole developer during my internship at Int+ Technology Limited.",
      "Owned the website frontend implementation from design handoff through deployment.",
      "Translated supplied Figma designs into five responsive pages covering Home, Services, Projects, About, and Contact.",
      "Designed mobile and intermediate screen layouts independently because mobile-specific designs were not provided.",
      "Implemented fluid typography, multi-breakpoint layouts, and semantic page structures.",
    ],

    architecture: {
      overview:
        "A multi-page Next.js application built with TypeScript and Tailwind CSS. The implementation uses reusable frontend structures and responsive styling to maintain consistency across the agency's different pages and screen sizes.",

      technologies: [
        {
          category: "Frontend",
          tools: ["Next.js", "TypeScript"],
        },
        {
          category: "Styling & UI",
          tools: ["Tailwind CSS"],
        },
      ],
    },

    implementations: [
      "Translated five Figma-designed pages into a cohesive, responsive marketing website.",
      "Developed mobile and intermediate layouts independently from the supplied desktop designs.",
      "Implemented fluid typography and multi-breakpoint layouts to maintain visual consistency across different viewport sizes.",
      "Used semantic page structure and responsive layout rules across the site's public pages.",
    ],

    engineeringDecisions: [
      "Used multi-breakpoint responsive layouts and fluid typography to accommodate screen sizes beyond the supplied design references.",
      "Prioritized semantic HTML and proper heading hierarchy to establish a meaningful document structure.",
      "Approached the implementation as an end-to-end frontend responsibility, maintaining consistency across all five pages.",
    ],

    outcomes: [
      "Delivered a complete five-page creative agency website, from Figma design handoff through deployment.",
      "Established a responsive experience across desktop and mobile screen sizes.",
      "Completed an end-to-end frontend implementation as the sole developer responsible for the codebase.",
    ],

    projectStatus: "completed",
    liveUrl: "https://spryone.vercel.app/",

    coverImage: "/images/projects/spryone.png",
    featured: false,
  },
];

export const projectStatusLabels = {
  "in-development": "In Development",
  completed: "Completed",
  discontinued: "Discontinued",
} as const;

export const projectStatusStyles = {
  "in-development": "text-amber-600 dark:text-amber-400",
  completed: "text-blue-600 dark:text-blue-400",
  discontinued: "text-text-muted",
} as const;

export function getFeaturedProjects() {
  return projects.filter((p) => p.featured).slice(0, 6);
}

export function getProjectBySlug(slug: string) {
  return projects.find((p) => p.slug === slug);
}
