"use client";

import React from "react";
import { motion, Variants } from "motion/react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowDown, ArrowRight, FileDown, Sparkles } from "lucide-react";
import Link from "next/link";
import { portfolioData } from "@/lib/portfolio-data";

const MotionImage = motion.create(Image);
const MotionButton = motion.create(Button);

const container: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.09, delayChildren: 0.1 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

interface HeroProps {
  /** Dynamically computed total experience (e.g. "1.5+"), from a Server Component. */
  experienceValue?: string;
}

const Hero = ({ experienceValue }: HeroProps) => {
  const stats = [
    { value: experienceValue ?? portfolioData.stats.experience.value, label: "Years Exp." },
    { value: portfolioData.stats.projects.value, label: "Projects" },
    { value: portfolioData.stats.companies.value, label: "Companies" },
  ];

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="visible"
      className="relative w-full max-w-7xl mx-auto px-4 md:px-6 py-20 lg:py-28"
      style={{ contain: "layout style paint" }}
    >
      {/* Technical backdrop: blueprint grid, dot texture and a soft accent glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="bg-blueprint mask-fade absolute inset-0 opacity-[0.55]" />
        <div className="bg-dots mask-fade absolute inset-0 opacity-40" />
        <div className="absolute left-1/2 top-1/4 h-96 w-[36rem] -translate-x-1/2 rounded-full bg-primary/10 blur-[110px]" />
        <div className="absolute -right-24 top-10 size-72 rounded-full bg-primary/5 blur-[90px]" />
      </div>

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-8 items-center">
        {/* Content */}
        <div className="lg:col-span-7 text-center lg:text-left">
          <motion.div
            variants={item}
            className="inline-flex items-center gap-2 px-4 py-1.5 mb-8 text-xs font-mono font-medium tracking-widest uppercase text-muted-foreground bg-muted/50 rounded-full border border-primary/20 shadow-[0_0_30px_-18px_var(--primary)]"
          >
            <Sparkles className="w-3.5 h-3.5 text-primary" />
            Welcome to my portfolio
          </motion.div>

          <h1 className="mb-6">
            <motion.span
              variants={item}
              className="block text-xs md:text-sm font-mono font-medium tracking-[0.2em] text-muted-foreground uppercase mb-3"
            >
              Hi, I&apos;m
            </motion.span>

            <span className="sr-only">Momin Mohasin</span>
            <motion.span
              aria-hidden="true"
              variants={item}
              className="font-display block text-6xl sm:text-7xl lg:text-[5.5rem] font-bold leading-[0.92] tracking-[-0.05em] mb-5"
            >
              Momin
              <br />
              <span className="text-primary">Mohasin</span>
            </motion.span>

            <motion.span
              variants={item}
              className="mb-4 block h-1 w-20 rounded-full bg-gradient-to-r from-primary via-primary/70 to-transparent lg:mx-0 mx-auto"
            />

            <motion.span
              variants={item}
              className="block font-mono text-sm md:text-base font-medium uppercase tracking-[0.18em] text-muted-foreground"
            >
              Senior Software Engineer
            </motion.span>
          </h1>

          <motion.p
            variants={item}
            className="text-balance text-base md:text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0 leading-relaxed mb-10"
          >
            I build scalable production applications with React, Next.js,
            NestJS, and FastAPI, with hands-on experience building AI/LLM-powered
            features using RAG and LangChain. Currently working at Brilliantech
            Software Pvt Ltd, passionate about creating impactful digital
            solutions.
          </motion.p>

          {/* Stats strip */}
          <motion.div
            variants={item}
            className="flex items-center justify-center lg:justify-start gap-6 mb-10"
          >
            {stats.map((stat, i) => (
              <React.Fragment key={stat.label}>
                {i > 0 && <div className="h-8 w-px bg-border" />}
                <div>
                  <p
                    className={`font-display text-2xl font-semibold tabular-nums leading-none mb-1 ${
                      i === 0 ? "text-primary" : ""
                    }`}
                  >
                    {stat.value}
                  </p>
                  <p className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                    {stat.label}
                  </p>
                </div>
              </React.Fragment>
            ))}
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            variants={item}
            className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start"
          >
            <MotionButton
              asChild
              size="lg"
              className="group px-7 gap-2.5 shadow-md shadow-primary/10 hover:shadow-lg hover:shadow-primary/20 transition-shadow duration-300"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <Link href="/projects" className="flex items-center gap-2.5">
                View My Work
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
            </MotionButton>

            <MotionButton
              asChild
              variant="outline"
              size="lg"
              className="group px-7 gap-2.5"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <a
                href="/resume.pdf"
                download="Momin_Mohasin_Resume.pdf"
                className="flex items-center gap-2.5"
              >
                <FileDown className="w-4 h-4" />
                Download Resume
              </a>
            </MotionButton>
          </motion.div>
        </div>

        {/* Portrait */}
        <motion.div
          variants={item}
          className="lg:col-span-5 flex justify-center lg:justify-end"
        >
          <div className="relative">
            {/* Offset panel behind the photo */}
            <div className="absolute -inset-3 hidden translate-x-3 translate-y-3 rounded-4xl border border-border/70 sm:block" />
            <div className="absolute -inset-6 hidden rounded-full bg-primary/10 blur-3xl sm:block" />

            {/* Photo frame */}
            <div className="relative rounded-4xl bg-gradient-to-br from-primary/60 via-border/70 to-transparent p-[1.5px] shadow-2xl">
              <div className="relative w-64 h-72 sm:w-72 sm:h-80 lg:w-80 lg:h-96 rounded-[calc(2rem-1.5px)] overflow-hidden bg-muted">
                <MotionImage
                  src="/momin-1.jpeg"
                  alt="Momin Mohasin - Senior Software Engineer specializing in React, Next.js, NestJS, FastAPI, and LLM integration"
                  fill
                  priority
                  quality={75}
                  sizes="(min-width: 1024px) 320px, (min-width: 640px) 288px, 256px"
                  className="object-cover"
                  draggable={false}
                  whileHover={{
                    scale: 1.03,
                    transition: { duration: 0.4, ease: "easeOut" },
                  }}
                />

                <div className="surface-grid pointer-events-none absolute inset-0 opacity-[0.07] mix-blend-overlay" />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/50 via-transparent to-transparent" />

                {/* Corner brackets */}
                <span className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-background/70" />
                <span className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-background/70" />
                <span className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-background/70" />
                <span className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-background/70" />
              </div>
            </div>

            {/* Floating tech badge */}
            <div className="absolute -top-4 right-3 hidden items-center gap-1.5 rounded-full border border-border bg-card/90 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground shadow-lg backdrop-blur sm:flex">
              <Sparkles className="size-3 text-primary" />
              Senior Software Engineer
            </div>

            {/* Floating status badge */}
            <div className="absolute -bottom-5 -left-5 sm:-bottom-6 sm:-left-6 rounded-2xl border border-border bg-card px-4 py-3 shadow-xl">
              <div className="flex items-center gap-2.5">
                <span className="relative flex size-2 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-foreground opacity-75" />
                  <span className="relative inline-flex size-2 rounded-full bg-foreground" />
                </span>
                <div>
                  <p className="text-xs font-semibold leading-tight">
                    Open to opportunities
                  </p>
                  <p className="text-[11px] text-muted-foreground leading-tight">
                    Pune, India
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.a
        href="#overview"
        aria-label="Scroll to overview"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground transition-colors hover:text-primary lg:flex"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.6 }}
      >
        Scroll
        <motion.span
          className="flex size-8 items-center justify-center rounded-full border border-border/70 bg-background/60 backdrop-blur"
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="size-3.5" />
        </motion.span>
      </motion.a>
    </motion.div>
  );
};

export default React.memo(Hero);
