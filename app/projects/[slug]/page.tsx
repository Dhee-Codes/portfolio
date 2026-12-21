import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  CheckCircle2,
  CircleDot,
  Code2,
  GitBranch,
  Layers3,
} from "lucide-react";

import Breadcrumb from "@/components/ui/breadcrumb";
import { getProjectBySlug, projects } from "@/lib/projects";
import { ExternalLinkBtn } from "@/components/ui/button";
import { ProjectVideo } from "@/components/ui/project-video";
import { StackList } from "@/components/ui/stack-list";

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) return {};

  return {
    title: project.title,
    description: project.summary,
  };
}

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

function Section({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mb-16">
      <div className="mb-6">
        <h2 className="text-2xl font-heading mb-2">{title}</h2>
        {description && (
          <p className="text-sm text-text-muted max-w-[65ch]">{description}</p>
        )}
      </div>

      {children}
    </section>
  );
}

function ContentList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col gap-5">
      {items.map((item, index) => (
        <li key={item} className="flex gap-4">
          <span className="text-sm text-text-muted tabular-nums pt-1">
            {String(index + 1).padStart(2, "0")}
          </span>

          <p className="text-base leading-relaxed">{item}</p>
        </li>
      ))}
    </ul>
  );
}

export default async function ProjectDetails({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) notFound();

  return (
    <main className="min-h-screen px-6 py-24 md:px-12 md:py-30 lg:px-32">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Projects", href: "/projects" },
          { label: project.title },
        ]}
      />

      {/* Project heading */}
      <header className="mb-12 text-center md:mb-20">
        <h1 className="mb-4 text-sz-sect">{project.title}</h1>

        <p className="mx-auto max-w-[65ch] text-sz-md text-text-muted">
          {project.summary}
        </p>

        <div
          className={`mt-6 inline-flex items-center gap-2 text-sm font-medium ${
            projectStatusStyles[project.projectStatus]
          }`}
        >
          {project.projectStatus === "completed" ? (
            <CheckCircle2 className="size-4" />
          ) : (
            <CircleDot className="size-4" />
          )}

          {projectStatusLabels[project.projectStatus]}
        </div>
      </header>

      <div className="grid grid-cols-1 gap-y-16 lg:grid-cols-3 lg:gap-x-16">
        {/* Main content */}
        <div className="min-w-0 lg:col-span-2 lg:row-start-1">
          {/* Project media */}
          <div className="mb-16">
            <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-primary/10">
              {project.demoVideoUrl ? (
                <ProjectVideo
                  src={project.demoVideoUrl}
                  poster={project.coverImage}
                />
              ) : (
                <Image
                  src={project.coverImage}
                  alt={`${project.title} project preview`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className="object-cover"
                />
              )}
            </div>

            {project.gallery && project.gallery.length > 0 && (
              <div
                className="mt-4 flex gap-4 overflow-x-auto pb-3 snap-x snap-mandatory"
                aria-label="Project screenshots"
              >
                {project.gallery.map((shot) => (
                  <div
                    key={shot.src}
                    className="relative aspect-video w-[85%] shrink-0 snap-start overflow-hidden rounded-lg bg-primary/10 sm:w-[70%] md:w-[60%]"
                  >
                    <Image
                      src={shot.src}
                      alt={shot.alt}
                      fill
                      sizes="(max-width: 640px) 85vw, (max-width: 768px) 70vw, 60vw"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Product overview */}
          <Section
            title="Product overview"
            description="Understanding the product, its objectives, and the problem it addresses."
          >
            <p className="text-base leading-[1.9] text-text-muted">
              {project.productOverview}
            </p>
          </Section>

          {/* Responsibilities */}
          <Section
            title="My responsibilities"
            description="The areas I directly contributed to during the development of this project."
          >
            <ContentList items={project.responsibilities} />
          </Section>

          {/* Key implementations */}
          <Section
            title="Key implementations"
            description="The features and technical challenges I worked on."
          >
            <ContentList items={project.implementations} />
          </Section>

          {/* Engineering decisions */}
          <Section
            title="Engineering decisions"
            description="The technical considerations and reasoning behind key implementation choices."
          >
            <ContentList items={project.engineeringDecisions} />
          </Section>

          {/* Outcomes */}
          <Section
            title="Outcomes"
            description="What was delivered and the resulting capabilities of the product."
          >
            <div className="flex flex-col gap-5">
              {project.outcomes.map((outcome) => (
                <div key={outcome} className="flex gap-3">
                  <CheckCircle2 className="mt-1 size-5 shrink-0 text-primary" />

                  <p className="text-base leading-relaxed">{outcome}</p>
                </div>
              ))}
            </div>
          </Section>
        </div>

        {/* Technical sidebar */}
        <aside className="min-w-0 lg:col-start-3 lg:row-start-1 lg:row-span-2">
          <div className="flex flex-col gap-12 lg:sticky lg:top-24">
            {/* Architecture */}
            <section>
              <div className="mb-4 flex items-center gap-2">
                <Layers3 className="size-5 text-primary" />
                <h2 className="text-lg font-heading">Architecture</h2>
              </div>

              <p className="text-sm leading-relaxed text-text-muted">
                {project.architecture.overview}
              </p>
            </section>

            {/* Technologies */}
            <section>
              <div className="mb-6 flex items-center gap-2">
                <Code2 className="size-5 text-primary" />
                <h2 className="text-lg font-heading">Technologies & tools</h2>
              </div>

              <div className="flex flex-col gap-6">
                {project.architecture.technologies.map((group) => (
                  <div key={group.category}>
                    <h3 className="mb-3 text-sm font-medium text-text-muted">
                      {group.category}
                    </h3>

                    <StackList stack={group.tools} variant="badges" />
                  </div>
                ))}
              </div>
            </section>

            {/* Resources */}
            {(project.liveUrl ||
              project.repositoryUrl ||
              project.demoVideoUrl) && (
              <section>
                <div className="mb-5 flex items-center gap-2">
                  <GitBranch className="size-5 text-primary" />
                  <h2 className="text-lg font-heading">Project resources</h2>
                </div>

                <div className="flex flex-col gap-3">
                  {project.liveUrl && (
                    <ExternalLinkBtn
                      href={project.liveUrl}
                      label="View live project"
                      className="bg-primary/60"
                    />
                  )}

                  {project.repositoryUrl && (
                    <ExternalLinkBtn
                      href={project.repositoryUrl}
                      label="View source code"
                      className="border"
                    />
                  )}

                  {project.demoVideoUrl && (
                    <ExternalLinkBtn
                      href={project.demoVideoUrl}
                      label="Watch project demo"
                      className="el-shadow"
                    />
                  )}
                </div>
              </section>
            )}
          </div>
        </aside>
      </div>
    </main>
  );
}
