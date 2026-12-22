import { Intro } from "@/components/home/intro";
import { Experience } from "@/components/home/experience";
import { TechStack } from "@/components/home/tech-stack";
import { Projects } from "@/components/home/projects";
import { Contact } from "@/components/home/contact";

export default function Home() {
  return (
    <main>
      <Intro />
      <Projects />
      <Experience />
      <TechStack />
      <Contact />
    </main>
  );
}
