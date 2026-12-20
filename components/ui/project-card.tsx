import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/projects";
import { StackList } from "./stack-list";

export const ProjectCard = ({ project }: { project: Project }) => {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="flex flex-col h-full bg-primary/10 overflow-hidden rounded-xl shadow-lg hover:el-shadow transition-all duration-300 group"
    >
      <div className="relative w-full aspect-video">
        <Image
          src={project.coverImage}
          alt=""
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover group-hover:scale-105 transition-all duration-500"
        />
      </div>
      <div className="flex flex-col flex-1 p-3 pb-6">
        <h3 className="text-xl mb-1 text-foreground">{project.title}</h3>
        {project.context && (
          <p className="text-xs text-text-muted mb-3">{project.context}</p>
        )}
        <p className="text-sm text-text-muted mb-4 line-clamp-3">
          {project.summary}
        </p>
        <StackList stack={project.techStack} variant="icons" />
      </div>
    </Link>
  );
};
