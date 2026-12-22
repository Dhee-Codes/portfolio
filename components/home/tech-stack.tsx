"use client";

import { Icon } from "@iconify/react";
import { motion, useReducedMotion } from "framer-motion";
import { SectionShell } from "./section-shell";
import { techIcons } from "@/lib/tech-icons";

const techGroups = [
  { group: "Languages", techs: ["HTML5", "CSS3", "JavaScript", "TypeScript"] },
  {
    group: "Frameworks & Libraries",
    techs: ["Next.js", "React", "Framer Motion"],
  },
  { group: "Styling & UI", techs: ["Tailwind CSS", "Shadcn UI"] },
  {
    group: "Tools",
    techs: ["Git", "GitHub", "Figma", "VS Code", "Linux"],
  },
];

const listVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: 20 },
  visible: { opacity: 1, x: 0 },
};

export const TechStack = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <SectionShell
      id="tech-stack"
      index="Technologies"
      header="Tools I work with."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {techGroups.map((group) => (
          <div
            key={group.group}
            className="bg-card/60 rounded-2xl p-6 shadow-lg"
          >
            <h3 className="text-sz-md font-medium mb-4 text-primary">
              {group.group}
            </h3>
            <div className="w-full h-px bg-primary mb-6" />
            <motion.ul
              className="flex flex-col gap-4"
              variants={listVariants}
              initial={prefersReducedMotion ? "visible" : "hidden"}
              whileInView="visible"
              viewport={{ once: true }}
            >
              {group.techs.map((tech) => {
                const { icon, invert } = techIcons[tech];

                return (
                  <motion.li
                    key={tech}
                    className="flex items-center gap-6"
                    variants={itemVariants}
                    transition={{ duration: 0.6 }}
                  >
                    <Icon
                      icon={icon}
                      className={`w-5 h-5 shrink-0 ${invert ? "dark:invert" : ""}`}
                    />
                    <span className="text-sm text-text-muted">{tech}</span>
                  </motion.li>
                );
              })}
            </motion.ul>
          </div>
        ))}
      </div>
    </SectionShell>
  );
};
