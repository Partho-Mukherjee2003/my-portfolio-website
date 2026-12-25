"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiArrowLeft,
  FiExternalLink,
  FiGithub,
  FiServer,
  FiCheckCircle,
  FiCpu,
  FiLayers,
  FiTrendingUp,
  FiChevronLeft,
  FiChevronRight,
  FiGrid,
  FiShield,
  FiMapPin,
  FiGlobe,
  FiCode,
} from "react-icons/fi";

// Project data types
export interface ProjectAuthor {
  name: string;
  email: string;
  github: string;
  linkedin?: string;
}

export interface TechStackFrontend {
  framework?: string | string[];
  language?: string;
  styling?: string | string[];
  uiComponents?: string;
  authentication?: string | { library?: string; methods?: string[] };
  slider?: string;
  notifications?: string;
  icons?: string | string[];
  imageUpload?: string;
}

export interface TechStackBackend {
  runtime?: string;
  framework?: string | string[];
  database?: string;
  authVerification?: string;
  other?: string[];
}

export interface TechStackDatabase {
  name?: string;
  collections?: string[];
}

export interface TechStackDeployment {
  client?: string;
  server?: string;
}

export interface TechStackDetails {
  frontend?: TechStackFrontend;
  backend?: TechStackBackend;
  database?: TechStackDatabase | string;
  deployment?: TechStackDeployment | string;
  uiLibrary?: string;
  stateManagement?: string;
  dataSource?: string;
  uiExtras?: string[];
  framework?: string | string[];
  styling?: string | string[];
  authentication?: string | { library?: string; methods?: string[] };
}

export interface ProjectPageInfo {
  name: string;
  route: string;
  access?: string;
  description?: string;
}

export interface ApiEndpoint {
  method: string;
  path: string;
  description: string;
  auth: string;
}

export interface ProjectArchitecture {
  pattern?: string;
  authFlow?: string[];
}

export interface StateManagementInfo {
  approach?: string;
  stores?: string[];
  behaviors?: string[];
}

export interface DesignInfo {
  theme?: string;
  colors?: {
    background?: string[];
    accent?: string;
  };
  typography?: string;
  ui?: string;
  breakpoints?: Record<string, string>;
}

export interface ProjectData {
  id: string;
  name: string;
  nameBn?: string;
  subtitle?: string;
  tagline: string;
  taglineEn?: string;
  type: string;
  status: string;
  images?: string[];
  origin?: string;
  language?: string;
  author?: ProjectAuthor;
  liveLink?: string;
  serverLiveLink?: string;
  clientRepo?: string;
  serverRepo?: string;
  repo?: string | null;
  repoNote?: string;
  shortDescription: string;
  features?: string[];
  keyTechnologies?: string[];
  techStack?: TechStackDetails;
  architecture?: ProjectArchitecture;
  pages?: ProjectPageInfo[];
  apiBaseUrl?: string;
  apiEndpoints?: ApiEndpoint[];
  statusCodes?: Record<string, string | undefined>;
  dataModels?: Record<string, string[] | undefined>;
  environmentVariables?: { client?: string[]; server?: string[] } | string[];
  environmentNotes?: string[];
  prerequisites?: string[];
  deploymentNotes?: string[];
  futureImprovements?: string[];
  stateManagement?: StateManagementInfo;
  design?: DesignInfo;
}

export interface ProjectDetailsClientProps {
  project: ProjectData;
  prevProject: { id: string; name: string };
  nextProject: { id: string; name: string };
}

function renderValue(val: string | string[] | undefined): string {
  if (!val) return "N/A";
  return Array.isArray(val) ? val.join(", ") : val;
}

function renderAuthInfo(
  auth: string | { library?: string; methods?: string[] } | undefined,
): string {
  if (!auth) return "N/A";
  if (typeof auth === "string") return auth;
  const lib = auth.library ? `${auth.library} ` : "";
  const methods = auth.methods ? `(${auth.methods.join(", ")})` : "";
  return `${lib}${methods}`.trim();
}

