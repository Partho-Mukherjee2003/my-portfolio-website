"use client";

import { motion } from "framer-motion";
import projectsData from "@/data/projects.json";

type Props = { isActive: boolean };

// First 3 projects from the JSON: RenewRoute, WedPlan, Pizza Dot
const featuredProjects = projectsData.projects.slice(0, 3);

// Three fanned-out cards. Front card shows the first project.
const CARDS = [
  { position: "left-0 top-10 z-10", rotate: -8, delay: 0.1, projectIndex: 2 },
  { position: "right-0 top-2 z-20", rotate: 6, delay: 0.25, projectIndex: 1 },
  {
    position: "left-[16%] top-20 z-30",
    rotate: -1,
    delay: 0.4,
    projectIndex: 0,
  },
];

/** A tiny browser window showing a project profile picture. */
function MockCard({ name, image }: { name: string; image: string }) {
  return (
    <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] shadow-lg">
      <div className="flex items-center gap-1.5 border-b border-[var(--border)] px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-[var(--muted)] opacity-40" />
        <span className="h-2 w-2 rounded-full bg-[var(--muted)] opacity-40" />
        <span className="h-2 w-2 rounded-full bg-[var(--muted)] opacity-40" />
      </div>
      <div className="p-3">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image}
          alt={`${name} preview`}
          className="aspect-video w-full rounded-lg bg-[var(--bg)] object-cover"
        />
        <p className="mt-2 truncate text-xs font-semibold text-[var(--text)]">
          {name}
        </p>
      </div>
    </div>
  );
}

export default function ProjectsSlide({ isActive }: Props) {
  return (
    <div className="mx-auto grid min-h-[calc(100svh-4rem)] max-w-6xl items-center gap-10 px-4 pt-10 pb-20 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
      {/* Text */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="order-1 text-center lg:order-2 lg:text-left"
      >
        <h2 className="text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl lg:text-5xl">
          Things I’ve built
        </h2>
        <p className="mx-auto mt-4 max-w-md text-base text-[var(--muted)] sm:text-lg lg:mx-0">
          Full stack projects, from the database to the interface. Take a look
          at the work.
        </p>
        <div className="mt-8">
          <a
            href="/#projects"
            className="inline-flex cursor-pointer items-center justify-center rounded-full bg-[var(--accent)] px-7 py-3 text-sm font-semibold text-[var(--accent-text)] transition-opacity duration-200 hover:opacity-90"
          >
            View Projects
          </a>
        </div>
      </motion.div>

      {/* Floating project cards */}
      <div className="relative order-2 mx-auto h-60 w-full max-w-sm sm:h-72 lg:order-1 lg:h-80 lg:max-w-md">
        {CARDS.map(({ position, rotate, delay, projectIndex }) => {
          const project = featuredProjects[projectIndex];

          return (
            <motion.div
              key={position}
              initial={{ opacity: 0, y: 40, rotate: 0 }}
              animate={
                isActive
                  ? { opacity: 1, y: 0, rotate }
                  : { opacity: 0, y: 40, rotate: 0 }
              }
              transition={{
                duration: 0.7,
                ease: "easeOut",
                delay: isActive ? delay : 0,
              }}
              className={`absolute w-[62%] ${position}`}
            >
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{
                  duration: 4 + delay * 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <MockCard
                  name={project.name}
                  image={project.images?.[0] || "/Pictures/p1.1.png"}
                />
              </motion.div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
