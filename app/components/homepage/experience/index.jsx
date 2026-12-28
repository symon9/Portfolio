"use client";

import { useState, useEffect, useMemo } from "react";
import { experiences } from "@/utils/data/experience";
import Reveal from "@/app/components/helper/reveal";
import { FiMapPin, FiChevronDown, FiPlay, FiPause } from "react-icons/fi";

const TIMELINE_YEARS = ["2022", "2023", "2024", "2025", "Present"];

const ROLE_META = {
  1: {
    shortName: "DMK Telecoms",
    start: 25,
    end: 100,
    bar: "bg-indigo-500 dark:bg-indigo-400",
    text: "text-indigo-600 dark:text-indigo-400",
  },
  2: {
    shortName: "MOMI Bump",
    start: 50,
    end: 100,
    bar: "bg-emerald-500 dark:bg-emerald-400",
    text: "text-emerald-600 dark:text-emerald-400",
  },
  3: {
    shortName: "Gwani Software",
    start: 40,
    end: 54,
    bar: "bg-amber-500 dark:bg-amber-400",
    text: "text-amber-600 dark:text-amber-400",
  },
  4: {
    shortName: "AKTH Hospital",
    start: 8,
    end: 28,
    bar: "bg-violet-500 dark:bg-violet-400",
    text: "text-violet-600 dark:text-violet-400",
  },
};

function getYearLabel(progress) {
  if (progress >= 94) return "Present";
  if (progress >= 75) return "2025";
  if (progress >= 50) return "2024";
  if (progress >= 25) return "2023";
  return "2022";
}

