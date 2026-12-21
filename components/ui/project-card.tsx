import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/projects";
import { StackList } from "./stack-list";

const projectStatusLabels = {
  "in-development": "In Development",
  completed: "Completed",
  discontinued: "Discontinued",
} as const;

const projectStatusStyles = {
  "in-development": "text-amber-600",
  completed: "text-blue-600",
  discontinued: "text-text-muted",
} as const;

export const ProjectCard = ({ project }: { project: Project }) => {
  const technologies = project.architecture.technologies.flatMap(
    (group) => group.tools,
  );

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-xl bg-accent/10 shadow-lg transition-all duration-300 hover:el-shadow"
    >
      {/* Cover image */}
      <div className="relative aspect-video w-full overflow-hidden">
        <Image
          src={project.coverImage}
          alt=""
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-3 flex items-center justify-between gap-3">
          <h3 className="text-xl text-foreground">{project.title}</h3>

          <span
            className={`shrink-0 text-xs font-medium ${
              projectStatusStyles[project.projectStatus]
            }`}
          >
            {projectStatusLabels[project.projectStatus]}
          </span>
        </div>

        <p className="mb-6 line-clamp-3 text-sm leading-relaxed text-text-muted">
          {project.summary}
        </p>

        {/* Technologies */}
        <div className="mt-auto">
          <StackList stack={technologies.slice(0, 5)} variant="icons" />
        </div>
      </div>
    </Link>
  );
};
