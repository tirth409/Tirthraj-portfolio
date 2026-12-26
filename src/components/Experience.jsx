import { Briefcase } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { INTERNSHIPS } from "../data/portfolioData";

function ExperienceItem({ item }) {
  return (
    <div className="relative pl-8 sm:pl-10">
      {/* Timeline Dot */}
      <span
        aria-hidden="true"
        className="absolute top-2 left-0 flex h-6 w-6 items-center justify-center rounded-full border-2 border-blue-500 bg-white shadow-sm dark:bg-[#050816]"
      >
        <span className="h-2 w-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />
      </span>

      <div className="glass-card rounded-2xl p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-500/40">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              {item.role}
            </h3>
            <p className="mt-0.5 text-sm font-semibold text-blue-600 dark:text-blue-400">
              {item.organization}
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
            <Briefcase className="h-3.5 w-3.5 text-purple-500" />
            Internship
          </span>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {item.description}
        </p>
      </div>
    </div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Experience"
          title="Internship Experience"
          subtitle="Practical industry exposure through web and frontend development internships."
        />

        <div className="relative space-y-6 before:absolute before:top-3 before:bottom-3 before:left-[11px] before:w-0.5 before:bg-gradient-to-b before:from-blue-500 before:to-purple-500/40">
          {INTERNSHIPS.map((item) => (
            <ExperienceItem key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
