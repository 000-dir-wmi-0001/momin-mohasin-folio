"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, ChevronDown, HelpCircle } from "lucide-react";
import { faqData } from "@/lib/faq-data";

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="w-full border-t border-border/60 py-20 md:py-28 lg:py-32">
      <div className="relative mx-auto max-w-6xl px-4 md:px-6">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          {/* Intro */}
          <div className="self-start lg:sticky lg:top-28">
            <div className="mb-6 inline-flex items-center rounded-full border border-primary/15 bg-muted/50 px-3.5 py-1.5 font-mono text-xs font-medium uppercase tracking-widest text-muted-foreground shadow-[0_0_30px_-22px_var(--primary)]">
              <HelpCircle className="mr-1.5 h-3.5 w-3.5 shrink-0 text-primary" />
              Frequently Asked Questions
            </div>
            <h2
              id="faq-heading"
              className="font-display mb-5 text-balance text-3xl font-bold leading-[1.05] tracking-[-0.03em] md:text-4xl lg:text-5xl"
            >
              Got Questions?
              <span className="block text-primary">I&apos;ve Got Answers</span>
            </h2>
            <p className="max-w-md text-base leading-relaxed text-muted-foreground md:text-lg">
              Here are some common questions about my services, experience, and
              how I can help bring your project to life.
            </p>

            <div className="mt-8 hidden rounded-2xl border border-border/60 bg-card p-5 lg:block">
              <p className="text-sm font-semibold">Still curious?</p>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                The fastest way to get a straight answer is to send me a note.
              </p>
              <a
                href="/contact"
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Get in touch
                <ArrowUpRight className="size-3.5" />
              </a>
            </div>
          </div>

          {/* Accordion */}
          <div className="space-y-3">
            {faqData.map((faq, index) => {
              const isOpen = openIndex === index;

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{
                    delay: Math.min(index * 0.06, 0.3),
                    duration: 0.4,
                  }}
                  className={`group relative overflow-hidden rounded-2xl border bg-card transition-[border-color,box-shadow] duration-300 ${
                    isOpen
                      ? "border-primary/40 shadow-[0_20px_60px_-45px_var(--primary)]"
                      : "border-border/60 hover:border-primary/30"
                  }`}
                >
                  <span
                    className={`absolute inset-y-0 left-0 w-px bg-gradient-to-b from-transparent via-primary to-transparent transition-opacity duration-300 ${
                      isOpen ? "opacity-100" : "opacity-0"
                    }`}
                  />

                  <button
                    id={`faq-question-${index}`}
                    onClick={() => toggleFAQ(index)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors duration-200 hover:bg-primary/[0.02]"
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${index}`}
                  >
                    <span className="font-display text-sm font-semibold text-foreground md:text-base">
                      {faq.question}
                    </span>
                    <motion.div
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                      className={`shrink-0 rounded-full border p-1 transition-colors duration-300 ${
                        isOpen
                          ? "border-primary/30 bg-primary/10 text-primary"
                          : "border-border/60 bg-muted/60 text-muted-foreground"
                      }`}
                    >
                      <ChevronDown className="h-4 w-4" />
                    </motion.div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-answer-${index}`}
                        role="region"
                        aria-labelledby={`faq-question-${index}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-border/50 px-5 pb-4 pt-3 text-sm leading-relaxed text-muted-foreground">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
