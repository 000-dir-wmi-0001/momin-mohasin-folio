"use client";

import React from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { portfolioData } from "@/lib/portfolio-data";
import { Briefcase, Rocket, Building2 } from "lucide-react";

const iconMap = {
  Briefcase,
  Rocket,
  Building2,
};

function CountUp({ value }: { value: string }) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const reduceMotion = useReducedMotion();
  const numeric = React.useMemo(() => {
    const parsed = Number.parseFloat(value.replace(/[^\d.]/g, ""));
    return Number.isFinite(parsed) ? parsed : null;
  }, [value]);
  const suffix = React.useMemo(() => value.replace(/[\d.,]/g, ""), [value]);
  const [display, setDisplay] = React.useState(value);

  React.useEffect(() => {
    if (!inView || reduceMotion || numeric === null) {
      setDisplay(value);
      return;
    }

    let frame = 0;
    const duration = 900;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(`${Math.round(numeric * eased)}${suffix}`);
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    setDisplay(`0${suffix}`);
    frame = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(frame);
  }, [inView, reduceMotion, numeric, suffix, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
    </span>
  );
}

interface StatsSectionProps {
  /** Dynamically computed total experience (e.g. "1.5+"), from a Server Component. */
  experienceValue?: string;
}

export const StatsSection = React.memo(({ experienceValue }: StatsSectionProps) => {
  const { experience, ...restStats } = portfolioData.stats;
  const stats = [
    experienceValue ? { ...experience, value: experienceValue } : experience,
    ...Object.values(restStats),
  ];

  return (
    <div className="relative mb-16 overflow-hidden rounded-3xl border border-border/60 bg-card shadow-[0_30px_90px_-70px_var(--primary)] md:mb-20">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/[0.04] via-transparent to-transparent" />
      <div className="grid grid-cols-1 divide-y divide-border/60 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {stats.map((stat, index) => {
          const IconComponent =
            iconMap[stat.icon as keyof typeof iconMap] || Briefcase;

          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              viewport={{ once: true, margin: "-80px" }}
              className="group relative p-7 transition-colors duration-300 hover:bg-primary/[0.03] md:p-8"
            >
              <span className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

              <div className="mb-6 flex items-center justify-between">
                <span className="font-mono text-xs tracking-widest text-muted-foreground/70 transition-colors group-hover:text-primary">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="flex size-9 items-center justify-center rounded-xl border border-border/70 bg-muted/40 text-primary transition-all duration-300 group-hover:border-primary/30 group-hover:bg-primary/10">
                  <IconComponent className={`h-4 w-4 ${stat.color}`} />
                </span>
              </div>

              {/* Value */}
              <div className="font-display mb-2 text-4xl font-semibold tracking-tight text-foreground transition-colors group-hover:text-primary md:text-5xl">
                <CountUp value={stat.value} />
              </div>

              {/* Label */}
              <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-foreground/90">
                {stat.label}
              </h3>

              {/* Description */}
              <p className="text-sm leading-relaxed text-muted-foreground">
                {stat.description}
              </p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
});

StatsSection.displayName = "StatsSection";
