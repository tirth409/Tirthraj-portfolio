import { useState } from "react";
import {
  FileDown,
  Mail,
  MapPin,
  ArrowRight,
  User,
} from "lucide-react";
import { LinkedinIcon, GithubIcon } from "./SocialIcons";
import { PERSONAL_INFO } from "../data/portfolioData";

export default function Hero({ onResumeClick }) {
  const [imgError, setImgError] = useState(false);

  const hasEmail = Boolean(PERSONAL_INFO.email && PERSONAL_INFO.email.trim());
  const mailtoHref = hasEmail ? `mailto:${PERSONAL_INFO.email}` : "#contact";

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-grid-pattern py-16 sm:py-24 lg:py-28"
    >
      {/* Subtle Ambient Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-80 w-80 rounded-full bg-blue-600/15 blur-3xl dark:bg-blue-600/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-1/4 h-80 w-80 rounded-full bg-purple-600/15 blur-3xl dark:bg-purple-600/20"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Content */}
          <div className="animate-fade-in-up lg:col-span-7">
            {/* Availability Badge */}
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {PERSONAL_INFO.availability}
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
              Hi, I&apos;m{" "}
              <span className="bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 bg-clip-text text-transparent">
                {PERSONAL_INFO.name}
              </span>
            </h1>

            <p className="mt-4 text-lg font-semibold text-slate-700 sm:text-xl dark:text-slate-200">
              {PERSONAL_INFO.title}
            </p>

            <div className="mt-3 flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
              <MapPin className="h-4 w-4 text-blue-500" />
              <span>{PERSONAL_INFO.location}</span>
            </div>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {PERSONAL_INFO.introduction}
            </p>

            {/* Primary & Secondary Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onResumeClick}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-blue-600/30 cursor-pointer"
              >
                <FileDown className="h-4 w-4" />
                Download Resume
              </button>

              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-all hover:-translate-y-0.5 hover:border-blue-500/50 hover:bg-slate-50 dark:border-slate-700/80 dark:bg-slate-900/70 dark:text-slate-100 dark:hover:border-blue-500/50 dark:hover:bg-slate-800/80"
              >
                View Projects
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            {/* Social & Contact Quick Links */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={PERSONAL_INFO.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white/80 px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-blue-500/40 hover:text-blue-600 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300 dark:hover:border-blue-500/40 dark:hover:text-blue-400"
              >
                <LinkedinIcon className="h-4 w-4" />
                LinkedIn
              </a>

              <a
                href={PERSONAL_INFO.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white/80 px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-purple-500/40 hover:text-purple-600 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300 dark:hover:border-purple-500/40 dark:hover:text-purple-400"
              >
                <GithubIcon className="h-4 w-4" />
                GitHub
              </a>

              <a
                href={mailtoHref}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white/80 px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-blue-500/40 hover:text-blue-600 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300 dark:hover:border-blue-500/40 dark:hover:text-blue-400"
              >
                <Mail className="h-4 w-4" />
                Email Me
              </a>
            </div>
          </div>

          {/* Right Profile Photo Frame */}
          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <div className="animate-float-slow relative">
              {/* Subtle Glowing Ring */}
              <div
                aria-hidden="true"
                className="absolute -inset-1.5 rounded-full bg-gradient-to-tr from-blue-500 via-indigo-500 to-purple-600 opacity-70 blur-md"
              />
              <div className="relative h-64 w-64 overflow-hidden rounded-full border-2 border-white/80 bg-slate-100 p-1.5 shadow-2xl sm:h-76 sm:w-76 dark:border-slate-800 dark:bg-[#0d1326]">
                <div className="h-full w-full overflow-hidden rounded-full bg-white dark:bg-slate-900">
                  {!imgError ? (
                    <img
                      src={PERSONAL_INFO.profilePhoto}
                      alt={`${PERSONAL_INFO.name} - Full Stack Developer`}
                      onError={() => setImgError(true)}
                      className="h-full w-full object-cover object-top"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-slate-100 text-slate-500 dark:bg-slate-900 dark:text-slate-400">
                      <User className="h-14 w-14 opacity-60" />
                      <span className="px-4 text-center text-xs">
                        Add photo at public/assets/profile.jpg
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
