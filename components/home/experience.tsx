"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { fadeUp } from "@/lib/motionVariants";
import { experience } from "@/lib/experience";
import { getProjectBySlug } from "@/lib/projects";
import { SectionShell } from "./section-shell";

export const Experience = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <SectionShell
      id="experience"
      index="Experience"
      header="Where I've worked."
    >
      <div className="divide-y divide-primary">
        {experience.map((job) => {
          const relatedProjects = (job.projectSlugs ?? [])
            .map((slug) => getProjectBySlug(slug))
            .filter((project) => project !== undefined);

          return (
            <motion.article
              key={`${job.company}-${job.period}`}
              className="grid gap-4 py-7 first:pt-0 last:pb-0 md:grid-cols-[minmax(0,1fr)_auto] md:gap-8"
              variants={fadeUp}
              initial={prefersReducedMotion ? "visible" : "hidden"}
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="min-w-0">
                <h3 className="text-sz-md font-medium text-primary">
                  {job.role}
                </h3>

                <p className="mt-1 text-sm">
                  <span className="font-medium">{job.company}</span>
                  <span className="text-text-muted"> · {job.location}</span>
                </p>

                <p className="mt-3 max-w-2xl leading-relaxed text-text-muted">
                  {job.summary}
                </p>

                {relatedProjects.length > 0 && (
                  <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm">
                    <span className="text-xs text-text-muted">
                      Related projects
                    </span>

                    {relatedProjects.map((project) => (
                      <Link
                        key={project.slug}
                        href={`/projects/${project.slug}`}
                        className="text-primary underline underline-offset-4 transition-colors hover:text-primary/70"
                      >
                        {project.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <p className="text-sm text-text-muted md:whitespace-nowrap md:pt-1">
                {job.period}
              </p>
            </motion.article>
          );
        })}
      </div>
    </SectionShell>
  );
};
