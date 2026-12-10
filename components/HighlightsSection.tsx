"use client";

import { motion } from "motion/react";
import { portfolioData } from "@/lib/portfolio-data";
import { Code, Wrench, Rocket } from "lucide-react";

const iconMap = {
  Code,
  Wrench,
  Rocket,
};

export function HighlightsSection() {
  const highlights = Object.values(portfolioData.highlights);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
      {highlights.map((highlight, index) => {
        const IconComponent = iconMap[highlight.icon as keyof typeof iconMap] || Code;

        return (
          <motion.div
            key={highlight.title}
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.5, delay: index * 0.08, ease: "easeOut" }}
            viewport={{ once: true, margin: "-80px" }}
            whileHover={{ y: -4 }}
            className="group relative overflow-hidden rounded-2xl border border-border/60 bg-card p-6 transition-[border-color,box-shadow] duration-300 hover:border-primary/30 hover:shadow-[0_24px_70px_-42px_var(--primary)] md:p-7"
          >
            <div className="pointer-events-none absolute -right-12 -top-12 size-32 rounded-full bg-primary/[0.08] blur-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

            {/* Corner bracket accent, revealed on hover */}
            <span className="absolute right-4 top-4 h-3 w-3 border-r border-t border-transparent transition-colors duration-300 group-hover:border-primary/50" />

            <div className="mb-6 flex items-center justify-between">
              <span className="font-mono text-xs tracking-widest text-muted-foreground/70 transition-colors group-hover:text-primary">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="flex size-9 items-center justify-center rounded-xl border border-border/70 bg-muted/40 text-primary transition-all duration-300 group-hover:border-primary/30 group-hover:bg-primary/10">
                <IconComponent className={`h-4 w-4 ${highlight.color}`} />
              </span>
            </div>

            <h3 className="font-display mb-2.5 text-lg font-semibold text-foreground transition-colors group-hover:text-primary">
              {highlight.title}
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {highlight.description}
            </p>
          </motion.div>
        );
      })}
    </div>
  );
}
