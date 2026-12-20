export interface Experience {
  role: string;
  company: string;
  location: string;
  period: string;
  summary: string;
  projectSlugs?: string[];
}

export const experience: Experience[] = [
  {
    role: "Software Innovation Intern (Spaak Labs)",
    company: "DecisionSpaak Group",
    location: "Remote",
    period: "Jul 2026 to Dec 2026",
    summary:
      "Owned the frontend of five web apps and sites, including an AI career platform, a university admissions platform and a creator publishing platform, and implemented authentication and backend integration. Also added an Impact page to the company's existing production website.",
    projectSlugs: [
      "forpsie",
      "elphs-ai",
      "upora-ai",
      "zentinal-intelligence",
      "osip",
    ],
  },
  {
    role: "Frontend Developer Intern",
    company: "Trueminds Innovations Ltd",
    location: "Remote",
    period: "Feb 2026 to Apr 2026",
    summary:
      "Built five high-fidelity pages of a food delivery platform from a complex Figma spec using Next.js, TypeScript, Tailwind CSS and Shadcn UI, with URL-driven filtering and a modular component library.",
    projectSlugs: ["chuks-kitchen"],
  },
  {
    role: "Frontend Developer Intern",
    company: "Int+ Technology Limited",
    location: "Remote",
    period: "Jan 2026 to Mar 2026",
    summary:
      "Added an Apps & Tools module to an existing production school management dashboard, and built responsive marketing websites from Figma designs for a creative agency and an agribusiness consultancy.",
    projectSlugs: ["nerstagric", "spryone"],
  },
];
