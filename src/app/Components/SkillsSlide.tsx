"use client";

import { motion, type Variants } from "framer-motion";
import type { IconType } from "react-icons";
import {
  FaCss3Alt,
  FaHtml5,
  FaNodeJs,
  FaPython,
  FaReact,
  FaShieldAlt,
} from "react-icons/fa";
import {
  SiCplusplus,
  SiExpress,
  SiHackerrank,
  SiLeetcode,
  SiMongodb,
  SiNextdotjs,
  SiTailwindcss,
} from "react-icons/si";

type Props = { isActive: boolean };

const SKILLS: { name: string; Icon: IconType }[] = [
  { name: "HTML", Icon: FaHtml5 },
  { name: "CSS", Icon: FaCss3Alt },
  { name: "React", Icon: FaReact },
  { name: "Next.js", Icon: SiNextdotjs },
  { name: "Node.js", Icon: FaNodeJs },
  { name: "MongoDB", Icon: SiMongodb },
  { name: "Express.js", Icon: SiExpress },
  { name: "Better Auth", Icon: FaShieldAlt },
  { name: "Tailwind CSS", Icon: SiTailwindcss },
  { name: "C++", Icon: SiCplusplus },
  { name: "Python", Icon: FaPython },
  { name: "LeetCode", Icon: SiLeetcode },
  { name: "HackerRank", Icon: SiHackerrank },
];

const pop: Variants = {
  hidden: { opacity: 0, scale: 0.4, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 260,
      damping: 16,
      delay: 0.3 + i * 0.06,
    },
  }),
};

export default function SkillsSlide({ isActive }: Props) {
  return (
    <div className="mx-auto flex min-h-[calc(100svh-4rem)] max-w-6xl flex-col items-center justify-center px-4 pt-10 pb-20 text-center sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <h2 className="text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl lg:text-5xl">
          My tech stack
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-base text-[var(--muted)] sm:text-lg">
          The tools I use to design, build and ship full stack apps.
        </p>
      </motion.div>

      <ul className="mt-10 flex max-w-4xl flex-wrap justify-center gap-3 sm:gap-4">
        {SKILLS.map(({ name, Icon }, i) => (
          <motion.li
            key={name}
            custom={i}
            variants={pop}
            initial="hidden"
            animate={isActive ? "show" : "hidden"}
          >
            <motion.div
              animate={
                isActive
                  ? {
                      y: [0, -8, 0],
                      transition: {
                        duration: 3 + (i % 4) * 0.4,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 1.2 + i * 0.15,
                      },
                    }
                  : { y: 0 }
              }
            >
              <div className="group flex h-24 w-[74px] cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-1 text-[var(--muted)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)] hover:shadow-lg sm:h-28 sm:w-24 lg:h-32 lg:w-28">
                <Icon
                  aria-hidden="true"
                  className="text-3xl transition-colors duration-300 group-hover:text-[var(--heading-accent)] sm:text-4xl lg:text-5xl"
                />
                <span className="text-center text-[11px] leading-tight font-medium transition-colors duration-300 group-hover:text-[var(--text)] sm:text-xs">
                  {name}
                </span>
              </div>
            </motion.div>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
