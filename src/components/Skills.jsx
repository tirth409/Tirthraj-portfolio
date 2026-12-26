import {
  Layout,
  Server,
  Database,
  Code2,
  Wrench,
  Webhook,
  ShieldCheck,
  Layers,
  Workflow,
  HardDrive,
} from "lucide-react";
import SectionHeader from "./SectionHeader";
import { CORE_CAPABILITIES, SKILL_CATEGORIES } from "../data/portfolioData";

const ICON_MAP = {
  Layout,
  Server,
  Database,
  Code2,
  Wrench,
  Webhook,
  ShieldCheck,
  Layers,
  Workflow,
  HardDrive,
};

function SkillCard({ category }) {
  const Icon = ICON_MAP[category.icon] || Code2;

  return (
    <div className="glass-card group rounded-2xl p-6 transition-all duration-200 hover:-translate-y-1 hover:border-blue-500/40">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/15 to-purple-500/15 text-blue-600 transition-transform duration-200 group-hover:scale-105 dark:text-blue-400">
          <Icon className="h-5 w-5" />
        </div>
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
          {category.title}
        </h3>
      </div>

      <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
        {category.description}
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        {category.skills.map((skill) => (
          <span
            key={skill}
            className="rounded-lg border border-slate-200 bg-slate-100/80 px-3 py-1.5 text-xs font-medium text-slate-800 transition-colors group-hover:border-blue-500/30 dark:border-slate-700/80 dark:bg-slate-800/70 dark:text-slate-200"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Technical Skills"
          title="Technologies & Engineering Capabilities"
          subtitle="Core stack and practical development skills used across full-stack web applications."
        />

        {/* Categorized Technical Stack */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category) => (
            <SkillCard key={category.id} category={category} />
          ))}
        </div>

        {/* Core Development Capabilities */}
        <div className="mt-10">
          <h3 className="mb-4 text-sm font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
            Core Development Practices
          </h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {CORE_CAPABILITIES.map((item) => {
              const Icon = ICON_MAP[item.icon] || Workflow;
              return (
                <div
                  key={item.title}
                  className="glass-card rounded-xl p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-purple-500/40"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-purple-500/10 text-purple-600 dark:text-purple-400">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h4 className="mt-3 text-sm font-semibold text-slate-900 dark:text-white">
                    {item.title}
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {item.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
