"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { projectsData } from "@/utils/data/projects-data";
import Reveal from "@/app/components/helper/reveal";
import { BsGithub } from "react-icons/bs";
import {
  FiArrowUpRight,
  FiChevronDown,
  FiChevronLeft,
  FiChevronRight,
  FiLayers,
  FiAlertCircle,
} from "react-icons/fi";

const CATEGORIES = [
  { id: "all", label: "All" },
  { id: "ai-tools", label: "Developer Tooling" },
  { id: "fullstack", label: "Full-Stack" },
  { id: "web-apps", label: "Web Apps" },
];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedImages, setSelectedImages] = useState({});
  const [expandedFeatured, setExpandedFeatured] = useState({});
  const [expandedArchiveId, setExpandedArchiveId] = useState(null);

  useEffect(() => {
    const multiImageProjects = projectsData.filter(
      (p) => p.images && p.images.length > 1
    );
    if (multiImageProjects.length === 0) return;

    const timer = setInterval(() => {
      setSelectedImages((prev) => {
        const next = { ...prev };
        multiImageProjects.forEach((p) => {
          const currentIdx = next[p.id] ?? 0;
          next[p.id] = (currentIdx + 1) % p.images.length;
        });
        return next;
      });
    }, 4200);

    return () => clearInterval(timer);
  }, []);

  const filteredProjects =
    activeCategory === "all"
      ? projectsData
      : projectsData.filter((p) => p.category === activeCategory);

  const featuredProjects = filteredProjects.filter((p) => p.featured);
  const secondaryProjects = filteredProjects.filter((p) => !p.featured);

  const getCategoryCount = (catId) =>
    catId === "all"
      ? projectsData.length
      : projectsData.filter((p) => p.category === catId).length;

  const toggleFeaturedDetails = (id) => {
    setExpandedFeatured((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const stepImage = (project, delta) => {
    if (!project.images || project.images.length <= 1) return;
    setSelectedImages((prev) => {
      const current = prev[project.id] ?? 0;
      return {
        ...prev,
        [project.id]:
          (current + delta + project.images.length) % project.images.length,
      };
    });
  };

  return (
    <section id="work" className="py-20 md:py-28 relative overflow-x-clip">
      {/* Architectural Blueprint Grid Pattern & Soft Ambient Wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-blueprint-grid -z-10"
      />
      <div
        aria-hidden="true"
        className="animate-ambient pointer-events-none absolute top-24 left-1/2 -translate-x-1/2 w-[560px] h-[300px] rounded-full bg-gradient-to-r from-indigo-500/10 via-violet-500/8 to-cyan-500/10 dark:from-indigo-500/14 dark:via-violet-500/10 dark:to-cyan-500/10 blur-[110px] -z-10"
      />

      <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 relative">
        {/* Editorial Header */}
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-[0.22em] text-indigo-600 dark:text-indigo-400 font-semibold mb-3">
              SELECTED WORK
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.08]">
              Engineered for impact &amp; performance.
            </h2>
          </div>

          {/* Minimal Filter Pills */}
          <div className="w-full lg:w-auto max-w-full overflow-x-auto no-scrollbar">
            <div className="inline-flex items-center gap-2 whitespace-nowrap">
              {CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat.id;
                const count = getCategoryCount(cat.id);
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(cat.id)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all ${
                      isActive
                        ? "bg-slate-900 dark:bg-white text-white dark:text-slate-950 border-slate-900 dark:border-white font-semibold"
                        : "bg-transparent text-slate-600 dark:text-slate-400 border-slate-200 dark:border-white/10 hover:border-slate-400 dark:hover:border-white/25 hover:text-slate-900 dark:hover:text-white"
                    }`}
                  >
                    <span>{cat.label}</span>
                    <span
                      className={`font-mono text-[10px] ${
                        isActive
                          ? "text-slate-300 dark:text-slate-600"
                          : "text-slate-400 dark:text-slate-500"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Featured Projects: Borderless Alternating Editorial Spreads */}
        {featuredProjects.length > 0 && (
          <div className="divide-y divide-slate-200 dark:divide-white/[0.08] border-t border-slate-200 dark:border-white/[0.08] mb-20">
            {featuredProjects.map((project, idx) => {
              const isReversed = idx % 2 === 1;
              const num = String(idx + 1).padStart(2, "0");
              const isExpanded = Boolean(expandedFeatured[project.id]);
              const activeIdx = selectedImages[project.id] ?? 0;
              const hasMultiple = project.images && project.images.length > 1;
              const currentSrc = hasMultiple
                ? project.images[activeIdx] || project.images[0]
                : project.image;

              return (
                <Reveal key={project.id} delay={idx * 60}>
                <article
                  className="py-12 md:py-16 first:pt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center group"
                >
                  {/* Visual Showcase Column */}
                  <div
                    className={`lg:col-span-7 ${
                      isReversed ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="relative rounded-2xl bg-gradient-to-br from-slate-100 via-slate-100/85 to-indigo-50/75 dark:from-[#121629] dark:via-[#0f1322] dark:to-[#0b0e1a] p-3.5 sm:p-5 md:p-6 border border-slate-200/80 dark:border-white/[0.07] transition-colors duration-300 group-hover:border-indigo-300/70 dark:group-hover:border-indigo-500/30 overflow-hidden">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-canvas-dots opacity-80"
                      />
                      <div className="relative z-10 w-full aspect-[16/10] rounded-xl overflow-hidden bg-slate-200 dark:bg-[#090a0f] shadow-lg shadow-slate-900/5 dark:shadow-black/50">
                        {hasMultiple ? (
                          project.images.map((imgSrc, imgIdx) => {
                            const isActive = activeIdx === imgIdx;
                            return (
                              <Image
                                key={imgSrc}
                                src={imgSrc}
                                alt={`${project.name} preview ${imgIdx + 1}`}
                                fill
                                sizes="(max-width: 1024px) 100vw, 56vw"
                                className={`object-cover object-top transition-all duration-700 ease-out ${
                                  isActive
                                    ? "opacity-100 scale-100 z-10 group-hover:scale-[1.02]"
                                    : "opacity-0 scale-[1.02] pointer-events-none z-0"
                                }`}
                                priority={idx === 0 && imgIdx === 0}
                              />
                            );
                          })
                        ) : (
                          <Image
                            src={currentSrc}
                            alt={project.name}
                            fill
                            sizes="(max-width: 1024px) 100vw, 56vw"
                            unoptimized={currentSrc?.endsWith(".gif")}
                            className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                            priority={idx === 0}
                          />
                        )}
                      </div>

                      {/* Subtle caption & carousel controls below frame */}
                      <div className="relative z-10 flex items-center justify-between gap-4 pt-3 px-1">
                        <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 truncate">
                          {project.role}
                        </span>

                        {hasMultiple ? (
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => stepImage(project, -1)}
                              className="p-1 rounded-md text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/70 dark:hover:bg-white/10 transition-colors"
                              aria-label="Previous screenshot"
                            >
                              <FiChevronLeft size={13} />
                            </button>
                            <div className="flex items-center gap-1">
                              {project.images.map((img, imgIdx) => (
                                <button
                                  key={img}
                                  type="button"
                                  onClick={() =>
                                    setSelectedImages((prev) => ({
                                      ...prev,
                                      [project.id]: imgIdx,
                                    }))
                                  }
                                  className="py-1 flex items-center"
                                  aria-label={`Screenshot ${imgIdx + 1}`}
                                >
                                  <span
                                    className={`h-1.5 rounded-full transition-all ${
                                      activeIdx === imgIdx
                                        ? "w-4 bg-indigo-600 dark:bg-indigo-400"
                                        : "w-1.5 bg-slate-300 dark:bg-white/25 hover:bg-slate-400"
                                    }`}
                                  />
                                </button>
                              ))}
                            </div>
                            <button
                              type="button"
                              onClick={() => stepImage(project, 1)}
                              className="p-1 rounded-md text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/70 dark:hover:bg-white/10 transition-colors"
                              aria-label="Next screenshot"
                            >
                              <FiChevronRight size={13} />
                            </button>
                          </div>
                        ) : (
                          project.isOpenSource && (
                            <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                              Open Source
                            </span>
                          )
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Editorial Prose Column */}
                  <div
                    className={`lg:col-span-5 flex flex-col ${
                      isReversed ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div className="flex items-center gap-2.5 text-xs font-mono text-slate-400 dark:text-slate-500 mb-3">
                      <span className="text-indigo-600 dark:text-indigo-400 font-semibold">
                        {num}
                      </span>
                      <span>/</span>
                      <span className="text-slate-600 dark:text-slate-400 uppercase tracking-wider text-[11px]">
                        {project.badge}
                      </span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white mb-2">
                      {project.name}
                    </h3>

                    <p className="text-sm font-medium text-indigo-600 dark:text-indigo-300 mb-4">
                      {project.tagline}
                    </p>

                    <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                      {project.description}
                    </p>

                    {/* Clean Dot-Separated Tech Stack */}
                    <p className="text-xs font-mono text-slate-500 dark:text-slate-400 leading-relaxed mb-6">
                      {project.tools.join(" · ")}
                    </p>

                    {/* Inline Expandable Engineering Notes */}
                    <div className="mb-6">
                      <button
                        type="button"
                        onClick={() => toggleFeaturedDetails(project.id)}
                        aria-expanded={isExpanded}
                        className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                      >
                        <span>
                          {isExpanded
                            ? "Hide Engineering Notes"
                            : "Engineering & Architecture Notes"}
                        </span>
                        <FiChevronDown
                          size={14}
                          className={`transition-transform duration-200 ${
                            isExpanded ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      {isExpanded && (
                        <div className="animate-accordion mt-4 space-y-3 pl-4 border-l-2 border-indigo-500/40">
                          <div>
                            <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-300 mb-1">
                              <FiAlertCircle size={12} />
                              <span>The Problem</span>
                            </div>
                            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                              {project.problem}
                            </p>
                          </div>
                          <div>
                            <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-cyan-700 dark:text-cyan-300 mb-1">
                              <FiLayers size={12} />
                              <span>Architecture</span>
                            </div>
                            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                              {project.architecture}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Direct Editorial Links */}
                    <div className="flex flex-wrap items-center gap-5 pt-2">
                      {project.demo && (
                        <Link
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400 border-b border-slate-900 dark:border-white hover:border-indigo-600 dark:hover:border-indigo-400 pb-0.5 transition-colors"
                        >
                          <span>Visit Live Project</span>
                          <FiArrowUpRight size={15} />
                        </Link>
                      )}
                      {project.code && (
                        <Link
                          href={project.code}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
                        >
                          <BsGithub size={15} />
                          <span>Source Code</span>
                        </Link>
                      )}
                    </div>
                  </div>
                </article>
                </Reveal>
              );
            })}
          </div>
        )}

        {/* Secondary Projects: Interactive Studio Index List */}
        {secondaryProjects.length > 0 && (
          <Reveal>
            <div className="flex items-end justify-between gap-4 mb-6">
              <div>
                <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400 font-semibold">
                  ARCHIVE &amp; WEB APPLICATIONS
                </p>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-1 tracking-tight">
                  More shipped work
                </h3>
              </div>
              <span className="text-xs font-mono text-slate-400 dark:text-slate-500">
                Click any row for details
              </span>
            </div>

            <div className="border-t border-b border-slate-200 dark:border-white/[0.08] divide-y divide-slate-200 dark:divide-white/[0.08]">
              {secondaryProjects.map((project) => {
                const isOpen = expandedArchiveId === project.id;

                return (
                  <div
                    key={project.id}
                    className={`transition-colors ${
                      isOpen
                        ? "bg-slate-50/90 dark:bg-white/[0.025]"
                        : "hover:bg-slate-50/70 dark:hover:bg-white/[0.02]"
                    }`}
                  >
                    {/* Main Row */}
                    <div
                      onClick={() =>
                        setExpandedArchiveId(isOpen ? null : project.id)
                      }
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setExpandedArchiveId(isOpen ? null : project.id);
                        }
                      }}
                      aria-expanded={isOpen}
                      className="py-4 sm:py-5 px-2 sm:px-4 grid grid-cols-12 gap-4 items-center cursor-pointer"
                    >
                      {/* Thumbnail + Name */}
                      <div className="col-span-9 sm:col-span-5 flex items-center gap-4 min-w-0">
                        <div className="relative w-16 h-11 sm:w-20 sm:h-12 flex-shrink-0 rounded-lg overflow-hidden bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-white/10">
                          <Image
                            src={project.image}
                            alt={project.name}
                            fill
                            sizes="80px"
                            className="object-cover object-top"
                          />
                        </div>
                        <div className="min-w-0">
                          <h4 className="font-semibold text-slate-900 dark:text-white text-sm sm:text-base truncate">
                            {project.name}
                          </h4>
                          <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                            {project.tagline}
                          </p>
                        </div>
                      </div>

                      {/* Role / Badge */}
                      <div className="hidden md:block md:col-span-2">
                        <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                          {project.badge}
                        </span>
                      </div>

                      {/* Stack */}
                      <div className="hidden sm:block sm:col-span-4 md:col-span-3">
                        <p className="text-xs font-mono text-slate-500 dark:text-slate-400 truncate">
                          {project.tools.slice(0, 3).join(" · ")}
                        </p>
                      </div>

                      {/* Actions */}
                      <div className="col-span-3 sm:col-span-3 md:col-span-2 flex items-center justify-end gap-3">
                        {project.demo && (
                          <Link
                            href={project.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300 transition-colors"
                          >
                            <span className="hidden sm:inline">Live</span>
                            <FiArrowUpRight size={14} />
                          </Link>
                        )}
                        <FiChevronDown
                          size={16}
                          className={`text-slate-400 transition-transform duration-200 flex-shrink-0 ${
                            isOpen ? "rotate-180 text-indigo-500" : ""
                          }`}
                        />
                      </div>
                    </div>

                    {/* Expanded Row Details */}
                    {isOpen && (
                      <div className="animate-accordion px-3 sm:px-6 pb-6 pt-2 grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                        <div className="md:col-span-5">
                          <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-white/10">
                            <Image
                              src={project.image}
                              alt={project.name}
                              fill
                              sizes="(max-width: 768px) 100vw, 40vw"
                              className="object-cover object-top"
                            />
                          </div>
                        </div>
                        <div className="md:col-span-7 space-y-4">
                          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                            {project.description}
                          </p>
                          <div className="p-3.5 rounded-xl bg-white dark:bg-surface-card border border-slate-200/80 dark:border-white/[0.06]">
                            <span className="block text-[11px] font-mono uppercase tracking-wider text-cyan-700 dark:text-cyan-400 mb-1">
                              Architecture
                            </span>
                            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                              {project.architecture}
                            </p>
                          </div>
                          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                            <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                              {project.tools.join(" · ")}
                            </p>
                            {project.demo && (
                              <Link
                                href={project.demo}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white transition-colors"
                              >
                                <span>Open Demo</span>
                                <FiArrowUpRight size={13} />
                              </Link>
                            )}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
