"use client";

import React from "react";
import { motion, Variants } from "motion/react";
import { ArrowUpRight, Code2, Server, BrainCircuit } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const container: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const Services = () => {
  const services = [
    {
      title: "Web Development",
      desc:
        "Building modern, responsive, and scalable web applications using React, Next.js, Node.js, Django, and FastAPI.",
      Icon: Code2,
    },
    {
      title: "Backend & APIs",
      desc:
        "Designing RESTful APIs, real-time WebSocket services, and scalable backend systems with Node.js, Django, and FastAPI.",
      Icon: Server,
    },
    {
      title: "AI & LLM Integration",
      desc:
        "Building AI/LLM-powered features and applications using RAG, LangChain, embeddings, and vector search integrated with Node.js and Python backends.",
      Icon: BrainCircuit,
    },
  ];

  return (
    <section className="w-full">
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="mx-auto max-w-5xl px-4 md:px-6"
      >
        <motion.div
          variants={item}
          className="mb-8 flex items-center justify-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground"
        >
          <span className="h-px w-8 bg-gradient-to-r from-transparent to-primary/60" />
          What I do
          <span className="h-px w-8 bg-gradient-to-l from-transparent to-primary/60" />
        </motion.div>

        <div className="overflow-hidden rounded-3xl border border-border/60 bg-card shadow-[0_30px_90px_-70px_var(--primary)]">
          <div className="divide-y divide-border/60">
            {services.map(({ title, desc, Icon }, i) => (
              <motion.div
                key={title}
                variants={item}
                className="group relative flex flex-col gap-4 p-6 transition-colors duration-300 hover:bg-primary/[0.03] sm:flex-row sm:items-center md:p-7"
              >
                <span className="pointer-events-none absolute inset-y-0 left-0 w-px bg-gradient-to-b from-transparent via-primary to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                <span className="shrink-0 font-mono text-xs tracking-widest text-muted-foreground/70 transition-colors group-hover:text-primary sm:w-8">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <span className="shrink-0 rounded-xl border border-border/70 bg-muted/50 p-2.5 transition-all duration-300 group-hover:border-primary/30 group-hover:bg-primary/10">
                  <Icon className="h-5 w-5 text-primary" />
                </span>

                <div className="flex-1">
                  <h3 className="font-display text-base font-semibold transition-colors group-hover:text-primary">
                    {title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {desc}
                  </p>
                </div>

                <Button
                  asChild
                  size="sm"
                  variant="ghost"
                  className="shrink-0 gap-1.5 text-muted-foreground transition-all duration-300 hover:text-primary sm:translate-x-2 sm:opacity-0 sm:group-hover:translate-x-0 sm:group-hover:opacity-100"
                >
                  <Link href="/contact">
                    Work with me
                    <ArrowUpRight className="size-4" />
                  </Link>
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Services;
