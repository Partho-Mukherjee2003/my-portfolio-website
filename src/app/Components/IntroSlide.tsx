"use client";

import { motion, type Variants } from "framer-motion";
import { useTypewriter } from "./useTypewriter";

type Props = { isActive: boolean };

const ROLE = "Full Stack Web Developer";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.18, delayChildren: 0.15 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

export default function IntroSlide({ isActive }: Props) {
  const typedRole = useTypewriter(ROLE, isActive);

  return (
    <div className="mx-auto grid min-h-[calc(100svh-4rem)] max-w-6xl items-center gap-10 px-4 pt-10 pb-20 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
      {/* Text */}
      <motion.div
        variants={container}
        initial="hidden"
        animate={isActive ? "show" : "hidden"}
        className="order-2 text-center lg:order-1 lg:text-left"
      >
        <motion.h1
          variants={fadeUp}
          className="text-4xl font-bold tracking-tight text-[var(--text)] sm:text-5xl lg:text-6xl"
        >
          Hi, I am <span className="block">Partho Mukherjee</span>
        </motion.h1>

        <motion.p
          variants={fadeUp}
          className="mt-4 text-xl font-medium text-[var(--heading-accent)] sm:text-2xl lg:text-3xl"
        >
          <span className="sr-only">{ROLE}</span>
          <span aria-hidden="true">{typedRole}</span>
          <span
            aria-hidden="true"
            className="ml-1 inline-block h-[1em] w-0.5 translate-y-[0.15em] animate-pulse bg-[var(--accent)]"
          />
        </motion.p>

        <motion.div
          variants={fadeUp}
          className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start"
        >
          <a
            href="#contact"
            className="inline-flex cursor-pointer items-center justify-center rounded-full bg-[var(--accent)] px-7 py-3 text-sm font-semibold text-[var(--accent-text)] transition-opacity duration-200 hover:opacity-90"
          >
            Contact Me
          </a>
          <a
            href="/Pictures/Partho_Mukherjee_Resume.pdf"
            download
            className="inline-flex cursor-pointer items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] px-7 py-3 text-sm font-semibold text-[var(--text)] transition-colors duration-200 hover:text-[var(--heading-accent)]"
          >
            Download My Resume
          </a>
        </motion.div>
      </motion.div>

      {/* Profile picture */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={
          isActive ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.85 }
        }
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="order-1 flex justify-center lg:order-2"
      >
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="relative h-48 w-48 rounded-full border-4 border-[var(--accent)] sm:h-60 sm:w-60 lg:h-80 lg:w-80"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/Pictures/profile.jpeg"
            alt="Partho Mukherjee"
            className="h-full w-full rounded-full bg-[var(--surface)] object-cover"
          />
        </motion.div>
      </motion.div>
    </div>
  );
}
