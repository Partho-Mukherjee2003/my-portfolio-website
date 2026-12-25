"use client";

import type { ReactNode } from "react";
import { motion, MotionConfig, type Variants } from "framer-motion";
import type { IconType } from "react-icons";
import {
  FaBolt,
  FaBrain,
  FaFilm,
  FaFire,
  FaHeadphones,
  FaPlane,
  FaPuzzlePiece,
  FaRoute,
  FaStar,
  FaUsers,
} from "react-icons/fa";

const PROFILE_IMAGE = "/Pictures/profile.jpeg";

const INTRO =
  "I’m a Computer Science & Engineering (CSE) student and an ambitious full stack web developer. I enjoy turning ideas into working products, from the interface people see to the server and database behind it.";

const JOURNEY = [
  "My days are full. I teach private tuition, keep up with my CSE studies, and take care of my responsibilities at home. Coding happens in the hours that remain.",
  "Some days that is two hours, some days it is twenty minutes. I sit down and write code either way. That consistency has taught me more than any single course or project: small, steady progress adds up, and a hard week is never a reason to lose hope.",
];

const VISION =
  "I’m eager to learn AI / ML, and I love the feeling of solving a hard problem. My goal is to use technology to help people and to serve my country.";

type Item = { label: string; Icon: IconType };

const STRENGTHS: Item[] = [
  { label: "Problem Solver", Icon: FaPuzzlePiece },
  { label: "Quick Learner", Icon: FaBolt },
  { label: "Great Leader", Icon: FaUsers },
  { label: "Dedicated & Driven", Icon: FaFire },
];

const HOBBIES: Item[] = [
  { label: "Traveling", Icon: FaPlane },
  { label: "Watching movies", Icon: FaFilm },
  { label: "Audio stories & dramas", Icon: FaHeadphones },
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const underline: Variants = {
  hidden: { scaleX: 0 },
  show: {
    scaleX: 1,
    transition: { duration: 0.8, ease: "easeOut", delay: 0.2 },
  },
};

function Reveal({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function SubHeading({
  Icon,
  children,
}: {
  Icon: IconType;
  children: ReactNode;
}) {
  return (
    <h3 className="flex items-center gap-2.5 text-xl font-semibold tracking-tight text-[var(--text)]">
      <Icon
        aria-hidden="true"
        className="text-base text-[var(--heading-accent)]"
      />
      {children}
    </h3>
  );
}

function TraitCard({
  label,
  Icon,
  layout,
}: Item & { layout: "stacked" | "inline" }) {
  return (
    <motion.li
      variants={fadeUp}
      whileHover={{ scale: 1.05 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="group/chip rounded-2xl border border-[var(--border)] bg-[var(--surface)] transition-all duration-300 hover:border-[var(--accent)] hover:shadow-lg"
    >
      <div
        className={`flex h-full items-center gap-3 p-4 ${
          layout === "stacked" ? "flex-col text-center" : "flex-row"
        }`}
      >
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg)] text-lg text-[var(--heading-accent)] transition-all duration-300 group-hover/chip:border-[var(--accent)]">
          <Icon
            aria-hidden="true"
            className="transition-transform duration-300 group-hover/chip:scale-110"
          />
        </span>
        <span className="text-sm font-medium text-[var(--text)]">{label}</span>
      </div>
    </motion.li>
  );
}

function ProfileCard() {
  return (
    <Reveal className="relative mx-auto w-full max-w-sm lg:sticky lg:top-28">
      <div className="rounded-3xl bg-[var(--accent)] p-1 shadow-lg">
        <div className="aspect-[4/5] overflow-hidden rounded-[22px] bg-[var(--surface)]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={PROFILE_IMAGE}
            alt="Partho Mukherjee"
            className="h-full w-full object-cover"
          />
        </div>
      </div>

      <div className="absolute -bottom-5 left-1/2 -translate-x-1/2">
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          whileHover={{ scale: 1.05 }}
          className="flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-5 py-2.5 text-sm font-medium whitespace-nowrap text-[var(--text)] shadow-lg"
        >
          <FaStar aria-hidden="true" className="text-[var(--heading-accent)]" />
          Passionate Learner & Leader
        </motion.div>
      </div>
    </Reveal>
  );
}

const About = () => {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id="about"
        aria-labelledby="about-heading"
        className="relative isolate scroll-mt-20 overflow-hidden bg-[var(--bg)] py-20 transition-colors duration-200 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-16 lg:grid-cols-[5fr_7fr] lg:gap-14">
            <ProfileCard />

            <div className="space-y-10">
              <motion.div
                variants={stagger}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.5 }}
              >
                <motion.h2
                  variants={fadeUp}
                  id="about-heading"
                  className="text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl lg:text-5xl"
                >
                  About Me
                </motion.h2>
                <motion.div
                  variants={underline}
                  aria-hidden="true"
                  className="mt-4 h-1 w-24 origin-left rounded-full bg-[var(--accent)]"
                />
              </motion.div>

              <Reveal>
                <p className="text-lg leading-relaxed text-[var(--muted)]">
                  {INTRO}
                </p>
              </Reveal>

              <Reveal className="space-y-3">
                <SubHeading Icon={FaRoute}>My programming journey</SubHeading>
                {JOURNEY.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="leading-relaxed text-[var(--muted)]"
                  >
                    {paragraph}
                  </p>
                ))}
              </Reveal>

              <div className="space-y-4">
                <Reveal>
                  <SubHeading Icon={FaBolt}>Core strengths</SubHeading>
                </Reveal>
                <motion.ul
                  variants={stagger}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.2 }}
                  className="grid grid-cols-2 gap-3 sm:grid-cols-4"
                >
                  {STRENGTHS.map((item) => (
                    <TraitCard key={item.label} {...item} layout="stacked" />
                  ))}
                </motion.ul>
              </div>

              <Reveal>
                <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 transition-all duration-300 hover:border-[var(--accent)] hover:shadow-lg sm:p-6">
                  <SubHeading Icon={FaBrain}>Tech vision & impact</SubHeading>
                  <p className="mt-3 leading-relaxed text-[var(--muted)]">
                    {VISION}
                  </p>
                </div>
              </Reveal>

              <div className="space-y-4 border-t border-[var(--border)] pt-8">
                <Reveal>
                  <SubHeading Icon={FaStar}>Beyond coding</SubHeading>
                </Reveal>
                <motion.ul
                  variants={stagger}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.2 }}
                  className="grid grid-cols-1 gap-3 sm:grid-cols-3"
                >
                  {HOBBIES.map((item) => (
                    <TraitCard key={item.label} {...item} layout="inline" />
                  ))}
                </motion.ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
};

export default About;