export default function ProjectDetailsClient({
  project,
  prevProject,
  nextProject,
}: ProjectDetailsClientProps) {
  const images =
    project.images && project.images.length > 0
      ? project.images
      : ["/Pictures/p1.1.png"];

  const [selectedImage, setSelectedImage] = useState<string>(images[0]);

  const clientRepoUrl = project.clientRepo || project.repo || null;
  const serverRepoUrl = project.serverRepo || null;

  return (
    <div className="relative min-h-screen overflow-hidden bg-[var(--bg)] px-4 py-12 text-[var(--text)] transition-colors duration-200 sm:px-6 sm:py-20 lg:px-8">
      <div className="relative mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <Link
            href="/#projects"
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm font-medium text-[var(--text)] transition-colors duration-200 hover:text-[var(--heading-accent)]"
          >
            <FiArrowLeft className="h-4 w-4" /> Back to Projects
          </Link>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="text-3xl font-extrabold tracking-tight text-[var(--text)] sm:text-5xl">
                  {project.name}
                  {project.nameBn && (
                    <span className="ml-3 text-2xl font-normal text-[var(--muted)]">
                      ({project.nameBn})
                    </span>
                  )}
                </h1>

                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-xs font-semibold text-[var(--text)]">
                  <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
                  {project.status || "Live / Deployed"}
                </span>
              </div>

              <p className="mt-2 text-lg font-medium text-[var(--muted)]">
                {project.tagline}
              </p>
            </div>

            <span className="rounded-full bg-[var(--accent)] px-3.5 py-1.5 text-xs font-semibold tracking-wider text-[var(--accent-text)] uppercase">
              {project.type}
            </span>
          </div>
        </motion.div>

        {/* Live and repository links */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-10 flex flex-wrap items-center gap-4 border-b border-[var(--border)] pb-8"
        >
          {project.liveLink && (
            <a
              href={project.liveLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-bold text-[var(--accent-text)] transition-opacity duration-200 hover:opacity-90"
            >
              <FiExternalLink className="h-4 w-4" /> Live Demo
            </a>
          )}

          {clientRepoUrl && (
            <a
              href={clientRepoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-5 py-3 text-sm font-semibold text-[var(--text)] transition-colors duration-200 hover:text-[var(--heading-accent)]"
            >
              <FiGithub className="h-4 w-4" /> Client Code
            </a>
          )}

          {serverRepoUrl && (
            <a
              href={serverRepoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-5 py-3 text-sm font-semibold text-[var(--text)] transition-colors duration-200 hover:text-[var(--heading-accent)]"
            >
              <FiServer className="h-4 w-4" /> Server Code
            </a>
          )}

          {project.serverLiveLink && (
            <a
              href={project.serverLiveLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm font-medium text-[var(--muted)] transition-colors duration-200 hover:text-[var(--heading-accent)]"
            >
              <FiGlobe className="h-4 w-4 text-[var(--heading-accent)]" />{" "}
              Server API
            </a>
          )}
        </motion.div>

        {/* Image gallery */}
        <motion.section
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-14"
        >
          <div className="relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-2">
            <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-[var(--bg)]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={selectedImage}
                  src={selectedImage}
                  alt={`${project.name} screenshot`}
                  initial={{ opacity: 0, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="h-full w-full object-cover"
                />
              </AnimatePresence>
            </div>
          </div>

          {images.length > 1 && (
            <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(img)}
                  onMouseEnter={() => setSelectedImage(img)}
                  className={`relative h-16 w-28 cursor-pointer overflow-hidden rounded-lg border-2 transition-all duration-300 ${
                    selectedImage === img
                      ? "border-[var(--accent)] opacity-100"
                      : "border-[var(--border)] opacity-60 hover:opacity-100"
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={img}
                    alt={`Thumbnail ${idx + 1}`}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </motion.section>

        {/* Overview and technologies */}
        <div className="mb-14 grid grid-cols-1 gap-8 lg:grid-cols-3">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 lg:col-span-2"
          >
            <div className="mb-4 flex items-center gap-2.5 text-[var(--heading-accent)]">
              <FiLayers className="h-5 w-5" />
              <h2 className="text-xl font-bold text-[var(--text)]">
                Project Overview
              </h2>
            </div>
            <p className="leading-relaxed text-[var(--muted)] sm:text-base">
              {project.shortDescription}
            </p>

            {project.author && (
              <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-[var(--border)] pt-4 text-xs text-[var(--muted)]">
                <span>
                  Author:{" "}
                  <strong className="text-[var(--text)]">
                    {project.author.name}
                  </strong>
                </span>
                <span>•</span>
                <span>{project.author.email}</span>
              </div>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6"
          >
            <div className="mb-4 flex items-center gap-2.5 text-[var(--heading-accent)]">
              <FiCpu className="h-5 w-5" />
              <h2 className="text-xl font-bold text-[var(--text)]">
                Technologies
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {project.keyTechnologies?.map((tech, idx) => (
                <span
                  key={idx}
                  className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-1 text-xs font-medium text-[var(--text)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Detailed tech stack */}
        {project.techStack && (
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-14 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8"
          >
            <div className="mb-6 flex items-center gap-2.5 text-[var(--heading-accent)]">
              <FiCode className="h-6 w-6" />
              <h2 className="text-2xl font-bold text-[var(--text)]">
                Detailed Tech Architecture
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4">
                <h3 className="mb-3 text-sm font-semibold tracking-wider text-[var(--heading-accent)] uppercase">
                  Frontend
                </h3>
                <ul className="space-y-2 text-xs text-[var(--muted)]">
                  {project.techStack.frontend?.framework && (
                    <li>
                      <strong className="text-[var(--text)]">Framework:</strong>{" "}
                      {renderValue(project.techStack.frontend.framework)}
                    </li>
                  )}
                  {project.techStack.framework &&
                    !project.techStack.frontend && (
                      <li>
                        <strong className="text-[var(--text)]">
                          Framework:
                        </strong>{" "}
                        {renderValue(project.techStack.framework)}
                      </li>
                    )}
                  {project.techStack.frontend?.styling && (
                    <li>
                      <strong className="text-[var(--text)]">Styling:</strong>{" "}
                      {renderValue(project.techStack.frontend.styling)}
                    </li>
                  )}
                  {project.techStack.styling && !project.techStack.frontend && (
                    <li>
                      <strong className="text-[var(--text)]">Styling:</strong>{" "}
                      {renderValue(project.techStack.styling)}
                    </li>
                  )}
                  {project.techStack.frontend?.uiComponents && (
                    <li>
                      <strong className="text-[var(--text)]">
                        UI Components:
                      </strong>{" "}
                      {project.techStack.frontend.uiComponents}
                    </li>
                  )}
                  {project.techStack.frontend?.authentication && (
                    <li>
                      <strong className="text-[var(--text)]">Auth:</strong>{" "}
                      {renderAuthInfo(
                        project.techStack.frontend.authentication,
                      )}
                    </li>
                  )}
                  {project.techStack.authentication &&
                    !project.techStack.frontend && (
                      <li>
                        <strong className="text-[var(--text)]">Auth:</strong>{" "}
                        {renderAuthInfo(project.techStack.authentication)}
                      </li>
                    )}
                  {project.techStack.uiLibrary && (
                    <li>
                      <strong className="text-[var(--text)]">
                        UI Library:
                      </strong>{" "}
                      {project.techStack.uiLibrary}
                    </li>
                  )}
                </ul>
              </div>

              <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4">
                <h3 className="mb-3 text-sm font-semibold tracking-wider text-[var(--heading-accent)] uppercase">
                  Backend
                </h3>
                <ul className="space-y-2 text-xs text-[var(--muted)]">
                  {project.techStack.backend?.runtime && (
                    <li>
                      <strong className="text-[var(--text)]">Runtime:</strong>{" "}
                      {project.techStack.backend.runtime}
                    </li>
                  )}
                  {project.techStack.backend?.framework && (
                    <li>
                      <strong className="text-[var(--text)]">Framework:</strong>{" "}
                      {renderValue(project.techStack.backend.framework)}
                    </li>
                  )}
                  {project.techStack.backend?.authVerification && (
                    <li>
                      <strong className="text-[var(--text)]">
                        Verification:
                      </strong>{" "}
                      {project.techStack.backend.authVerification}
                    </li>
                  )}
                  {project.techStack.dataSource && (
                    <li>
                      <strong className="text-[var(--text)]">
                        Data Source:
                      </strong>{" "}
                      {project.techStack.dataSource}
                    </li>
                  )}
                </ul>
              </div>

              <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4">
                <h3 className="mb-3 text-sm font-semibold tracking-wider text-[var(--heading-accent)] uppercase">
                  Database
                </h3>
                {typeof project.techStack.database === "object" ? (
                  <ul className="space-y-2 text-xs text-[var(--muted)]">
                    {project.techStack.database.name && (
                      <li>
                        <strong className="text-[var(--text)]">Name:</strong>{" "}
                        {project.techStack.database.name}
                      </li>
                    )}
                    {project.techStack.database.collections && (
                      <li>
                        <strong className="text-[var(--text)]">
                          Collections:
                        </strong>{" "}
                        {project.techStack.database.collections.join(", ")}
                      </li>
                    )}
                  </ul>
                ) : (
                  <p className="text-xs text-[var(--muted)]">
                    {project.techStack.database || "N/A"}
                  </p>
                )}
              </div>

              <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4">
                <h3 className="mb-3 text-sm font-semibold tracking-wider text-[var(--heading-accent)] uppercase">
                  Deployment
                </h3>
                {typeof project.techStack.deployment === "object" ? (
                  <ul className="space-y-2 text-xs text-[var(--muted)]">
                    {project.techStack.deployment.client && (
                      <li>
                        <strong className="text-[var(--text)]">Client:</strong>{" "}
                        {project.techStack.deployment.client}
                      </li>
                    )}
                    {project.techStack.deployment.server && (
                      <li>
                        <strong className="text-[var(--text)]">Server:</strong>{" "}
                        {project.techStack.deployment.server}
                      </li>
                    )}
                  </ul>
                ) : (
                  <p className="text-xs text-[var(--muted)]">
                    {project.techStack.deployment || "N/A"}
                  </p>
                )}
              </div>
            </div>
          </motion.section>
        )}

        {/* Key features */}
        {project.features && project.features.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-14"
          >
            <div className="mb-6 flex items-center gap-2.5">
              <FiGrid className="h-6 w-6 text-[var(--heading-accent)]" />
              <h2 className="text-2xl font-bold text-[var(--text)]">
                Key Features
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {project.features.map((feature, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="flex items-start gap-3">
                    <FiCheckCircle className="mt-1 h-5 w-5 shrink-0 text-[var(--heading-accent)]" />
                    <span className="text-sm leading-snug text-[var(--muted)]">
                      {feature}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </motion.section>
        )}

        {/* Architecture and state management */}
        {(project.architecture || project.stateManagement) && (
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-14 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8"
          >
            <div className="mb-4 flex items-center gap-2.5">
              <FiShield className="h-6 w-6 text-[var(--heading-accent)]" />
              <h2 className="text-2xl font-bold text-[var(--text)]">
                Architecture & System Logic
              </h2>
            </div>

            {project.architecture?.pattern && (
              <p className="mb-4 text-sm font-medium text-[var(--heading-accent)]">
                Repository Pattern:{" "}
                <span className="text-[var(--muted)]">
                  {project.architecture.pattern}
                </span>
              </p>
            )}

            {project.architecture?.authFlow && (
              <div className="mb-6 space-y-3">
                <h3 className="text-sm font-semibold tracking-wider text-[var(--text)] uppercase">
                  Authentication & Data Verification Flow:
                </h3>
                <ul className="space-y-2">
                  {project.architecture.authFlow.map((step, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-sm text-[var(--muted)]"
                    >
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--accent)] text-xs font-bold text-[var(--accent-text)]">
                        {idx + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {project.stateManagement && (
              <div className="space-y-3 border-t border-[var(--border)] pt-4">
                <h3 className="text-sm font-semibold tracking-wider text-[var(--heading-accent)] uppercase">
                  State Management ({project.stateManagement.approach}):
                </h3>
                {project.stateManagement.behaviors && (
                  <ul className="space-y-2">
                    {project.stateManagement.behaviors.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-sm text-[var(--muted)]"
                      >
                        <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[var(--accent)]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </motion.section>
        )}

        {/* Application pages */}
        {project.pages && project.pages.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-14"
          >
            <div className="mb-6 flex items-center gap-2.5 text-[var(--heading-accent)]">
              <FiMapPin className="h-6 w-6" />
              <h2 className="text-2xl font-bold text-[var(--text)]">
                Application Routes & Pages
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {project.pages.map((page, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-[var(--text)]">
                      {page.name}
                    </span>
                    {page.access && (
                      <span className="rounded-full border border-[var(--border)] bg-[var(--bg)] px-2 py-0.5 text-[10px] font-semibold text-[var(--muted)] uppercase">
                        {page.access}
                      </span>
                    )}
                  </div>
                  <code className="mt-2 block text-xs text-[var(--heading-accent)]">
                    {page.route}
                  </code>
                  {page.description && (
                    <p className="mt-2 text-xs text-[var(--muted)]">
                      {page.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </motion.section>
        )}

        {/* Future improvements */}
        {project.futureImprovements &&
          project.futureImprovements.length > 0 && (
            <motion.section
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-16 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8"
            >
              <div className="mb-4 flex items-center gap-2.5 text-[var(--heading-accent)]">
                <FiTrendingUp className="h-6 w-6" />
                <h2 className="text-2xl font-bold text-[var(--text)]">
                  Future Roadmap & Enhancements
                </h2>
              </div>
              <ul className="space-y-3">
                {project.futureImprovements.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm text-[var(--muted)]"
                  >
                    <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[var(--accent)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.section>
          )}

        {/* Previous and next project */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-col items-center justify-between gap-6 border-t border-[var(--border)] pt-8 sm:flex-row"
        >
          <Link
            href={`/projects/${prevProject.id.toLowerCase()}`}
            className="group flex cursor-pointer items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-medium text-[var(--text)] transition-colors duration-200 hover:text-[var(--heading-accent)]"
          >
            <FiChevronLeft className="h-5 w-5 text-[var(--heading-accent)] transition-transform group-hover:-translate-x-1" />
            <div className="text-left">
              <span className="block text-[10px] text-[var(--muted)] uppercase">
                Previous Project
              </span>
              <span>{prevProject.name}</span>
            </div>
          </Link>

          <Link
            href="/#projects"
            className="cursor-pointer rounded-full bg-[var(--accent)] px-6 py-2.5 text-sm font-semibold text-[var(--accent-text)] transition-opacity duration-200 hover:opacity-90"
          >
            All Projects
          </Link>

          <Link
            href={`/projects/${nextProject.id.toLowerCase()}`}
            className="group flex cursor-pointer items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-medium text-[var(--text)] transition-colors duration-200 hover:text-[var(--heading-accent)]"
          >
            <div className="text-right">
              <span className="block text-[10px] text-[var(--muted)] uppercase">
                Next Project
              </span>
              <span>{nextProject.name}</span>
            </div>
            <FiChevronRight className="h-5 w-5 text-[var(--heading-accent)] transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
