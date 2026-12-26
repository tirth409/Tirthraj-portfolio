import { GraduationCap, Building2, CalendarClock } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { EDUCATION } from "../data/portfolioData";

export default function Education() {
  return (
    <section id="education" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Education"
          title="Academic Background"
          subtitle="Undergraduate engineering foundation in Computer Engineering."
        />

        <div className="relative space-y-6 before:absolute before:top-3 before:bottom-3 before:left-[11px] before:w-0.5 before:bg-gradient-to-b before:from-blue-500 before:to-purple-500/40">
          {EDUCATION.map((edu) => (
            <div key={edu.id} className="relative pl-8 sm:pl-10">
              <span
                aria-hidden="true"
                className="absolute top-2 left-0 flex h-6 w-6 items-center justify-center rounded-full border-2 border-purple-500 bg-white dark:bg-[#050816]"
              >
                <span className="h-2 w-2 rounded-full bg-purple-500" />
              </span>

              <div className="glass-card rounded-2xl p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/15 to-purple-500/15 text-blue-600 dark:text-blue-400">
                      <GraduationCap className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                        {edu.degree}
                      </h3>
                      <p className="mt-1 flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-200">
                        <Building2 className="h-4 w-4 shrink-0 text-blue-500" />
                        {edu.institution}
                      </p>
                      <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                        University: {edu.university}
                      </p>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-500/30 bg-purple-500/10 px-3.5 py-1.5 text-xs font-semibold text-purple-700 dark:text-purple-300">
                    <CalendarClock className="h-3.5 w-3.5" />
                    {edu.status}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
