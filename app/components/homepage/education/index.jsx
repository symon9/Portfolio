import { educations } from "@/utils/data/educations";
import Reveal from "@/app/components/helper/reveal";
import { FiMapPin } from "react-icons/fi";

const CREDENTIAL_STYLES = [
  {
    code: "B.Sc.",
    codeGradient:
      "from-indigo-600 to-cyan-600 dark:from-indigo-400 dark:to-cyan-300",
    pill: "bg-indigo-50 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border-indigo-200/80 dark:border-indigo-400/25",
    line: "border-indigo-500/40 dark:border-indigo-400/35",
    isOngoing: true,
  },
  {
    code: "ND",
    codeGradient:
      "from-emerald-600 to-teal-600 dark:from-emerald-400 dark:to-teal-300",
    pill: "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-200/80 dark:border-emerald-400/25",
    line: "border-emerald-500/40 dark:border-emerald-400/35",
    isOngoing: false,
  },
];

export default function Education() {
  return (
    <section
      id="education"
      className="py-16 sm:py-20 md:py-28 relative border-t border-slate-200 dark:border-white/[0.06] overflow-x-clip"
    >
      <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left 4 Cols: Minimalist Editorial Header */}
          <Reveal direction="right" className="lg:col-span-4">
            <p className="text-[11px] sm:text-xs font-mono uppercase tracking-[0.22em] text-indigo-600 dark:text-indigo-400 font-semibold mb-2.5 sm:mb-3">
              FOUNDATIONS
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.1]">
              Academic{" "}
              <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-600 dark:from-indigo-400 dark:via-violet-300 dark:to-cyan-300 bg-clip-text text-transparent">
                Background
              </span>
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base mt-3 leading-relaxed">
              Formal computer science training underpinning systems thinking, algorithms, and software engineering.
            </p>
          </Reveal>

          {/* Right 8 Cols: Clean Typographic Credential Ledger */}
          <div className="lg:col-span-8 border-t border-b border-slate-200 dark:border-white/[0.08] divide-y divide-slate-200 dark:divide-white/[0.08]">
            {educations.map((edu, idx) => {
              const style = CREDENTIAL_STYLES[idx % CREDENTIAL_STYLES.length];

              return (
                <Reveal key={edu.id} delay={idx * 110}>
                <article
                  className="py-7 sm:py-9 first:pt-6 last:pb-6 grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-6 items-start"
                >
                  {/* Monogram Degree Code */}
                  <div className="sm:col-span-3 flex sm:flex-col items-center sm:items-start justify-between gap-2">
                    <span
                      className={`text-2xl sm:text-3xl font-bold font-mono tracking-tight bg-gradient-to-r ${style.codeGradient} bg-clip-text text-transparent`}
                    >
                      {style.code}
                    </span>

                    <span
                      className={`inline-flex items-center gap-1.5 text-[11px] font-mono px-2.5 py-0.5 rounded-full border ${style.pill}`}
                    >
                      {style.isOngoing && (
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse" />
                      )}
                      <span>{edu.duration}</span>
                    </span>
                  </div>

                  {/* Credential Details */}
                  <div className="sm:col-span-9">
                    <h3 className="text-base sm:text-xl font-bold text-slate-900 dark:text-white tracking-tight leading-snug">
                      {edu.degree}
                    </h3>

                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1.5 mb-4">
                      <span className="font-medium">{edu.institution}</span>
                      <span className="text-slate-300 dark:text-white/20">
                        ·
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-xs text-slate-500 dark:text-slate-400">
                        <FiMapPin size={11} />
                        {edu.location}
                      </span>
                    </div>

                    <div
                      className={`space-y-2 pl-3.5 border-l-2 ${style.line}`}
                    >
                      {edu.highlights.map((highlight, i) => (
                        <p
                          key={i}
                          className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed"
                        >
                          {highlight}
                        </p>
                      ))}
                    </div>
                  </div>
                </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
