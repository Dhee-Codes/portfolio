"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { LinkBtn, DownloadBtn } from "../ui/button";
import { fadeLeft, fadeRight } from "@/lib/motionVariants";

export const About = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="min-h-screen grid grid-cols-1 md:grid-cols-2 gap-4 px-8 md:px-12 lg:px-32 py-16 mb-16"
    >
      <motion.div
        className="flex flex-col justify-center py-12"
        variants={fadeLeft}
        initial={prefersReducedMotion ? "visible" : "hidden"}
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-sz-lg mb-6 leading-tight">
          Frontend <span className="gradient-highlight">Developer</span>
        </h2>
        <div className="text-base md:text-lg tracking-wide mb-12">
          <p className="mb-4">
            My work starts from Figma designs and ends in production code in
            Next.js, React and TypeScript. My internships have covered marketing
            sites, dashboards and full web applications.
          </p>
          <p className="mb-4">
            Most of that work involved connecting interfaces to real backends.
            I&apos;ve consumed REST APIs, implemented authentication with Google
            OAuth, OTP verification and cookie-based sessions, and managed data
            flow between server and client. Working through those integrations
            is what drew me toward the rest of the stack.
          </p>
          <p>
            I&apos;m interested in how an application fits together: how
            services communicate, how data moves, and the decisions that keep a
            system dependable as it grows. I&apos;m building toward full-stack
            development while continuing to ship frontend work. I study Computer
            Science at the University of Ibadan and graduate in 2027.
          </p>
        </div>
        <div className="flex flex-col lg:flex-row text-center gap-6">
          <LinkBtn
            href="#projects"
            label="View my projects"
            className="bg-primary"
          />
          <DownloadBtn
            href="/docs/Divine_E._Obiorah.pdf"
            label="Download Resume"
            className="bg-foreground"
          />
        </div>
      </motion.div>

      <motion.div
        className="flex justify-center items-center order-first md:order-0"
        variants={fadeRight}
        initial={prefersReducedMotion ? "visible" : "hidden"}
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <Image
          src="/images/profile.png"
          alt="Divine Obiorah"
          width={300}
          height={300}
          className="md:w-4/5 rounded-full el-shadow"
        />
      </motion.div>
    </section>
  );
};
