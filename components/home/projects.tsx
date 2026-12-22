"use client";

import { ArrowRight } from "lucide-react";
import { getFeaturedProjects } from "@/lib/projects";
import { SectionShell } from "./section-shell";
import { ProjectCard } from "../ui/project-card";
import { LinkBtn } from "../ui/button";
import { motion, useReducedMotion } from "framer-motion";
import { fadeUp } from "@/lib/motionVariants";

const featured = getFeaturedProjects();

export const Projects = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <SectionShell
      id="projects"
      index="Selected Works"
      header="Things I've built."
    >
      <div
        id="projects"
        className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-16 mb-16"
      >
        {featured.map((project, index) => (
          <motion.div
            key={project.slug}
            variants={fadeUp}
            initial={prefersReducedMotion ? "visible" : "hidden"}
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
          >
            <ProjectCard project={project} />
          </motion.div>
        ))}
      </div>

      <div className="flex justify-center">
        <LinkBtn
          href="/projects"
          label="View all projects"
          className="max-sm:w-full bg-primary"
          Icon={ArrowRight}
        />
      </div>
    </SectionShell>
  );
};
