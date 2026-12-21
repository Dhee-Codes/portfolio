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
      "Served as the frontend developer across the company's web products, building and shipping interfaces for an AI career platform, a university admissions platform, a creator publishing platform and several public websites, and connecting them to backend services. Also contributed to the company's existing production website. Most notable work: the creator publishing platform's rich-text editor and the admissions platform's authentication.",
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
      "Worked from a detailed Figma specification to build the customer-facing frontend of a food ordering platform, with a focus on a clean, modular structure.",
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
