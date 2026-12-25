"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const NAME = "Partho Mukherjee";

export default function IntroLoader() {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + Math.floor(Math.random() * 8) + 4;
      });
    }, 90);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress >= 100) {
      const timer = setTimeout(() => setVisible(false), 450);
      return () => clearTimeout(timer);
    }
  }, [progress]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          exit={{ y: "-100%" }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[var(--bg)]"
        >
          {/* Decorative rings */}
          <motion.div
            aria-hidden="true"
            animate={{ rotate: 360 }}
            transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
            className="absolute h-[420px] w-[420px] rounded-full border border-dashed border-[var(--border)]"
          />
          <motion.div
            aria-hidden="true"
            animate={{ rotate: -360 }}
            transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
            className="absolute h-[560px] w-[560px] rounded-full border border-[var(--border)]"
          />
          <span
            aria-hidden="true"
            className="absolute top-[18%] left-[12%] h-3 w-3 rounded-full bg-[var(--accent)]"
          />
          <span
            aria-hidden="true"
            className="absolute right-[14%] bottom-[20%] h-2 w-2 rounded-full bg-[var(--accent)]"
          />

          <div className="relative px-4 text-center">
            {/* Logo mark */}
            <motion.div
              initial={{ scale: 0, rotate: -30 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 200, damping: 16 }}
              className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--accent)] text-2xl font-bold text-[var(--accent-text)] shadow-lg"
            >
              P
            </motion.div>

            {/* Name, letter by letter */}
            <h1 className="mt-6 overflow-hidden text-3xl font-bold tracking-tight text-[var(--text)] sm:text-5xl">
              {NAME.split("").map((letter, index) => (
                <motion.span
                  key={index}
                  initial={{ y: "110%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    delay: 0.15 + index * 0.045,
                    duration: 0.5,
                    ease: "easeOut",
                  }}
                  className="inline-block"
                >
                  {letter === " " ? "\u00A0" : letter}
                </motion.span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.5 }}
              className="mt-3 text-sm font-medium tracking-[0.3em] text-[var(--muted)] uppercase"
            >
              Full Stack Web Developer
            </motion.p>

            {/* Progress bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="mx-auto mt-8 w-64"
            >
              <div className="h-1.5 overflow-hidden rounded-full bg-[var(--border)]">
                <div
                  className="h-full rounded-full bg-[var(--accent)] transition-all duration-150 ease-out"
                  style={{ width: `${Math.min(progress, 100)}%` }}
                />
              </div>
              <p className="mt-3 text-sm font-semibold text-[var(--heading-accent)]">
                {Math.min(progress, 100)}%
              </p>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
