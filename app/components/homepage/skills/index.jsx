"use client";

import { useState, useMemo } from "react";
import { skillCategories } from "@/utils/data/skills";
import Reveal from "@/app/components/helper/reveal";
import {
  FiCode,
  FiServer,
  FiCpu,
  FiDatabase,
  FiSmartphone,
  FiCloud,
  FiGitBranch,
  FiSearch,
  FiX,
  FiChevronDown,
} from "react-icons/fi";

const CATEGORY_META = {
  "Frontend Engineering": {
    short: "Frontend",
    icon: FiCode,
    accentText: "text-indigo-600 dark:text-indigo-400",
    accentDot: "bg-indigo-500",
    iconBg:
      "bg-indigo-50 dark:bg-indigo-500/10 border-indigo-200/80 dark:border-indigo-400/25",
    coreBorder: "border-l-indigo-500 dark:border-l-indigo-400",
    hoverTile:
      "hover:border-indigo-400/70 dark:hover:border-indigo-400/45 hover:bg-indigo-50/40 dark:hover:bg-indigo-500/[0.06]",
    countPill:
      "bg-indigo-50 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border-indigo-200/80 dark:border-indigo-400/25",
  },
  "Backend & Systems": {
    short: "Backend",
    icon: FiServer,
    accentText: "text-cyan-600 dark:text-cyan-400",
    accentDot: "bg-cyan-500",
    iconBg:
      "bg-cyan-50 dark:bg-cyan-500/10 border-cyan-200/80 dark:border-cyan-400/25",
    coreBorder: "border-l-cyan-500 dark:border-l-cyan-400",
    hoverTile:
      "hover:border-cyan-400/70 dark:hover:border-cyan-400/45 hover:bg-cyan-50/40 dark:hover:bg-cyan-500/[0.06]",
    countPill:
      "bg-cyan-50 dark:bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border-cyan-200/80 dark:border-cyan-400/25",
  },
  "AI & Developer Tooling": {
    short: "AI & Tooling",
    icon: FiCpu,
    accentText: "text-amber-600 dark:text-amber-400",
    accentDot: "bg-amber-500",
    iconBg:
      "bg-amber-50 dark:bg-amber-500/10 border-amber-200/80 dark:border-amber-400/25",
    coreBorder: "border-l-amber-500 dark:border-l-amber-400",
    hoverTile:
      "hover:border-amber-400/70 dark:hover:border-amber-400/45 hover:bg-amber-50/40 dark:hover:bg-amber-500/[0.06]",
    countPill:
      "bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-200/80 dark:border-amber-400/25",
  },
  "Databases & Storage": {
    short: "Databases",
    icon: FiDatabase,
    accentText: "text-emerald-600 dark:text-emerald-400",
    accentDot: "bg-emerald-500",
    iconBg:
      "bg-emerald-50 dark:bg-emerald-500/10 border-emerald-200/80 dark:border-emerald-400/25",
    coreBorder: "border-l-emerald-500 dark:border-l-emerald-400",
    hoverTile:
      "hover:border-emerald-400/70 dark:hover:border-emerald-400/45 hover:bg-emerald-50/40 dark:hover:bg-emerald-500/[0.06]",
    countPill:
      "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-200/80 dark:border-emerald-400/25",
  },
  "Mobile Development": {
    short: "Mobile",
    icon: FiSmartphone,
    accentText: "text-violet-600 dark:text-violet-400",
    accentDot: "bg-violet-500",
    iconBg:
      "bg-violet-50 dark:bg-violet-500/10 border-violet-200/80 dark:border-violet-400/25",
    coreBorder: "border-l-violet-500 dark:border-l-violet-400",
    hoverTile:
      "hover:border-violet-400/70 dark:hover:border-violet-400/45 hover:bg-violet-50/40 dark:hover:bg-violet-500/[0.06]",
    countPill:
      "bg-violet-50 dark:bg-violet-500/10 text-violet-700 dark:text-violet-300 border-violet-200/80 dark:border-violet-400/25",
  },
  "Infrastructure & DevOps": {
    short: "Infra & DevOps",
    icon: FiCloud,
    accentText: "text-sky-600 dark:text-sky-400",
    accentDot: "bg-sky-500",
    iconBg:
      "bg-sky-50 dark:bg-sky-500/10 border-sky-200/80 dark:border-sky-400/25",
    coreBorder: "border-l-sky-500 dark:border-l-sky-400",
    hoverTile:
      "hover:border-sky-400/70 dark:hover:border-sky-400/45 hover:bg-sky-50/40 dark:hover:bg-sky-500/[0.06]",
    countPill:
      "bg-sky-50 dark:bg-sky-500/10 text-sky-700 dark:text-sky-300 border-sky-200/80 dark:border-sky-400/25",
  },
  "Workflow & Engineering Practices": {
    short: "Practices",
    icon: FiGitBranch,
    accentText: "text-rose-600 dark:text-rose-400",
    accentDot: "bg-rose-500",
    iconBg:
      "bg-rose-50 dark:bg-rose-500/10 border-rose-200/80 dark:border-rose-400/25",
    coreBorder: "border-l-rose-500 dark:border-l-rose-400",
    hoverTile:
      "hover:border-rose-400/70 dark:hover:border-rose-400/45 hover:bg-rose-50/40 dark:hover:bg-rose-500/[0.06]",
    countPill:
      "bg-rose-50 dark:bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-200/80 dark:border-rose-400/25",
  },
};

