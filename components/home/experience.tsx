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
    <SectionShell id="experience" header="Experience">
      <div className="flex flex-col gap-6">
        {experience.map((job) => (
          <motion.article
            key={`${job.company}-${job.period}`}
            className="bg-card rounded-2xl p-6 shadow-lg"
            variants={fadeUp}
            initial={prefersReducedMotion ? "visible" : "hidden"}
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex flex-col md:flex-row md:justify-between md:items-baseline gap-1">
              <h3 className="text-sz-md font-medium text-primary">
                {job.role}
              </h3>
              <p className="text-sm text-text-muted">{job.period}</p>
            </div>
            <p className="mt-1 mb-4">
              <span className="font-medium">{job.company}</span>{" "}
              <span className="text-sm text-text-muted">· {job.location}</span>
            </p>
            <p className="mb-4">{job.summary}</p>

            {job.projectSlugs && (
              <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
                {job.projectSlugs.map((slug) => {
                  const project = getProjectBySlug(slug);
                  if (!project) return null;

                  return (
                    <li key={slug}>
                      <Link
                        href={`/projects/${slug}`}
                        className="text-primary underline underline-offset-4"
                      >
                        {project.title}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
          </motion.article>
        ))}
      </div>
    </SectionShell>
  );
};
