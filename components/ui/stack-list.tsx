"use client";

import { Icon } from "@iconify/react";
import { techIcons } from "@/lib/tech-icons";

interface StackListProps {
  stack: string[];
  variant?: "badges" | "icons";
}

export const StackList = ({ stack, variant = "badges" }: StackListProps) => {
  return (
    <ul className="flex flex-wrap mt-auto gap-2">
      {stack.map((tech) => {
        const entry = techIcons[tech];

        if (variant === "icons") {
          if (!entry) return null;

          return (
            <li
              key={tech}
              title={tech}
              className="flex items-center justify-center w-8 h-8 rounded-md bg-card"
            >
              <Icon
                icon={entry.icon}
                className={`w-5 h-5 ${entry.invert ? "dark:invert" : ""}`}
              />
              <span className="sr-only">{tech}</span>
            </li>
          );
        }

        return (
          <li
            key={tech}
            className="text-xs px-3 py-1 bg-primary-shade text-accent dark:text-primary-off font-bold rounded-md"
          >
            {tech}
          </li>
        );
      })}
    </ul>
  );
};
