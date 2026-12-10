"use client";

import { motion } from "motion/react";

export default function Loading() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-background">
      <div className="pointer-events-none absolute inset-0">
        <div className="bg-blueprint mask-fade absolute inset-0 opacity-40" />
        <div className="absolute left-1/2 top-1/2 h-72 w-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[100px]" />
      </div>

      <div className="relative flex flex-col items-center gap-4">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="font-display flex size-16 items-center justify-center rounded-2xl border border-primary/30 bg-card text-2xl font-semibold text-primary shadow-[0_20px_70px_-30px_var(--primary)]"
        >
          MM
        </motion.div>

        <div className="flex gap-2">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="size-2 rounded-full bg-primary"
              animate={{
                scale: [1, 1.25, 1],
                opacity: [0.45, 1, 0.45],
              }}
              transition={{
                duration: 1.4,
                repeat: Infinity,
                delay: i * 0.18,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground"
        >
          Loading experience
        </motion.p>
      </div>
    </div>
  );
}
