import { ArrowUp } from "lucide-react";
import { LinkedinIcon, GithubIcon } from "./SocialIcons";
import { NAV_LINKS, PERSONAL_INFO } from "../data/portfolioData";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-slate-200/80 bg-white/60 py-10 dark:border-slate-800/80 dark:bg-[#050816]/80">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-base font-bold text-slate-900 dark:text-white">
              {PERSONAL_INFO.name}
            </p>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
              {PERSONAL_INFO.title}
            </p>
          </div>

          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className="text-xs font-medium text-slate-600 transition-colors hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href={PERSONAL_INFO.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-blue-500/40 hover:text-blue-600 dark:border-slate-800 dark:text-slate-400 dark:hover:text-blue-400"
            >
              <LinkedinIcon className="h-4 w-4" />
            </a>
            <a
              href={PERSONAL_INFO.social.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-purple-500/40 hover:text-purple-600 dark:border-slate-800 dark:text-slate-400 dark:hover:text-purple-400"
            >
              <GithubIcon className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-blue-500/40 hover:text-blue-600 dark:border-slate-800 dark:text-slate-400 dark:hover:text-blue-400 cursor-pointer"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-200/70 pt-6 text-center text-xs text-slate-500 dark:border-slate-800/70 dark:text-slate-500">
          &copy; {new Date().getFullYear()} {PERSONAL_INFO.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
