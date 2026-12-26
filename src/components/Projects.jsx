import { useState } from "react";
import { ExternalLink, Eye } from "lucide-react";
import { LinkedinIcon, GithubIcon } from "./SocialIcons";
import SectionHeader from "./SectionHeader";
import ProjectModal from "./ProjectModal";
import { PROJECTS } from "../data/portfolioData";

function ProjectCard({ project, onViewDetails }) {
  return (
    <article
      className={`glass-card group flex flex-col overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/40 ${
        project.id === "citizen-ai" ? "md:col-span-2 lg:col-span-2" : ""
      }`}
    >
      {/* Thumbnail */}
      <div className="relative overflow-hidden border-b border-slate-200/80 dark:border-slate-800">
        <img
          src={project.thumbnail}
          alt={`${project.shortName} project preview`}
          loading="lazy"
          className="h-52 w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {project.badge && (
          <span className="absolute top-3 left-3 rounded-full border border-blue-400/30 bg-slate-950/80 px-3 py-1 text-xs font-semibold text-blue-300 backdrop-blur-md">
            {project.badge}
          </span>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-bold text-slate-900 sm:text-xl dark:text-white">
          {project.name}
        </h3>

        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {project.description}
        </p>

        {/* Tech Tags */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-slate-200 bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-slate-700/80 dark:bg-slate-800/80 dark:text-slate-300"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-slate-200/80 pt-4 dark:border-slate-800">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition-opacity hover:opacity-95"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Live Demo
            </a>
          )}

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <GithubIcon className="h-3.5 w-3.5" />
              GitHub
            </a>
          )}

          {project.linkedinUrl && (
            <a
              href={project.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-blue-500/30 bg-blue-500/10 px-3.5 py-2 text-xs font-semibold text-blue-700 transition-colors hover:bg-blue-500/20 dark:text-blue-300"
            >
              <LinkedinIcon className="h-3.5 w-3.5" />
              LinkedIn
            </a>
          )}

          <button
            type="button"
            onClick={() => onViewDetails(project)}
            className="ml-auto inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-100/80 px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-blue-500/40 hover:text-blue-600 dark:border-slate-700/80 dark:bg-slate-800/60 dark:text-slate-200 dark:hover:text-blue-400 cursor-pointer"
          >
            <Eye className="h-3.5 w-3.5" />
            View Details
          </button>
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Featured Projects"
          title="Real-World Applications & Engineering Work"
          subtitle="A selection of full-stack, team, and frontend web projects built with modern technologies."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onViewDetails={setSelectedProject}
            />
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
