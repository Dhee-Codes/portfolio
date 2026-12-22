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
      "Developed frontend interfaces across the company's web products, including an AI career platform, a university admissions platform, a creator publishing platform and public-facing websites. Integrated application workflows with backend services and contributed to the company's existing production website. Key contributions included a rich-text publishing editor and authentication workflows.",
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
      "Built a responsive food-ordering prototype from a detailed Figma specification, implementing five pages and URL-driven menu filtering within a modular Next.js structure.",
    projectSlugs: ["chuks-kitchen"],
  },
  {
    role: "Frontend Developer Intern",
    company: "Int+ Technology Limited",
    location: "Remote",
    period: "Jan 2026 to Mar 2026",
    summary:
      "Contributed new features to an existing production school management dashboard, and independently built responsive marketing websites for two clients from Figma designs.",
    projectSlugs: ["nerstagric", "spryone"],
  },
];