const CORE_LEVELS = new Set([
  "Production Core",
  "Specialized",
  "Enterprise Architecture",
]);

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [query, setQuery] = useState("");
  const [openMobileDomains, setOpenMobileDomains] = useState({
    "Frontend Engineering": true,
    "Backend & Systems": true,
  });

  const totalSkills = useMemo(
    () => skillCategories.reduce((sum, cat) => sum + cat.skills.length, 0),
    []
  );

  const normalizedQuery = query.trim().toLowerCase();
  const forceExpandMobile =
    Boolean(normalizedQuery) || selectedCategory !== "all";

  const visibleCategories = useMemo(() => {
    const base =
      selectedCategory === "all"
        ? skillCategories
        : skillCategories.filter((cat) => cat.title === selectedCategory);

    if (!normalizedQuery) return base;

    return base
      .map((cat) => ({
        ...cat,
        skills: cat.skills.filter(
          (skill) =>
            skill.name.toLowerCase().includes(normalizedQuery) ||
            skill.level.toLowerCase().includes(normalizedQuery) ||
            cat.title.toLowerCase().includes(normalizedQuery)
        ),
      }))
      .filter((cat) => cat.skills.length > 0);
  }, [selectedCategory, normalizedQuery]);

  const allMobileOpen = visibleCategories.every(
    (cat) => openMobileDomains[cat.title]
  );

  const toggleMobileDomain = (title) => {
    setOpenMobileDomains((prev) => ({
      ...prev,
      [title]: !prev[title],
    }));
  };

  const toggleAllMobile = () => {
    if (allMobileOpen) {
      setOpenMobileDomains({});
    } else {
      const next = {};
      visibleCategories.forEach((cat) => {
        next[cat.title] = true;
      });
      setOpenMobileDomains(next);
    }
  };

  return (
    <section
      id="skills"
      className="py-16 sm:py-20 md:py-28 relative border-t border-slate-200 dark:border-white/[0.06] overflow-x-clip"
    >
      {/* Subtle Ambient Color Glow */}
      <div
        aria-hidden="true"
        className="animate-ambient pointer-events-none absolute top-16 right-0 w-[340px] sm:w-[520px] h-[280px] rounded-full bg-gradient-to-bl from-indigo-500/10 via-cyan-500/8 to-transparent dark:from-indigo-500/14 dark:via-cyan-500/8 blur-[110px] -z-10"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Header + Live Search */}
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6 mb-6 sm:mb-8">
          <div className="max-w-2xl">
            <p className="text-[11px] sm:text-xs font-mono uppercase tracking-[0.22em] text-indigo-600 dark:text-indigo-400 font-semibold mb-2.5 sm:mb-3">
              TECHNICAL CAPABILITIES
            </p>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.1]">
              Skills &amp;{" "}
              <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-600 dark:from-indigo-400 dark:via-violet-300 dark:to-cyan-300 bg-clip-text text-transparent">
                Technology Stack
              </span>
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base mt-2.5 sm:mt-3 leading-relaxed">
              {totalSkills} technologies across {skillCategories.length} engineering domains—structured around what I ship in production.
            </p>
          </div>

          {/* Instant Stack Search */}
          <div className="w-full lg:w-72">
            <label htmlFor="skills-search" className="sr-only">
              Search technologies
            </label>
            <div className="relative">
              <FiSearch
                size={15}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-indigo-500/70 dark:text-indigo-400/70 pointer-events-none"
              />
              <input
                id="skills-search"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search stack (e.g. Flutter, Docker)..."
                className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-white dark:bg-[#111422] border border-slate-200 dark:border-white/10 focus:border-indigo-500 dark:focus:border-indigo-400 text-base sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none transition-colors shadow-sm dark:shadow-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-md text-slate-400 hover:text-slate-700 dark:hover:text-white transition-colors"
                  aria-label="Clear search"
                >
                  <FiX size={15} />
                </button>
              )}
            </div>
          </div>
        </Reveal>

        {/* Horizontal Snap-Scroll Domain Pill Bar with Color Dots */}
        <div className="relative -mx-4 px-4 sm:mx-0 sm:px-0 overflow-x-auto no-scrollbar pb-2 mb-6 sm:mb-8 snap-x snap-mandatory">
          <div className="inline-flex items-center gap-2 whitespace-nowrap">
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className={`snap-start inline-flex items-center gap-1.5 px-3.5 py-2 sm:py-1.5 rounded-full text-xs font-medium border transition-all ${
                selectedCategory === "all"
                  ? "bg-indigo-600 text-white border-indigo-600 font-semibold shadow-sm shadow-indigo-600/25"
                  : "bg-white dark:bg-[#111422] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-white/10 hover:border-indigo-400/60 dark:hover:border-indigo-400/40 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              <span>All Domains</span>
              <span
                className={`font-mono text-[10px] ${
                  selectedCategory === "all"
                    ? "text-indigo-100"
                    : "text-slate-400 dark:text-slate-500"
                }`}
              >
                {totalSkills}
              </span>
            </button>

            {skillCategories.map((cat) => {
              const meta = CATEGORY_META[cat.title];
              const isActive = selectedCategory === cat.title;
              return (
                <button
                  key={cat.title}
                  type="button"
                  onClick={() => setSelectedCategory(cat.title)}
                  className={`snap-start inline-flex items-center gap-2 px-3.5 py-2 sm:py-1.5 rounded-full text-xs font-medium border transition-all ${
                    isActive
                      ? "bg-indigo-600 text-white border-indigo-600 font-semibold shadow-sm shadow-indigo-600/25"
                      : "bg-white dark:bg-[#111422] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/25 hover:text-slate-900 dark:hover:text-white"
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                      isActive ? "bg-white" : meta?.accentDot || "bg-indigo-500"
                    }`}
                  />
                  <span>{meta?.short || cat.title}</span>
                  <span
                    className={`font-mono text-[10px] ${
                      isActive
                        ? "text-indigo-100"
                        : "text-slate-400 dark:text-slate-500"
                    }`}
                  >
                    {cat.skills.length}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Legend + Mobile Expand/Collapse Control */}
        <div className="flex items-center justify-between gap-4 pb-3.5 text-[11px] font-mono text-slate-500 dark:text-slate-400">
          <span className="inline-flex items-center gap-2">
            <span className="w-2.5 h-1 rounded-full bg-gradient-to-r from-indigo-500 via-cyan-500 to-emerald-500" />
            <span>Color-accented = Core / Specialized</span>
          </span>

          {!forceExpandMobile && visibleCategories.length > 1 && (
            <button
              type="button"
              onClick={toggleAllMobile}
              className="lg:hidden text-indigo-600 dark:text-indigo-400 font-semibold hover:underline"
            >
              {allMobileOpen ? "Collapse all" : "Expand all"}
            </button>
          )}

          <span className="hidden lg:inline uppercase tracking-wider">
            Domain / Capability Matrix
          </span>
        </div>

        {/* Architectural Ledger Rows */}
        {visibleCategories.length > 0 ? (
          <div className="border-t border-b border-slate-200 dark:border-white/[0.08] divide-y divide-slate-200 dark:divide-white/[0.08]">
            {visibleCategories.map((category, idx) => {
              const meta = CATEGORY_META[category.title] || {
                icon: FiCode,
                accentText: "text-indigo-600 dark:text-indigo-400",
                accentDot: "bg-indigo-500",
                iconBg:
                  "bg-indigo-50 dark:bg-indigo-500/10 border-indigo-200/80 dark:border-indigo-400/25",
                coreBorder: "border-l-indigo-500 dark:border-l-indigo-400",
                hoverTile:
                  "hover:border-indigo-400/70 dark:hover:border-indigo-400/45",
                countPill:
                  "bg-indigo-50 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border-indigo-200/80 dark:border-indigo-400/25",
              };
              const Icon = meta.icon;
              const num = String(idx + 1).padStart(2, "0");
              const isMobileOpen =
                forceExpandMobile || Boolean(openMobileDomains[category.title]);

              return (
                <Reveal
                  key={category.title}
                  delay={Math.min(idx * 55, 220)}
                  className="py-5 sm:py-7 lg:py-10 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-10 items-start"
                >
                  {/* Left 4 Cols: Domain Identity */}
                  <div className="lg:col-span-4">
                    <button
                      type="button"
                      onClick={() => toggleMobileDomain(category.title)}
                      aria-expanded={isMobileOpen}
                      className="w-full text-left flex items-start justify-between gap-3 lg:pointer-events-none lg:cursor-default min-h-[44px]"
                    >
                      <div className="flex flex-col gap-2 min-w-0">
                        <div className="flex items-center gap-2.5">
                          <span
                            className={`inline-flex items-center justify-center w-8 h-8 rounded-lg border flex-shrink-0 ${meta.iconBg}`}
                          >
                            <Icon size={15} className={meta.accentText} />
                          </span>
                          <div className="min-w-0">
                            <span
                              className={`block text-[10px] font-mono font-semibold uppercase tracking-widest ${meta.accentText}`}
                            >
                              {num} · {meta.short || "Domain"}
                            </span>
                            <h3 className="text-sm sm:text-base lg:text-lg font-bold tracking-tight text-slate-900 dark:text-white leading-tight">
                              {category.title}
                            </h3>
                          </div>
                        </div>

                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                          {category.description}
                        </p>

                        {/* Collapsed preview line on mobile */}
                        {!isMobileOpen && (
                          <p className="lg:hidden text-[11px] font-mono text-slate-500 dark:text-slate-400 pt-0.5 truncate">
                            {category.skills
                              .slice(0, 3)
                              .map((s) => s.name)
                              .join(" · ")}
                            {category.skills.length > 3
                              ? ` +${category.skills.length - 3}`
                              : ""}
                          </p>
                        )}
                      </div>

                      <div className="lg:hidden flex items-center gap-2 flex-shrink-0 pt-1">
                        <span
                          className={`text-[11px] font-mono px-2 py-0.5 rounded-full border ${meta.countPill}`}
                        >
                          {category.skills.length}
                        </span>
                        <FiChevronDown
                          size={16}
                          className={`text-slate-400 transition-transform duration-200 ${
                            isMobileOpen ? `rotate-180 ${meta.accentText}` : ""
                          }`}
                        />
                      </div>
                    </button>
                  </div>

                  {/* Right 8 Cols: Color-Accented Skill Micro-Tiles */}
                  <div
                    className={`lg:col-span-8 grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-2.5 ${
                      isMobileOpen ? "grid" : "hidden lg:grid"
                    }`}
                  >
                    {category.skills.map((skill) => {
                      const isCore = CORE_LEVELS.has(skill.level);
                      return (
                        <div
                          key={skill.name}
                          className={`hover-lift group rounded-xl bg-white dark:bg-[#111422] border border-slate-200/90 dark:border-white/[0.08] ${
                            isCore ? `border-l-2 ${meta.coreBorder}` : ""
                          } ${meta.hoverTile} px-3 py-2.5 sm:px-3.5 sm:py-3 shadow-sm dark:shadow-none flex flex-col justify-between`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <span className="text-xs sm:text-[13px] font-semibold text-slate-900 dark:text-white leading-snug">
                              {skill.name}
                            </span>
                            {isCore && (
                              <span
                                className={`w-1.5 h-1.5 rounded-full flex-shrink-0 mt-1.5 ${meta.accentDot}`}
                                title={skill.level}
                              />
                            )}
                          </div>
                          <span
                            className={`block text-[10px] sm:text-[11px] font-mono mt-1.5 truncate ${
                              isCore
                                ? meta.accentText
                                : "text-slate-500 dark:text-slate-400"
                            }`}
                          >
                            {skill.level}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </Reveal>
              );
            })}
          </div>
        ) : (
          <div className="py-14 text-center border-t border-b border-slate-200 dark:border-white/[0.08]">
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">
              No technologies matched{" "}
              <span className="font-mono text-slate-900 dark:text-white">
                &ldquo;{query}&rdquo;
              </span>
              .
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setSelectedCategory("all");
              }}
              className="text-xs font-mono uppercase tracking-wider text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              Reset filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
