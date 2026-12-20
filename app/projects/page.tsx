import { Metadata } from "next";
import Breadcrumb from "@/components/ui/breadcrumb";
import { projects } from "@/lib/projects";
import { ProjectCard } from "@/components/ui/project-card";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected projects by Divine E. Obiorah: web applications and websites built with Next.js, React and TypeScript.",
};

export default function Projects() {
  return (
    <main className="px-8 md:px-12 lg:px-32 py-24 md:py-30">
      <Breadcrumb
        items={[{ label: "Home", href: "/" }, { label: "Projects" }]}
      />

      <h2 className="text-sz-sect text-center mb-12 md:mb-20">
        All Projects
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-x-8 gap-y-16">
        {projects.map((project) => (
          <ProjectCard project={project} key={project.slug} />
        ))}
      </div>
    </main>
  );
}
