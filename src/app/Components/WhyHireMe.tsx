"use client";

import { motion, type Variants } from "framer-motion";
import type { IconType } from "react-icons";
import { FiCode, FiDatabase, FiLayout, FiTrendingUp } from "react-icons/fi";

type Service = {
  title: string;
  description: string;
  Icon: IconType;
};

const SERVICES: Service[] = [
  {
    title: "Full-Stack Web Apps",
    description:
      "I build complete web applications with React, Next.js, Node.js, Express and MongoDB — from the first screen to the database behind it.",
    Icon: FiCode,
  },
  {
    title: "Clean, Responsive UI",
    description:
      "Interfaces that look good on phone, tablet and desktop, with simple layouts people can use without thinking twice.",
    Icon: FiLayout,
  },
  {
    title: "APIs, Auth & Payments",
    description:
      "REST APIs, role-based dashboards, secure login and payment integration — the parts that make a product actually work for a business.",
    Icon: FiDatabase,
  },
  {
    title: "Fast Learner, Steady Worker",
    description:
      "I learn new tools quickly, take feedback seriously, and keep making progress every day until the work is done.",
    Icon: FiTrendingUp,
  },
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

export default function WhyHireMe() {
  return (
    <section
      id="why-hire-me"
      className="scroll-mt-20 bg-[var(--bg)] px-4 py-20 transition-colors duration-200 sm:px-6 sm:py-28 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        {/* Heading */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.5 }}
          className="mx-auto max-w-3xl text-center"
        >
          <motion.p
            variants={fadeUp}
            className="text-sm font-semibold tracking-[0.3em] text-[var(--muted)] uppercase"
          >
            What I Bring
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="mt-3 text-3xl font-extrabold text-[var(--text)] sm:text-4xl lg:text-5xl"
          >
            Why People{" "}
            <span className="text-[var(--heading-accent)]">Hire Me</span>
          </motion.h2>
          <motion.div
            variants={fadeUp}
            className="mx-auto mt-4 h-1 w-20 rounded-full bg-[var(--accent)]"
          />
          <motion.p
            variants={fadeUp}
            className="mt-6 leading-relaxed text-[var(--muted)] sm:text-lg"
          >
            I am a full stack web developer who turns ideas into working
            products. In my projects I have built role-based dashboards, booking
            systems, online payments and real-time order tracking — the same
            kind of features real businesses run on. I write clean, simple code,
            I communicate clearly, and I do not stop at &quot;it works on my
            machine&quot;. I test, I fix, and I ship. Give me a problem, and I
            will bring you a product your users can actually use.
          </motion.p>
        </motion.div>

        {/* Service cards */}
        <motion.ul
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {SERVICES.map(({ title, description, Icon }) => (
            <motion.li
              key={title}
              variants={fadeUp}
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="group rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-all duration-300 hover:border-[var(--accent)] hover:shadow-lg"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--accent)] text-xl text-[var(--accent-text)] transition-transform duration-300 group-hover:scale-110">
                <Icon aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-lg font-bold text-[var(--text)]">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                {description}
              </p>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
