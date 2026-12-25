"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import type { IconType } from "react-icons";
import {
  FaGraduationCap,
  FaUniversity,
  FaExternalLinkAlt,
  FaMapMarkerAlt,
  FaCalendarAlt,
} from "react-icons/fa";

type BadgeData = {
  label: string;
  variant: "accent" | "soft";
  pulse: boolean;
};

type EducationItem = {
  id: number;
  degree: string;
  affiliation: string;
  institution: string;
  location: string;
  period: string;
  badge: BadgeData;
  icon: IconType;
  link: { label: string; href: string };
  note: string | null;
};

const educationData: EducationItem[] = [
  {
    id: 1,
    degree: "B.Sc. in Computer Science & Engineering (CSE)",
    affiliation: "Professional Honours under National University (NU)",
    institution: "Institute of Science Trade & Technology (ISTT)",
    location: "Mirpur, Dhaka",
    period: "Ongoing",
    badge: { label: "Currently Pursuing", variant: "accent", pulse: true },
    icon: FaGraduationCap,
    link: { label: "Visit ISTT Website", href: "https://istt.edu.bd/" },
    note: null,
  },
  {
    id: 2,
    degree: "Higher Secondary Certificate (HSC) — Science Stream",
    affiliation: "Barishal Board",
    institution: "Govt. Brajamohun (BM) College",
    location: "Barishal",
    period: "Batch of 2022",
    badge: { label: "GPA 5.00 / 5.00", variant: "soft", pulse: false },
    icon: FaUniversity,
    link: { label: "Visit College Website", href: "https://example.com" },
    note: "A renowned and prestigious historical college in Bangladesh.",
  },
];

function Badge({ label, variant, pulse }: BadgeData) {
  const styles =
    variant === "accent"
      ? "border-transparent bg-[var(--accent)] text-[var(--accent-text)]"
      : "border-[var(--border)] bg-[var(--bg)] text-[var(--heading-accent)]";

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold tracking-wide ${styles}`}
    >
      {pulse && (
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-current opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-current" />
        </span>
      )}
      {label}
    </span>
  );
}

function EducationCard({ item }: { item: EducationItem }) {
  const Icon = item.icon;

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      className="group cursor-pointer rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 transition-all duration-300 hover:border-[var(--accent)] hover:shadow-lg sm:p-7"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--accent)] text-2xl text-[var(--accent-text)]">
          <Icon />
        </div>
        <Badge {...item.badge} />
      </div>

      <h3 className="text-lg leading-snug font-bold text-[var(--text)] sm:text-xl">
        {item.degree}
      </h3>

      <p className="mt-1 text-sm font-medium text-[var(--heading-accent)]">
        {item.affiliation}
      </p>

      <p className="mt-3 text-base font-semibold text-[var(--text)]">
        {item.institution}
      </p>

      <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-[var(--muted)]">
        <span className="inline-flex items-center gap-2">
          <FaMapMarkerAlt className="text-[var(--heading-accent)]" />
          {item.location}
        </span>
        <span className="inline-flex items-center gap-2">
          <FaCalendarAlt className="text-[var(--heading-accent)]" />
          {item.period}
        </span>
      </div>

      {item.note && (
        <p className="mt-3 text-sm leading-relaxed text-[var(--muted)] italic">
          {item.note}
        </p>
      )}

      <a
        href={item.link.href}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[var(--border)] px-4 py-2 text-sm font-semibold text-[var(--text)] transition-all duration-300 hover:border-[var(--accent)] hover:text-[var(--heading-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
      >
        {item.link.label}
        <FaExternalLinkAlt className="text-xs" />
      </a>
    </motion.div>
  );
}

export default function Education() {
  const timelineRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 60%"],
  });
  const lineScale = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 25,
    restDelta: 0.001,
  });

  return (
    <section
      id="education"
      className="relative scroll-mt-20 overflow-hidden bg-[var(--bg)] px-4 py-20 transition-colors duration-200 sm:px-6 sm:py-28 lg:px-8"
    >
      <div className="relative mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center sm:mb-20"
        >
          <p className="text-sm font-semibold tracking-[0.3em] text-[var(--muted)] uppercase">
            My Journey
          </p>
          <h2 className="mt-3 text-3xl font-extrabold text-[var(--text)] sm:text-4xl lg:text-5xl">
            Education
          </h2>
          <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-[var(--accent)]" />
        </motion.div>

        <div ref={timelineRef} className="relative">
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-4 w-0.5 -translate-x-1/2 bg-[var(--border)] md:left-1/2"
          />
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScale, transformOrigin: "top" }}
            className="absolute top-0 bottom-0 left-4 w-0.5 -translate-x-1/2 bg-[var(--accent)] md:left-1/2"
          />

          <ul className="space-y-12 md:space-y-20">
            {educationData.map((item, index) => {
              const isLeft = index % 2 === 0;

              return (
                <li
                  key={item.id}
                  className={`relative pl-12 md:flex md:items-center md:pl-0 ${
                    isLeft ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  <motion.span
                    initial={{ scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.8 }}
                    transition={{ type: "spring", stiffness: 300, damping: 18 }}
                    className="absolute top-6 left-4 z-10 flex h-5 w-5 -translate-x-1/2 items-center justify-center rounded-full border-2 border-[var(--accent)] bg-[var(--bg)] md:top-1/2 md:left-1/2 md:-translate-y-1/2"
                  >
                    <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
                  </motion.span>

                  <motion.div
                    initial={{ opacity: 0, x: isLeft ? -60 : 60 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                    className="w-full md:w-[calc(50%-2.5rem)]"
                  >
                    <EducationCard item={item} />
                  </motion.div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
