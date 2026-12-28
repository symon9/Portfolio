"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { personalData } from "@/utils/data/personal-data";
import { BsGithub, BsLinkedin } from "react-icons/bs";
import {
  FiArrowDown,
  FiArrowUpRight,
  FiFileText,
  FiCheck,
  FiCopy,
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";

const SHOWCASE_ITEMS = [
  {
    id: "codemind",
    num: "01",
    name: "CodeMind AI",
    shortName: "CodeMind AI",
    meta: "Open Source · Electron IDE",
    image: "/image/codemind.png",
    href: "https://github.com/symon9/code-mind",
  },
  {
    id: "commitcraft",
    num: "02",
    name: "CommitCraft Pro",
    shortName: "CommitCraft",
    meta: "6.2k+ Installs · VS Code & Open VSX",
    image: "/image/commitcraft-pro.gif",
    href: "https://open-vsx.org/extension/symon9/symon9-commitcraft",
  },
  {
    id: "momibump",
    num: "03",
    name: "MOMI Bump",
    shortName: "MOMI Bump",
    meta: "Co-founder · Maternal Health",
    image: "/image/momibump.png",
    href: "https://momibump.com/en",
  },
  {
    id: "streaming",
    num: "04",
    name: "Live Streaming",
    shortName: "Streaming",
    meta: "DMK Telecoms · Realtime Sync",
    image: "/image/streaming-web-app.png",
    href: "#work",
  },
];

const HEADLINE_PART_1 = "Simon Emmanuel";
const HEADLINE_PART_2 = "builds software that ";
const HEADLINE_PART_3 = "solves real problems.";
const TOTAL_HEADLINE_CHARS =
  HEADLINE_PART_1.length + HEADLINE_PART_2.length + HEADLINE_PART_3.length;

export default function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [kanoTime, setKanoTime] = useState("");
  const [typedCount, setTypedCount] = useState(0);

  // Smooth looping typewriter reveal for the Hero headline
  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setTypedCount(TOTAL_HEADLINE_CHARS);
      return;
    }

    let current = 0;
    let isDeleting = false;
    let timeoutId;

    const tick = () => {
      if (!isDeleting) {
        current += 1;
        setTypedCount(current);

        if (current >= TOTAL_HEADLINE_CHARS) {
          isDeleting = true;
          timeoutId = setTimeout(tick, 3200);
          return;
        }

        const delay =
          current === HEADLINE_PART_1.length
            ? 240
            : current < HEADLINE_PART_1.length
              ? 46
              : 32;
        timeoutId = setTimeout(tick, delay);
      } else {
        current -= 1;
        setTypedCount(current);

        if (current <= 0) {
          isDeleting = false;
          timeoutId = setTimeout(tick, 450);
          return;
        }

        timeoutId = setTimeout(tick, 18);
      }
    };

    timeoutId = setTimeout(tick, 220);
    return () => clearTimeout(timeoutId);
  }, []);

  // Hydration-safe live Kano (WAT / UTC+1) clock
  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Africa/Lagos",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date());
        setKanoTime(`${formatted} WAT`);
      } catch {
        setKanoTime("WAT");
      }
    };
    updateClock();
    const interval = setInterval(updateClock, 30000);
    return () => clearInterval(interval);
  }, []);

  // Gentle auto-advance across flagship work previews unless user interacts
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SHOWCASE_ITEMS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [isPaused]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalData.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${personalData.email}`;
    }
  };

  const stepShowcase = (delta) => {
    setIsPaused(true);
    setActiveIndex(
      (prev) => (prev + delta + SHOWCASE_ITEMS.length) % SHOWCASE_ITEMS.length
    );
  };

  const activeItem = SHOWCASE_ITEMS[activeIndex];
  const part1Text = HEADLINE_PART_1.slice(0, Math.min(typedCount, HEADLINE_PART_1.length));
  const part2Count = Math.max(0, typedCount - HEADLINE_PART_1.length);
  const part2Text = HEADLINE_PART_2.slice(0, Math.min(part2Count, HEADLINE_PART_2.length));
  const part3Count = Math.max(0, part2Count - HEADLINE_PART_2.length);
  const part3Text = HEADLINE_PART_3.slice(0, Math.min(part3Count, HEADLINE_PART_3.length));
  const showPortrait = typedCount >= HEADLINE_PART_1.length;
  const isTypingDone = typedCount >= TOTAL_HEADLINE_CHARS;

  return (
    <section className="relative pt-4 pb-16 sm:pt-8 md:pt-12 md:pb-24 overflow-x-clip">
      {/* Multi-layered subtle ambient glow */}
      <div
        aria-hidden="true"
        className="animate-ambient pointer-events-none absolute -top-24 right-0 w-[340px] sm:w-[620px] h-[300px] sm:h-[420px] rounded-full bg-gradient-to-bl from-indigo-500/15 via-violet-500/10 to-transparent dark:from-indigo-500/20 dark:via-cyan-500/10 blur-[100px] -z-10"
      />
      <div
        aria-hidden="true"
        className="animate-ambient pointer-events-none absolute bottom-0 -left-24 w-[280px] sm:w-[460px] h-[260px] rounded-full bg-gradient-to-tr from-cyan-500/10 via-indigo-500/5 to-transparent dark:from-cyan-500/12 dark:via-indigo-500/8 blur-[100px] -z-10"
        style={{ animationDelay: "-8s" }}
      />

      <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12">
        {/* Top Architectural Metadata Rail — single clean line on mobile */}
        <div
          className="animate-hero-enter flex items-center justify-between gap-3 pb-4 sm:pb-5 mb-7 sm:mb-10 md:mb-12 border-b border-slate-200/90 dark:border-white/[0.08] text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400"
          style={{ animationDelay: "0ms" }}
        >
          <div className="flex items-center gap-2 min-w-0">
            <span className="relative flex h-2 w-2 flex-shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="text-slate-700 dark:text-slate-200 font-medium truncate">
              <span className="sm:hidden">Available · Remote</span>
              <span className="hidden sm:inline">
                Open for Remote Roles &amp; Collaborations
              </span>
            </span>
          </div>

          <div className="flex items-center gap-4 flex-shrink-0">
            <span className="hidden lg:inline text-slate-400 dark:text-slate-500">
              12.00°N, 8.59°E · KANO, NG
            </span>
            {kanoTime && (
              <span className="text-slate-600 dark:text-slate-300 tabular-nums">
                {kanoTime}
              </span>
            )}
            <button
              type="button"
              onClick={handleCopyEmail}
              className="hidden md:inline-flex items-center gap-1.5 text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300 transition-colors normal-case"
            >
              {copiedEmail ? (
                <>
                  <FiCheck size={12} className="text-emerald-500" />
                  <span className="text-emerald-600 dark:text-emerald-400">
                    Copied
                  </span>
                </>
              ) : (
                <>
                  <FiCopy size={11} />
                  <span>{personalData.email}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Full-Width Swiss Editorial Display Headline with Inline Portrait */}
        <div
          className="animate-hero-enter mb-8 sm:mb-10 md:mb-14"
          style={{ animationDelay: "90ms" }}
        >
          <p className="text-[11px] sm:text-xs font-mono uppercase tracking-[0.22em] text-indigo-600 dark:text-indigo-400 font-semibold mb-3 sm:mb-4">
            {personalData.eyebrow}
          </p>

          <h1
            aria-label={`${HEADLINE_PART_1} ${HEADLINE_PART_2}${HEADLINE_PART_3}`}
            className="relative text-[2.1rem] sm:text-5xl md:text-6xl lg:text-[4.5rem] font-bold tracking-[-0.035em] text-slate-900 dark:text-white leading-[1.08] lg:leading-[1.03]"
          >
            {/* Invisible layout-reservation ghost to prevent height jump while typing */}
            <span aria-hidden="true" className="invisible select-none pointer-events-none block">
              <span className="inline-flex flex-wrap items-center gap-2.5 sm:gap-4">
                <span>{HEADLINE_PART_1}</span>
                <span className="inline-block w-9 h-9 sm:w-12 sm:h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 rounded-full flex-shrink-0" />
              </span>
              <br />
              <span>{HEADLINE_PART_2}</span>
              <span>{HEADLINE_PART_3}</span>
            </span>

            {/* Live animated typed headline + portrait entrance */}
            <span aria-hidden="true" className="absolute inset-0 block">
              <span className="inline-flex flex-wrap items-center gap-2.5 sm:gap-4">
                <span>{part1Text}</span>
                {typedCount < HEADLINE_PART_1.length && (
                  <span className="animate-caret inline-block w-[3px] h-[0.85em] bg-indigo-600 dark:bg-indigo-400 rounded-full align-middle" />
                )}
                <span
                  className={`relative inline-block w-9 h-9 sm:w-12 sm:h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 rounded-full overflow-hidden ring-2 ring-indigo-500/35 dark:ring-indigo-400/40 ring-offset-2 ring-offset-[#f8fafc] dark:ring-offset-[#090a0f] shadow-lg align-middle flex-shrink-0 cursor-pointer transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-110 hover:rotate-3 hover:ring-indigo-500 dark:hover:ring-cyan-400 ${
                    showPortrait
                      ? "opacity-100 scale-100 rotate-0 blur-0"
                      : "opacity-0 scale-50 -rotate-12 blur-[2px]"
                  }`}
                >
                  <Image
                    src={personalData.profile}
                    alt=""
                    fill
                    sizes="(max-width: 640px) 40px, 64px"
                    className="object-cover transition-transform duration-500 ease-out hover:scale-110"
                    priority
                  />
                </span>
              </span>
              <br />
              <span className="text-slate-400 dark:text-slate-500 font-medium">
                {part2Text}
              </span>
              <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-600 dark:from-indigo-400 dark:via-violet-300 dark:to-cyan-300 bg-clip-text text-transparent">
                {part3Text}
              </span>
              {typedCount >= HEADLINE_PART_1.length && (
                <span
                  className={`inline-block w-[3px] h-[0.82em] ml-1 rounded-full align-middle bg-indigo-600 dark:bg-indigo-400 transition-opacity duration-500 ${
                    isTypingDone ? "animate-caret" : "opacity-100"
                  }`}
                />
              )}
            </span>
          </h1>
        </div>

        {/* Lower Asymmetric Stage: Positioning Left + Interactive Live Work Lens Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-10 items-stretch pt-7 sm:pt-8 border-t border-slate-200/90 dark:border-white/[0.08]">
          {/* Left 5 Cols: Bio, Thumb-Friendly Actions & Verified Profiles */}
          <div
            className="animate-hero-enter lg:col-span-5 min-w-0 flex flex-col justify-between gap-7"
            style={{ animationDelay: "180ms" }}
          >
            <div className="space-y-5">
              <p className="text-[15px] sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                {personalData.subheadline}
              </p>

              {/* Proof Metrics Strip */}
              <div className="grid grid-cols-2 gap-3 pt-1">
                <Link
                  href="https://open-vsx.org/extension/symon9/symon9-commitcraft"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover-lift group rounded-xl bg-white dark:bg-[#111422] border border-slate-200/90 dark:border-white/10 hover:border-indigo-400/60 dark:hover:border-indigo-500/40 px-3.5 py-2.5 shadow-sm dark:shadow-none"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-base sm:text-lg font-bold font-mono text-slate-900 dark:text-white leading-tight group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                      6.2k+
                    </span>
                    <FiArrowUpRight
                      size={13}
                      className="text-slate-400 group-hover:text-indigo-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                    CommitCraft installs
                  </div>
                </Link>
                <div className="hover-lift rounded-xl bg-white dark:bg-[#111422] border border-slate-200/90 dark:border-white/10 px-3.5 py-2.5 shadow-sm dark:shadow-none">
                  <div className="text-base sm:text-lg font-bold text-indigo-600 dark:text-indigo-400 leading-tight">
                    Co-founder
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                    MOMI Bump Health
                  </div>
                </div>
              </div>
            </div>

            {/* Action Cluster — 2-col balanced grid on mobile, inline flex on sm+ */}
            <div className="space-y-5">
              <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3">
                <Link
                  href="#work"
                  className="group inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-3 sm:py-3.5 rounded-full bg-slate-900 dark:bg-white hover:bg-indigo-600 dark:hover:bg-indigo-400 text-white dark:text-slate-950 font-semibold text-xs sm:text-sm transition-all duration-200 shadow-lg shadow-slate-900/10 dark:shadow-none"
                >
                  <span>Selected Work</span>
                  <FiArrowDown
                    size={14}
                    className="transition-transform duration-200 group-hover:translate-y-0.5"
                  />
                </Link>

                <Link
                  href="#contact"
                  className="group inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-3 sm:py-3.5 rounded-full bg-white/70 dark:bg-white/[0.03] border border-slate-300 dark:border-white/15 hover:border-slate-900 dark:hover:border-white text-slate-800 dark:text-slate-100 font-medium text-xs sm:text-sm transition-all"
                >
                  <span>Let&apos;s Talk</span>
                  <FiArrowUpRight
                    size={14}
                    className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
              </div>

              {/* Minimal Profile Links + Mobile Copy Email */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5 text-xs font-mono text-slate-500 dark:text-slate-400 pt-1">
                <Link
                  href={personalData.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-slate-900 dark:hover:text-white transition-colors"
                >
                  <BsGithub size={14} />
                  <span>GitHub</span>
                </Link>
                <Link
                  href={personalData.linkedIn}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-slate-900 dark:hover:text-white transition-colors"
                >
                  <BsLinkedin size={14} />
                  <span>LinkedIn</span>
                </Link>
                <Link
                  href={personalData.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                >
                  <FiFileText size={14} />
                  <span>Resume</span>
                </Link>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="md:hidden inline-flex items-center gap-1.5 text-indigo-600 dark:text-indigo-400 transition-colors"
                >
                  {copiedEmail ? (
                    <>
                      <FiCheck size={13} className="text-emerald-500" />
                      <span className="text-emerald-600 dark:text-emerald-400">
                        Email copied
                      </span>
                    </>
                  ) : (
                    <>
                      <FiCopy size={12} />
                      <span>Copy email</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Right 7 Cols: Sculpted Interactive Live Product Viewport */}
          <div
            className="animate-hero-enter lg:col-span-7 min-w-0 flex flex-col justify-between"
            style={{ animationDelay: "260ms" }}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {/* Outer Architectural Frame */}
            <div className="rounded-2xl sm:rounded-3xl p-2 sm:p-2.5 bg-white/80 dark:bg-white/[0.03] border border-slate-200/90 dark:border-white/10 shadow-2xl shadow-indigo-950/10 dark:shadow-black/60 backdrop-blur-sm">
              {/* Micro Stage Header */}
              <div className="flex items-center justify-between gap-2 px-2.5 pb-2 pt-0.5 text-[11px] font-mono text-slate-500 dark:text-slate-400">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="text-indigo-600 dark:text-indigo-400 font-semibold">
                    {activeItem.num} / 0{SHOWCASE_ITEMS.length}
                  </span>
                  <span className="text-slate-300 dark:text-white/15">·</span>
                  <span className="truncate">{activeItem.meta}</span>
                </div>

                {/* Prev / Next Controls — especially handy on mobile touch */}
                <div className="flex items-center gap-1 flex-shrink-0">
                  <button
                    type="button"
                    onClick={() => stepShowcase(-1)}
                    className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-white/10 text-slate-600 dark:text-slate-300 transition-colors"
                    aria-label="Previous showcase project"
                  >
                    <FiChevronLeft size={14} />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepShowcase(1)}
                    className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-white/10 text-slate-600 dark:text-slate-300 transition-colors"
                    aria-label="Next showcase project"
                  >
                    <FiChevronRight size={14} />
                  </button>
                </div>
              </div>

              {/* Inner Preview Viewport */}
              <div className="relative w-full aspect-[16/10] rounded-xl sm:rounded-2xl overflow-hidden bg-slate-200 dark:bg-[#090a0f] border border-slate-200/70 dark:border-white/[0.06]">
                {SHOWCASE_ITEMS.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <Image
                      key={item.id}
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="(max-width: 1024px) 100vw, 56vw"
                      unoptimized={item.image.endsWith(".gif")}
                      priority={idx === 0}
                      className={`object-cover object-top transition-all duration-700 ease-out ${
                        isActive
                          ? "opacity-100 scale-100 z-10"
                          : "opacity-0 scale-[1.03] pointer-events-none z-0"
                      }`}
                    />
                  );
                })}

                {/* Compact Bottom Scrim & Direct Inspect CTA */}
                <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-slate-950/90 via-slate-950/45 to-transparent pt-10 sm:pt-14 pb-3 sm:pb-4 px-3.5 sm:px-5 flex items-end justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm sm:text-lg font-bold text-white tracking-tight truncate">
                      {activeItem.name}
                    </p>
                  </div>

                  <Link
                    href={activeItem.href}
                    target={
                      activeItem.href.startsWith("http") ? "_blank" : undefined
                    }
                    rel={
                      activeItem.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="inline-flex items-center gap-1 text-[11px] sm:text-xs font-mono text-white bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/25 px-3 py-1.5 rounded-full transition-colors flex-shrink-0"
                  >
                    <span>Inspect</span>
                    <FiArrowUpRight size={13} />
                  </Link>
                </div>
              </div>
            </div>

            {/* Interactive Selector Strip — Horizontal snap pills on mobile, 4-col grid on sm+ */}
            <div className="w-full max-w-full flex sm:grid sm:grid-cols-4 gap-2 mt-3 overflow-x-auto sm:overflow-visible no-scrollbar pb-1 sm:pb-0 snap-x snap-mandatory">
              {SHOWCASE_ITEMS.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => {
                      setIsPaused(true);
                      setActiveIndex(idx);
                    }}
                    className={`group relative text-left px-3 py-2.5 rounded-xl border transition-all duration-200 flex-shrink-0 min-w-[132px] sm:min-w-0 snap-start overflow-hidden ${
                      isActive
                        ? "bg-white dark:bg-surface-card border-indigo-500/60 dark:border-indigo-400/50 shadow-sm"
                        : "bg-white/40 dark:bg-white/[0.015] border-slate-200/80 dark:border-white/[0.06] hover:border-slate-300 dark:hover:border-white/20"
                    }`}
                  >
                    {/* Active Top Accent Line */}
                    <span
                      className={`absolute inset-x-0 top-0 h-[2px] transition-opacity duration-200 ${
                        isActive
                          ? "bg-gradient-to-r from-indigo-500 to-cyan-500 opacity-100"
                          : "opacity-0"
                      }`}
                    />
                    <div className="flex items-center justify-between mb-0.5">
                      <span
                        className={`text-[10px] font-mono ${
                          isActive
                            ? "text-indigo-600 dark:text-indigo-400 font-semibold"
                            : "text-slate-400 dark:text-slate-500"
                        }`}
                      >
                        {item.num}
                      </span>
                      <span
                        className={`w-1.5 h-1.5 rounded-full transition-colors ${
                          isActive
                            ? "bg-indigo-600 dark:bg-indigo-400"
                            : "bg-slate-300 dark:bg-white/15"
                        }`}
                      />
                    </div>
                    <span
                      className={`block text-xs font-semibold truncate ${
                        isActive
                          ? "text-slate-900 dark:text-white"
                          : "text-slate-600 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white"
                      }`}
                    >
                      <span className="sm:hidden">{item.shortName}</span>
                      <span className="hidden sm:inline">{item.name}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
