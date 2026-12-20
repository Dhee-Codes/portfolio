import Link from "next/link";

export const Hero = () => {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center px-5 pt-20 md:pt-22">
      <div className="md:max-w-[70%] flex flex-col items-center">
        <h1 className="text-sz-xl mb-6 leading-tight max-w-[16ch] motion-safe:animate-hero-title">
          Aligning design precision with{" "}
          <span className="gradient-highlight">engineering intuition</span>
        </h1>

        <p className="flex flex-wrap text-sz-md leading-[1.2] justify-center font-medium max-w-[60ch] mb-12 md:mb-16 motion-safe:animate-hero-text">
          I&apos;m Divine Obiorah, a Frontend developer working with Next.js,
          React and TypeScript, building responsive, accessible interfaces for
          production web apps.
        </p>

        <div className="motion-safe:animate-hero-cta">
          <Link
            href="/#projects"
            className="inline-block bg-foreground el-shadow text-card text-base font-bold rounded-xl px-8 py-4 focus:ring-accent hover:scale-105 transition-transform duration-300"
          >
            See my work
          </Link>
        </div>
      </div>
    </section>
  );
};
