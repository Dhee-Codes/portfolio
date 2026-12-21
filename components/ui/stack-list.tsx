"use client";

import { Icon } from "@iconify/react";
import { techIcons } from "@/lib/tech-icons";

interface StackListProps {
  stack: string[];
  variant?: "badges" | "icons";
}

export const StackList = ({ stack, variant = "badges" }: StackListProps) => {
  return (
    <ul className="flex flex-wrap items-center gap-2">
      {stack.map((tech) => {
        const entry = techIcons[tech];

        if (variant === "icons") {
          if (!entry) return null;

          return (
            <li key={tech} title={tech}>
              <Icon
                icon={entry.icon}
                className={`size-5 ${entry.invert ? "dark:invert" : ""}`}
              />
              <span className="sr-only">{tech}</span>
            </li>
          );
        }

        return (
          <li
            key={tech}
            className="rounded-md bg-card/70 px-3 py-1.5 text-xs text-text-muted"
          >
            {tech}
          </li>
        );
      })}
    </ul>
  );
};
