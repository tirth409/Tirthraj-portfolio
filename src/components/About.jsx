import { Target, GraduationCap, MapPin, Briefcase } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { EDUCATION, PERSONAL_INFO } from "../data/portfolioData";

export default function About() {
  const edu = EDUCATION[0];

  return (
    <section id="about" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="About Me"
          title="Building Practical, Scalable Web Applications"
          subtitle="Focused on clean engineering, responsive interfaces, and solving real-world problems."
        />

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Main Bio & Career Objective */}
          <div className="glass-card rounded-2xl p-6 sm:p-8 lg:col-span-7">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
              Professional Overview
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
              {PERSONAL_INFO.introduction}
            </p>

            <div className="mt-6 rounded-xl border border-blue-500/20 bg-blue-500/5 p-5 dark:bg-blue-500/10">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-blue-700 dark:text-blue-300">
                <Target className="h-4 w-4" />
                Career Objective
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {PERSONAL_INFO.careerObjective}
              </p>
            </div>
          </div>

          {/* Quick Identity Facts */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            <div className="glass-card rounded-2xl p-5 transition-transform duration-200 hover:-translate-y-0.5">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500 uppercase dark:text-slate-400">
                    Education
                  </p>
                  <p className="mt-1 font-semibold text-slate-900 dark:text-white">
                    {edu.degree}
                  </p>
                  <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-300">
                    {edu.institution}
                  </p>
                  <span className="mt-2 inline-block rounded-full bg-purple-500/10 px-2.5 py-0.5 text-xs font-medium text-purple-700 dark:text-purple-300">
                    {edu.status}
                  </span>
                </div>
              </div>
            </div>

            <div className="glass-card rounded-2xl p-5 transition-transform duration-200 hover:-translate-y-0.5">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400">
                  <Briefcase className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500 uppercase dark:text-slate-400">
                    Primary Focus
                  </p>
                  <p className="mt-1 font-semibold text-slate-900 dark:text-white">
                    {PERSONAL_INFO.title}
                  </p>
                  <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-300">
                    React.js, Node.js, Express.js, MongoDB &amp; REST APIs
                  </p>
                </div>
              </div>
            </div>

            <div className="glass-card rounded-2xl p-5 transition-transform duration-200 hover:-translate-y-0.5">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500 uppercase dark:text-slate-400">
                    Location &amp; Availability
                  </p>
                  <p className="mt-1 font-semibold text-slate-900 dark:text-white">
                    {PERSONAL_INFO.location}
                  </p>
                  <p className="mt-0.5 text-sm text-emerald-600 dark:text-emerald-400">
                    {PERSONAL_INFO.availability}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
