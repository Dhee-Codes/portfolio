"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { LinkBtn, DownloadBtn } from "../ui/button";
import { fadeLeft, fadeRight } from "@/lib/motionVariants";
import { Phone } from "lucide-react";

export const Intro = () => {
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
        transition={{ duration: 0.4 }}
      >
        <h1 className="text-sz-lg mb-1 leading-tight">Divine Obiorah</h1>
        <h2 className="text-sz-md mb-6 leading-tight">
          Frontend <span className="gradient-highlight">Developer</span>
        </h2>
        <div className="text-base md:text-lg tracking-wide mb-12">
          <p className="mb-4">
            I build accessible user interfaces for the web. I enjoy turning product
            requirements and design concepts into responsive, intuitive web apps
            that meet real user needs.
          </p>
          <p>
            I&apos;m currently studying Computer Science at the University of
            Ibadan, graduating in 2027. I&apos;ve worked on production
            applications and contributed at different stages of product
            development, from early ideas to working features.
          </p>
        </div>
        <div className="flex flex-col lg:flex-row text-center gap-6">
          <LinkBtn
            href="#contact"
            label="Contact Me"
            className="bg-primary"
            Icon={Phone}
          />
          <DownloadBtn
            href="/docs/Divine_E._Obiorah.pdf"
            label="My Resume"
            className="bg-foreground"
          />
        </div>
      </motion.div>

      <motion.div
        className="flex justify-center items-center"
        variants={fadeRight}
        initial={prefersReducedMotion ? "visible" : "hidden"}
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
      >
        <Image
          src="/images/profile.png"
          alt="Divine Obiorah"
          width={300}
          height={300}
          loading="eager"
          className="md:w-5/7 rounded-full el-shadow"
        />
      </motion.div>
    </section>
  );
};
