import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import Breadcrumb from "@/components/ui/breadcrumb";
import { getProjectBySlug, projects } from "@/lib/projects";
import { StackList } from "@/components/ui/stack-list";
import { ExternalLinkBtn } from "@/components/ui/button";
import { ProjectVideo } from "@/components/ui/project-video";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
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

export default async function ProjectDetails({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const facts = [
    { label: "Role", value: project.role },
    { label: "Context", value: project.context },
    { label: "Period", value: project.period },
  ].filter((fact) => fact.value);

  return (
    <main className="min-h-screen px-8 md:px-12 lg:px-32 py-24 md:py-30">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Projects", href: "/projects" },
          { label: project.title },
        ]}
      />

      <h1 className="text-sz-sect text-center mb-4">{project.title}</h1>
      <p className="text-sz-md text-text-muted text-center max-w-[60ch] mx-auto mb-12 md:mb-20">
        {project.summary}
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-3 lg:gap-x-18">
        <div className="lg:col-span-2 lg:row-start-1 mb-12">
          <div className="relative w-full aspect-video overflow-hidden">
            {project.demoVideo ? (
              <ProjectVideo
                src={project.demoVideo}
                poster={project.coverImage}
              />
            ) : (
              <Image
                src={project.coverImage}
                alt={project.title}
                fill
                loading="eager"
                sizes="(max-width: 1024px) 100vw, 66vw"
                className="object-cover scale-[100.3%]"
              />
            )}
          </div>

          {project.gallery && project.gallery.length > 0 && (
            <div className="grid grid-cols-2 gap-4 mt-4">
              {project.gallery.map((shot) => (
                <div key={shot.src} className="relative w-full aspect-video">
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    fill
                    sizes="(max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        <aside className="lg:col-start-3 lg:row-start-1 lg:row-span-2 lg:sticky lg:top-24 lg:self-start mb-12 lg:mb-0">
          {facts.length > 0 && (
            <dl className="flex flex-col gap-4 mb-12">
              {facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="text-md font-heading">{fact.label}</dt>
                  <dd className="text-base">{fact.value}</dd>
                </div>
              ))}
            </dl>
          )}

          <h3 className="text-lg mb-4">Tech Stack</h3>
          <div className="mb-12">
            <StackList stack={project.techStack} />
          </div>

          <h3 className="text-lg mb-4">Links</h3>
          <div className="flex flex-col gap-4">
            {project.myUrl && (
              <ExternalLinkBtn
                href={project.myUrl}
                label="Live Demo"
                className="bg-primary/60"
              />
            )}
            {project.officialUrl && (
              <ExternalLinkBtn
                label="Visit Site"
                href={project.officialUrl}
                className="el-shadow"
              />
            )}
            {project.githubUrl && (
              <ExternalLinkBtn
                href={project.githubUrl}
                label="GitHub"
                className="border"
              />
            )}
          </div>
        </aside>

        <div className="lg:col-span-2 lg:row-start-2 text-sz-md">
          <section className="mb-12">
            <h3 className="mb-4">Overview</h3>
            <p>{project.description}</p>
          </section>

          {project.highlights && project.highlights.length > 0 && (
            <section className="mb-12">
              <h3 className="mb-4">What I built</h3>
              <ul className="list-disc list-outside pl-6">
                {project.highlights.map((item) => (
                  <li key={item} className="pl-2 md:pl-4 mb-2">
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {project.approach && (
            <section className="mb-12">
              <h3 className="mb-4">Technical decisions</h3>
              <p>{project.approach}</p>
            </section>
          )}

          {project.challenges && project.challenges.length > 0 && (
            <section className="mb-12">
              <h3 className="mb-4">Challenges</h3>
              <ul className="list-disc list-outside pl-6">
                {project.challenges.map((challenge) => (
                  <li key={challenge} className="pl-2 md:pl-4 mb-2">
                    {challenge}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>
    </main>
  );
}
