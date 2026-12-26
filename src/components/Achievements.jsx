import { Trophy, Award } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { ACHIEVEMENTS } from "../data/portfolioData";

export default function Achievements() {
  return (
    <section id="achievements" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Achievements & Awards"
          title="Competitions & Recognition"
          subtitle="Recognized across startup pitch competitions and technical project expos."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {ACHIEVEMENTS.map((item) => (
            <article
              key={item.id}
              className="glass-card group relative overflow-hidden rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-purple-500/40"
            >
              {/* Subtle top accent bar */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-500 to-purple-600 opacity-80"
              />

              <div className="flex items-start justify-between gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500/15 to-purple-500/15 text-amber-500 transition-transform duration-200 group-hover:scale-105">
                  <Trophy className="h-6 w-6" />
                </div>
                <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-700 dark:text-amber-300">
                  <Award className="h-3.5 w-3.5" />
                  {item.badge}
                </span>
              </div>

              <h3 className="mt-5 text-lg font-bold text-slate-900 dark:text-white">
                {item.competition}
              </h3>

              <p className="mt-2 text-sm font-semibold text-blue-600 dark:text-blue-400">
                {item.achievement}
              </p>

              <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {item.organization}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
