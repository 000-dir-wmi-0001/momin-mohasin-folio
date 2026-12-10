"use client";
import React from "react";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type TabItem<T extends string> = {
  title: string;
  value: T;
};

interface InlineTabsProps<T extends string> {
  tabs: TabItem<T>[];
  activeTab: T;
  onChange: (tab: T) => void;
  className?: string;
}

export function InlineTabs<T extends string>({
  tabs,
  activeTab,
  onChange,
  className,
}: InlineTabsProps<T>) {
  return (
    <div className={cn("w-full max-w-xl mx-auto justify-center flex items-center", className)}>
      <div
        className="
          grid grid-cols-1 gap-1
          sm:grid-cols-2
          md:flex md:justify-between md:gap-1
          rounded-xl md:rounded-full border border-border/60 bg-muted/40 p-1 md:w-fit
        "
      >
        {tabs.map((tab) => {
          const isActive = tab.value === activeTab;

          return (
            <Button
              key={tab.value}
              variant="ghost"
              size="sm"
              onClick={() => onChange(tab.value)}
              aria-pressed={isActive}
              className={cn(
                "relative w-full overflow-hidden rounded-full transition-colors duration-200 md:w-auto",
                isActive
                  ? "text-primary-foreground hover:bg-transparent hover:text-primary-foreground"
                  : "text-muted-foreground hover:bg-transparent hover:text-foreground"
              )}
            >
              {isActive && (
                <motion.span
                  layoutId="inline-tab-indicator"
                  className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-primary to-primary/85 shadow-[0_8px_24px_-10px_var(--primary)]"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                />
              )}
              <span className="relative z-10">{tab.title}</span>
            </Button>
          );
        })}
      </div>
    </div>
  );
}
