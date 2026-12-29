"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Cpu,
  ExternalLink,
  FolderGit2,
  Github,
  Layers,
  X,
} from "lucide-react";
import { PROJECTS } from "@/data/portfolio";
import type { ProjectItem } from "@/types";

const CATEGORIES = [
  "All",
  "Healthcare AI",
  "AI & Agents",
  "Security & FinTech",
  "Automation & CRM",
] as const;

export default function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filtered =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="relative z-10 py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="section-eyebrow">
              <FolderGit2 className="h-3.5 w-3.5" />
              Project Portfolio
            </span>
            <h2 className="section-title">
              AI, Cloud &amp;{" "}
              <span className="text-gradient-blue">Engineering Showcases</span>
            </h2>
            <p className="section-subtitle">
              Selected prototypes and concept architectures demonstrating how I
              design practical, scalable systems. Every project is labeled
              transparently without invented clients or metrics.
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                activeCategory === category
                  ? "bg-gradient-to-r from-[#2563EB] to-[#06B6D4] text-white shadow-glow-sm"
                  : "border border-blue-400/20 bg-[#10233D]/70 text-[#A9BCD4] hover:border-cyan-400/40 hover:text-white"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.42, delay: idx * 0.05 }}
              className="glass-card-hover flex h-full flex-col rounded-3xl p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full border border-blue-400/25 bg-[#071426]/80 px-3 py-1 text-[11px] font-medium text-blue-200">
                  {project.category}
                </span>
                <span
                  className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                    project.status === "Prototype"
                      ? "bg-cyan-500/15 text-cyan-200 ring-1 ring-cyan-400/35"
                      : project.status === "Completed Project"
                        ? "bg-emerald-500/15 text-emerald-200 ring-1 ring-emerald-400/35"
                        : "bg-indigo-500/15 text-indigo-200 ring-1 ring-indigo-400/35"
                  }`}
                >
                  {project.status}
                </span>
              </div>

              <h3 className="mt-4 font-display text-xl font-bold text-white">
                {project.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#A9BCD4]">
                {project.description}
              </p>

              <ul className="mt-4 flex-1 space-y-1.5 text-xs text-[#A9BCD4]">
                {project.features.slice(0, 3).map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <Cpu className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-400" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {project.techStack.slice(0, 5).map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-blue-400/15 bg-[#071426]/75 px-2.5 py-1 font-mono text-[11px] text-blue-100"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-blue-400/15 pt-4">
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-cyan-400/35 bg-cyan-500/10 px-3.5 py-2 text-xs font-semibold text-cyan-200 transition-colors hover:bg-cyan-500/20"
                >
                  <Layers className="h-3.5 w-3.5" />
                  Architecture
                </button>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-blue-400/25 bg-[#071426]/80 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:border-blue-300"
                >
                  <Github className="h-3.5 w-3.5" />
                  GitHub
                </a>
                <span className="inline-flex items-center gap-1 text-[11px] text-[#7A94B5]">
                  <ExternalLink className="h-3 w-3" />
                  {project.liveDemoLabel}
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#030A14]/85 p-4 backdrop-blur-md"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="glass-card relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close project architecture details"
              onClick={() => setSelectedProject(null)}
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-xl border border-blue-400/25 bg-[#071426]/80 text-[#A9BCD4] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="inline-flex rounded-full bg-cyan-500/15 px-3 py-1 text-xs font-semibold text-cyan-200">
              {selectedProject.status} • {selectedProject.category}
            </span>
            <h3
              id="project-modal-title"
              className="mt-3 pr-10 font-display text-2xl font-bold text-white"
            >
              {selectedProject.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#A9BCD4]">
              {selectedProject.description}
            </p>

            <div className="mt-6">
              <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-cyan-300">
                System Architecture Flow
              </h4>
              <ol className="mt-3 space-y-2.5">
                {selectedProject.architecture.map((line, i) => (
                  <li
                    key={line}
                    className="flex items-start gap-3 rounded-xl border border-blue-400/15 bg-[#071426]/75 px-4 py-3 text-sm text-blue-100"
                  >
                    <span className="font-mono text-xs font-bold text-cyan-400">
                      0{i + 1}
                    </span>
                    <span>{line}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-6">
              <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-cyan-300">
                Main Features
              </h4>
              <ul className="mt-3 space-y-2 text-sm text-[#A9BCD4]">
                {selectedProject.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {selectedProject.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-blue-400/20 bg-[#071426]/80 px-3 py-1 font-mono text-xs text-cyan-200"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={selectedProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <Github className="h-4 w-4" />
                View GitHub Profile
              </a>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="btn-secondary"
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
