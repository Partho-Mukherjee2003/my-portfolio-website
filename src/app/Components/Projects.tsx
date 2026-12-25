"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FiArrowRight, FiExternalLink, FiGithub } from "react-icons/fi";
import projectsData from "@/data/projects.json";

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative scroll-mt-20 overflow-hidden bg-[var(--bg)] px-4 py-20 transition-colors duration-200 sm:px-6 sm:py-28 lg:px-8"
    >
      <div className="relative mx-auto max-w-7xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center sm:mb-16"
        >
          <p className="text-sm font-semibold tracking-[0.3em] text-[var(--muted)] uppercase">
            My Work
          </p>
          <h2 className="mt-3 text-3xl font-extrabold text-[var(--text)] sm:text-4xl lg:text-5xl">
            Featured{" "}
            <span className="text-[var(--heading-accent)]">Projects</span>
          </h2>
          <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-[var(--accent)]" />
        </motion.div>

        {/* Project cards */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projectsData.projects.map((project, index) => {
            const slug = project.id.toLowerCase();
            const mainImage = project.images?.[0] || "/Pictures/p1.1.png";

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: (index % 3) * 0.15 }}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div>
                  {/* Project image */}
                  <div className="relative aspect-video w-full overflow-hidden bg-[var(--bg)]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={mainImage}
                      alt={`${project.name} preview`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />

                    <span className="absolute top-3 right-3 rounded-full bg-[var(--accent)] px-2.5 py-1 text-[10px] font-semibold text-[var(--accent-text)]">
                      {project.type}
                    </span>
                  </div>

                  {/* Project info */}
                  <div className="p-5 sm:p-6">
                    <h3 className="text-xl font-bold text-[var(--text)]">
                      {project.name}
                    </h3>

                    <p className="mt-1 text-xs font-medium text-[var(--muted)]">
                      {project.tagline}
                    </p>

                    <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-[var(--muted)]">
                      {project.shortDescription}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.keyTechnologies.slice(0, 7).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-[var(--border)] bg-[var(--bg)] px-2 py-0.5 text-[11px] font-medium text-[var(--text)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card footer */}
                <div className="flex items-center justify-between border-t border-[var(--border)] p-4 sm:px-6">
                  <div className="flex items-center gap-3 text-[var(--muted)]">
                    {project.liveLink && (
                      <a
                        href={project.liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="cursor-pointer transition-colors hover:text-[var(--heading-accent)]"
                        title="Live Demo"
                      >
                        <FiExternalLink className="h-4 w-4" />
                      </a>
                    )}
                    {project.clientRepo && (
                      <a
                        href={project.clientRepo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="cursor-pointer transition-colors hover:text-[var(--heading-accent)]"
                        title="GitHub Client Repository"
                      >
                        <FiGithub className="h-4 w-4" />
                      </a>
                    )}
                  </div>

                  <Link
                    href={`/projects/${slug}`}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-[var(--accent-text)] transition-opacity duration-200 hover:opacity-90"
                  >
                    View Details
                    <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
