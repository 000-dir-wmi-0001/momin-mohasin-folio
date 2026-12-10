"use client";

import { motion } from "motion/react";
import { Badge } from "@/components/ui/badge";
import { Code, Layers, Database, Wrench, Shield, Sparkles } from "lucide-react";

interface SkillCategory {
  icon: string;
  color: string;
  skills: string[];
}

interface SkillsShowcaseProps {
  skillCategories: Record<string, SkillCategory>;
  title?: string;
}

const iconMap = {
  Code,
  Layers,
  Database,
  Wrench,
  Shield,
  Sparkles,
};

export const SkillsShowcase = ({
  skillCategories,
  title = "",
}: SkillsShowcaseProps) => {
  const allSkills = Array.from(
    new Set(Object.values(skillCategories).flatMap((category) => category.skills))
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      viewport={{ once: true, margin: "-100px" }}
      className="space-y-8"
    >
      {title && (
        <motion.h3
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl font-bold text-center mb-12 md:mb-16 tracking-tight"
        >
          {title}
        </motion.h3>
      )}

      {allSkills.length > 0 && (
        <div className="mask-fade-x relative overflow-hidden rounded-2xl border border-border/60 bg-card/50 py-3">
          <div className="animate-marquee flex w-max items-center gap-2 motion-reduce:animate-none">
            {[...allSkills, ...allSkills].map((skill, index) => (
              <span
                key={`${skill}-${index}`}
                aria-hidden={index >= allSkills.length}
                className="flex items-center gap-2 whitespace-nowrap rounded-full border border-border/60 bg-background/60 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-muted-foreground"
              >
                <span className="size-1 rounded-full bg-primary/70" />
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5 lg:grid-cols-3">
        {Object.entries(skillCategories).map(
          ([category, categoryData], categoryIndex) => {
            const IconComponent =
              iconMap[categoryData.icon as keyof typeof iconMap] || Code;

            return (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: (categoryIndex % 3) * 0.06 }}
                viewport={{ once: true }}
                whileHover={{ y: -4 }}
                className="group relative overflow-hidden rounded-2xl border border-border/60 bg-card p-6 transition-[border-color,box-shadow] duration-300 hover:border-primary/30 hover:shadow-[0_24px_70px_-42px_var(--primary)] md:p-7"
              >
                <div className="pointer-events-none absolute -right-14 -top-14 size-36 rounded-full bg-primary/[0.07] blur-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                {/* Corner bracket accent, revealed on hover */}
                <span className="absolute right-4 top-4 h-3 w-3 border-r border-t border-transparent transition-colors duration-300 group-hover:border-primary/50" />

                {/* Category Header */}
                <div className="mb-5 flex items-center gap-3.5">
                  <div className="rounded-xl border border-border/70 bg-muted/50 p-2.5 text-primary transition-all duration-300 group-hover:border-primary/30 group-hover:bg-primary/10">
                    <IconComponent
                      className={`h-5 w-5 ${categoryData.color}`}
                    />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-semibold text-foreground transition-colors group-hover:text-primary">
                      {category}
                    </h3>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                      {categoryData.skills.length} technologies
                    </p>
                  </div>
                </div>

                {/* Skills Grid */}
                <div className="flex flex-wrap gap-2">
                  {categoryData.skills.map((skill) => (
                    <Badge
                      key={skill}
                      variant="secondary"
                      className="border border-transparent bg-muted/60 px-2.5 py-1 text-xs font-medium transition-colors duration-200 hover:border-primary/30 hover:bg-primary/10 hover:text-primary"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </motion.div>
            );
          }
        )}
      </div>
    </motion.div>
  );
};
