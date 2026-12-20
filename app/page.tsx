"use client";

import { Hero } from "@/components/home/hero";
import { About } from "@/components/home/about";
import { Experience } from "@/components/home/experience";
import { TechStack } from "@/components/home/tech-stack";
import { Projects } from "@/components/home/projects";
import { Contact } from "@/components/home/contact";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Projects />
      <Experience />
      <TechStack />
      <Contact />
    </main>
  );
}
