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
            className="group relative isolate inline-flex items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-linear-to-br from-foreground via-foreground to-foreground/85 px-8 py-4 text-base font-semibold text-card shadow-lg shadow-foreground/15 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-foreground/20 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
          >
            <span className="relative z-10">See my work</span>

            {/* Moving light streak */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 -left-1/2 z-0 w-1/3 -skew-x-25 bg-linear-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[500%]"
            />
          </Link>
        </div>
      </div>
    </section>
  );
};