export default function Experience() {
  const [activeId, setActiveId] = useState(1);
  const [playhead, setPlayhead] = useState(82);
  const [isPlaying, setIsPlaying] = useState(false);

  const activeAtPlayhead = useMemo(() => {
    return experiences
      .filter((exp) => {
        const meta = ROLE_META[exp.id];
        return meta && playhead >= meta.start && playhead <= meta.end;
      })
      .map((exp) => exp.id);
  }, [playhead]);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setPlayhead((prev) => {
        const next = prev + 1.2;
        if (next >= 100) {
          setIsPlaying(false);
          return 100;
        }
        return next;
      });
    }, 65);

    return () => clearInterval(interval);
  }, [isPlaying]);

  useEffect(() => {
    if (!isPlaying || activeAtPlayhead.length === 0) return;
    const sorted = [...activeAtPlayhead].sort(
      (a, b) => (ROLE_META[b]?.start ?? 0) - (ROLE_META[a]?.start ?? 0)
    );
    if (sorted[0] && sorted[0] !== activeId) {
      setActiveId(sorted[0]);
    }
  }, [isPlaying, activeAtPlayhead, activeId]);

  const handleTogglePlay = () => {
    if (isPlaying) {
      setIsPlaying(false);
    } else {
      if (playhead >= 98) setPlayhead(4);
      setIsPlaying(true);
    }
  };

  const handleSelectRole = (id) => {
    setIsPlaying(false);
    setActiveId(id);
    const meta = ROLE_META[id];
    if (meta) {
      setPlayhead(Math.round(meta.start + (meta.end - meta.start) * 0.45));
    }
  };

  const handleScrub = (value) => {
    setIsPlaying(false);
    setPlayhead(value);
    const matching = experiences
      .filter((exp) => {
        const meta = ROLE_META[exp.id];
        return meta && value >= meta.start && value <= meta.end;
      })
      .sort((a, b) => ROLE_META[b.id].start - ROLE_META[a.id].start);
    if (matching[0]) {
      setActiveId(matching[0].id);
    }
  };

  const currentYear = getYearLabel(playhead);

  return (
    <section
      id="experience"
      className="py-16 sm:py-20 md:py-28 relative border-t border-slate-200 dark:border-white/[0.06] overflow-x-clip"
    >
      <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12">
        {/* Minimal Editorial Header */}
        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div className="max-w-xl">
            <p className="text-[11px] sm:text-xs font-mono uppercase tracking-[0.22em] text-indigo-600 dark:text-indigo-400 font-semibold mb-2.5">
              CAREER &amp; TRACK RECORD
            </p>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.1]">
              Professional Experience
            </h2>
          </div>

          <button
            type="button"
            onClick={handleTogglePlay}
            className="self-start sm:self-end inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-slate-200 dark:border-white/10 bg-white dark:bg-[#111422] hover:border-slate-400 dark:hover:border-white/25 text-xs font-mono text-slate-700 dark:text-slate-300 transition-colors"
          >
            {isPlaying ? <FiPause size={12} /> : <FiPlay size={12} />}
            <span>{isPlaying ? "Pause" : "Play timeline"}</span>
          </button>
        </Reveal>

        {/* Minimalist Interactive Timeline Scrubber */}
        <Reveal delay={70} className="mb-10">
          {/* Year Ruler + Thin Scrubber */}
          <div className="grid grid-cols-12 items-center gap-3 pb-3 mb-2 border-b border-slate-200/80 dark:border-white/[0.07]">
            <div className="col-span-4 sm:col-span-3 text-[11px] font-mono text-slate-400 dark:text-slate-500">
              {currentYear}
            </div>

            <div className="col-span-8 sm:col-span-9">
              <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 dark:text-slate-500 mb-2">
                {TIMELINE_YEARS.map((year) => (
                  <span
                    key={year}
                    className={
                      currentYear === year
                        ? "text-slate-900 dark:text-white font-semibold"
                        : ""
                    }
                  >
                    {year}
                  </span>
                ))}
              </div>

              <div className="relative flex items-center h-4">
                <div className="w-full h-[2px] bg-slate-200 dark:bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-slate-900 dark:bg-white rounded-full"
                    style={{ width: `${playhead}%` }}
                  />
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  step={1}
                  value={Math.round(playhead)}
                  onChange={(e) => handleScrub(Number(e.target.value))}
                  aria-label="Scrub career timeline"
                  className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
                />
                <div
                  aria-hidden="true"
                  style={{ left: `${playhead}%` }}
                  className="pointer-events-none absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-slate-900 dark:bg-white ring-4 ring-[#f8fafc] dark:ring-[#090a0f] z-10"
                />
              </div>
            </div>
          </div>

          {/* Slim Minimalist Tenure Bars */}
          <div className="space-y-1.5">
            {experiences.map((exp) => {
              const meta = ROLE_META[exp.id] || ROLE_META[1];
              const isSelected = activeId === exp.id;
              const isHit = activeAtPlayhead.includes(exp.id);

              return (
                <button
                  key={exp.id}
                  type="button"
                  onClick={() => handleSelectRole(exp.id)}
                  className="group w-full grid grid-cols-12 items-center gap-3 py-1.5 text-left"
                >
                  <div className="col-span-4 sm:col-span-3 min-w-0">
                    <span
                      className={`block text-xs truncate transition-colors ${
                        isSelected || isHit
                          ? "font-semibold text-slate-900 dark:text-white"
                          : "font-medium text-slate-500 dark:text-slate-400 group-hover:text-slate-800 dark:group-hover:text-slate-200"
                      }`}
                    >
                      <span className="sm:hidden">{meta.shortName}</span>
                      <span className="hidden sm:inline">{exp.company}</span>
                    </span>
                  </div>

                  <div className="col-span-8 sm:col-span-9 relative h-3 flex items-center">
                    {/* Hairline playhead */}
                    <span
                      aria-hidden="true"
                      style={{ left: `${playhead}%` }}
                      className="pointer-events-none absolute top-0 bottom-0 w-[1px] bg-slate-400/50 dark:bg-white/30 z-20"
                    />
                    {/* Track line */}
                    <span className="w-full h-[1px] bg-slate-200/80 dark:bg-white/[0.06]" />
                    {/* Slim Tenure Pill */}
                    <span
                      style={{
                        left: `${meta.start}%`,
                        width: `${meta.end - meta.start}%`,
                      }}
                      className={`absolute h-[6px] rounded-full ${meta.bar} transition-opacity duration-300 ${
                        isSelected || isHit
                          ? "opacity-100"
                          : "opacity-30 group-hover:opacity-65"
                      }`}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Minimalist Editorial Accordion */}
        <Reveal
          delay={120}
          className="border-t border-b border-slate-200 dark:border-white/[0.08] divide-y divide-slate-200 dark:divide-white/[0.08]"
        >
          {experiences.map((exp, idx) => {
            const meta = ROLE_META[exp.id] || ROLE_META[1];
            const isOpen = activeId === exp.id;
            const num = String(idx + 1).padStart(2, "0");

            return (
              <div key={exp.id} className="transition-colors">
                <button
                  type="button"
                  onClick={() => {
                    if (isOpen) {
                      setActiveId(null);
                    } else {
                      handleSelectRole(exp.id);
                    }
                  }}
                  aria-expanded={isOpen}
                  className="w-full text-left py-5 px-1 sm:px-2 grid grid-cols-12 gap-3 items-center hover:opacity-90 transition-opacity"
                >
                  <div className="col-span-10 sm:col-span-6 flex items-baseline gap-3.5 min-w-0">
                    <span className="text-[11px] font-mono text-slate-400 dark:text-slate-500 flex-shrink-0">
                      {num}
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white tracking-tight truncate">
                        {exp.title}
                      </h3>
                      <p className={`text-xs font-medium mt-0.5 ${meta.text}`}>
                        {exp.company}
                      </p>
                    </div>
                  </div>

                  <div className="hidden sm:block sm:col-span-4 text-xs font-mono text-slate-500 dark:text-slate-400">
                    <span>{exp.duration}</span>
                    <span className="mx-2 text-slate-300 dark:text-white/15">
                      ·
                    </span>
                    <span>{exp.location}</span>
                  </div>

                  <div className="col-span-2 flex justify-end">
                    <FiChevronDown
                      size={16}
                      className={`text-slate-400 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-slate-900 dark:text-white" : ""
                      }`}
                    />
                  </div>
                </button>

                {isOpen && (
                  <div className="animate-accordion pb-6 pl-7 sm:pl-9 pr-2 space-y-4">
                    <div className="flex flex-wrap items-center gap-2 sm:hidden text-[11px] font-mono text-slate-500 dark:text-slate-400">
                      <span>{exp.duration}</span>
                      <span>·</span>
                      <span className="inline-flex items-center gap-1">
                        <FiMapPin size={10} />
                        {exp.location}
                      </span>
                    </div>

                    <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
                      {exp.descriptions.map((item, itemIdx) => (
                        <li key={itemIdx} className="flex items-start gap-2.5">
                          <span
                            className={`w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0 opacity-80 ${meta.bar}`}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    {exp.skills && exp.skills.length > 0 && (
                      <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400 pt-1">
                        {exp.skills.join(" · ")}
                      </p>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
