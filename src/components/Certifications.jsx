import { Award, Calendar, CheckCircle2, FileText, FolderPlus } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { CERTIFICATIONS } from "../data/portfolioData";

export default function Certifications() {
  return (
    <section id="certifications" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Certifications & Learning"
          title="Assessments & Credentials"
          subtitle="Verified technical assessments and structured space for future certifications."
        />

        <div className="grid gap-6 lg:grid-cols-12">
          {CERTIFICATIONS.map((cert) => (
            <article
              key={cert.id}
              className="glass-card rounded-2xl p-6 sm:p-8 lg:col-span-8"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400">
                    <Award className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                      {cert.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-blue-600 dark:text-blue-400">
                      Conducted through {cert.issuer}
                    </p>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                  <Calendar className="h-3.5 w-3.5 text-blue-500" />
                  {cert.date}
                </span>
              </div>

              {cert.profiles && cert.profiles.length > 0 && (
                <div className="mt-6">
                  <h4 className="text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                    Relevant Assessment Profiles
                  </h4>
                  <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                    {cert.profiles.map((profile) => (
                      <li
                        key={profile}
                        className="flex items-center gap-2 rounded-xl border border-slate-200/80 bg-slate-50/80 px-3.5 py-2.5 text-sm font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-200"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                        <span>{profile}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {cert.fileUrl && (
                <div className="mt-6 border-t border-slate-200 pt-4 dark:border-slate-800">
                  <a
                    href={cert.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-xs font-semibold text-blue-700 transition-colors hover:bg-blue-500/20 dark:text-blue-300"
                  >
                    <FileText className="h-4 w-4" />
                    View Certificate
                  </a>
                </div>
              )}
            </article>
          ))}

          {/* Extensible Certificate Slot */}
          <div className="glass-card flex flex-col justify-between rounded-2xl border-dashed p-6 sm:p-8 lg:col-span-4">
            <div>
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400">
                <FolderPlus className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-base font-bold text-slate-900 dark:text-white">
                Additional Certificates
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Ready for new credentials. Add certificate images or PDF files to{" "}
                <code className="rounded bg-slate-200 px-1.5 py-0.5 text-xs dark:bg-slate-800">
                  public/assets/certificates/
                </code>{" "}
                and register them in{" "}
                <code className="rounded bg-slate-200 px-1.5 py-0.5 text-xs dark:bg-slate-800">
                  portfolioData.js
                </code>
                .
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
