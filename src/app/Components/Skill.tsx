"use client";

import { motion, MotionConfig, type Variants } from "framer-motion";
import type { IconType } from "react-icons";
import {
  FaBrain,
  FaCss3Alt,
  FaCubes,
  FaGitAlt,
  FaGithub,
  FaHtml5,
  FaLaptopCode,
  FaMicrochip,
  FaNodeJs,
  FaProjectDiagram,
  FaPuzzlePiece,
  FaPython,
  FaReact,
  FaServer,
  FaTools,
} from "react-icons/fa";
import {
  SiBetterauth,
  SiC,
  SiCplusplus,
  SiDaisyui,
  SiExpress,
  SiHeroui,
  SiMongodb,
  SiNextdotjs,
  SiShadcnui,
  SiTailwindcss,
} from "react-icons/si";

type Skill = { name: string; Icon: IconType };

type Category = {
  title: string;
  description: string;
  Icon: IconType;
  skills: Skill[];
};

const CATEGORIES: Category[] = [
  {
    title: "Frontend & UI",
    description: "Building responsive, accessible interfaces.",
    Icon: FaLaptopCode,
    skills: [
      { name: "HTML", Icon: FaHtml5 },
      { name: "CSS", Icon: FaCss3Alt },
      { name: "React", Icon: FaReact },
      { name: "Next.js", Icon: SiNextdotjs },
      { name: "Tailwind CSS", Icon: SiTailwindcss },
      { name: "DaisyUI", Icon: SiDaisyui },
      { name: "HeroUI", Icon: SiHeroui },
      { name: "shadcn/ui", Icon: SiShadcnui },
    ],
  },
  {
    title: "Backend & Auth",
    description: "APIs, databases and secure sign-in.",
    Icon: FaServer,
    skills: [
      { name: "Node.js", Icon: FaNodeJs },
      { name: "Express.js", Icon: SiExpress },
      { name: "MongoDB", Icon: SiMongodb },
      { name: "Better Auth", Icon: SiBetterauth },
    ],
  },
  {
    title: "CS Core & Languages",
    description: "The fundamentals behind the code.",
    Icon: FaMicrochip,
    skills: [
      { name: "C", Icon: SiC },
      { name: "C++", Icon: SiCplusplus },
      { name: "Python", Icon: FaPython },
      { name: "DSA", Icon: FaProjectDiagram },
      { name: "OOP", Icon: FaCubes },
    ],
  },
  {
    title: "Tools & Interests",
    description: "How I work and what I explore.",
    Icon: FaTools,
    skills: [
      { name: "Git", Icon: FaGitAlt },
      { name: "GitHub", Icon: FaGithub },
      { name: "Problem Solving", Icon: FaPuzzlePiece },
      { name: "AI / ML", Icon: FaBrain },
    ],
  },
];

const headingVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
      delay: index * 0.12,
      delayChildren: 0.25 + index * 0.12,
      staggerChildren: 0.05,
    },
  }),
};

const pillVariants: Variants = {
  hidden: { opacity: 0, y: 16, scale: 0.9 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 300, damping: 20 },
  },
};

function SkillPill({ name, Icon }: Skill) {
  return (
    <motion.li
      variants={pillVariants}
      whileHover={{ y: -3 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="group/pill flex cursor-pointer items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm font-medium text-[var(--text)] transition-all duration-300 hover:border-[var(--accent)] hover:shadow-md"
    >
      <Icon
        aria-hidden="true"
        className="text-lg text-[var(--heading-accent)] transition-transform duration-300 group-hover/pill:scale-110"
      />
      {name}
    </motion.li>
  );
}

function CategoryCard({
  category,
  index,
}: {
  category: Category;
  index: number;
}) {
  const { title, description, Icon, skills } = category;

  return (
    <motion.article
      custom={index}
      variants={cardVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      className="group/card cursor-pointer rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 transition-all duration-300 hover:border-[var(--accent)] hover:shadow-lg sm:p-6"
    >
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--accent)] text-xl text-[var(--accent-text)] transition-transform duration-300 group-hover/card:scale-110">
          <Icon aria-hidden="true" />
        </span>
        <h3 className="text-lg font-semibold tracking-tight text-[var(--text)]">
          {title}
        </h3>
      </div>

      <p className="mt-3 text-sm text-[var(--muted)]">{description}</p>

      <ul className="mt-5 flex flex-wrap gap-2.5">
        {skills.map((skill) => (
          <SkillPill key={skill.name} {...skill} />
        ))}
      </ul>
    </motion.article>
  );
}

const Skills = () => {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id="skills"
        aria-labelledby="skills-heading"
        className="relative isolate scroll-mt-20 overflow-hidden bg-[var(--bg)] py-20 transition-colors duration-200 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={headingVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.5 }}
            className="mx-auto max-w-2xl text-center"
          >
            <p className="text-sm font-semibold tracking-[0.3em] text-[var(--muted)] uppercase">
              What I Know
            </p>
            <h2
              id="skills-heading"
              className="mt-3 text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl lg:text-5xl"
            >
              Skills
            </h2>
            <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-[var(--accent)]" />
            <p className="mt-4 text-base text-[var(--muted)] sm:text-lg">
              The technologies and fundamentals I use to build full stack
              projects.
            </p>
          </motion.div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
            {CATEGORIES.map((category, index) => (
              <CategoryCard
                key={category.title}
                category={category}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>
    </MotionConfig>
  );
};

export default Skills;
