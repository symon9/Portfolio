import Link from "next/link";
import { personalData } from "@/utils/data/personal-data";
import Reveal from "@/app/components/helper/reveal";
import DotMatrixWordmark from "@/app/components/helper/dot-matrix-wordmark";
import { BsGithub, BsLinkedin } from "react-icons/bs";
import { FiMail, FiFileText, FiArrowUpRight } from "react-icons/fi";

const NAV_LINKS = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Open Source", href: "#open-source" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-slate-200 dark:border-white/[0.08] bg-slate-100/95 dark:bg-[#05060a] text-slate-600 dark:text-slate-400 overflow-hidden transition-colors">
      {/* Subtle Cosmic Dust Texture — Desktop Only */}
      <div
        aria-hidden="true"
        className="hidden md:block pointer-events-none absolute inset-0 opacity-35 dark:opacity-55"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(148, 163, 184, 0.25) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />

      {/* Full-Bleed Monumental Interactive Dot-Matrix Wordmark — Desktop Only */}
      <div className="hidden md:block relative w-full max-w-[1680px] mx-auto px-6 lg:px-10 pt-16">
        <Reveal className="mb-12">
          <DotMatrixWordmark text="LET'S BUILD" />
        </Reveal>
      </div>

      {/* Dedicated Simple Minimal Mobile Footer (< md) */}
      <div className="relative md:hidden max-w-[1480px] mx-auto px-4 py-8">
        <Reveal delay={60} className="space-y-5">
          {/* Identity & Status */}
          <div className="flex items-center justify-between gap-3">
            <span className="text-sm font-semibold text-slate-900 dark:text-white tracking-tight">
              Simon Emmanuel
            </span>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-emerald-700 dark:text-emerald-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>Available · Kano, NG</span>
            </span>
          </div>

          {/* Neat 3x2 Nav Grid — no awkward wrapping */}
          <nav
            aria-label="Mobile footer navigation"
            className="grid grid-cols-3 gap-x-4 gap-y-2.5 text-xs font-mono"
          >
            {NAV_LINKS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors py-0.5"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Direct Email Pill + Compact Social Icons */}
          <div className="flex items-center justify-between gap-3 pt-1">
            <a
              href={`mailto:${personalData.email}`}
              className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-800 dark:text-slate-200 bg-white dark:bg-[#111422] border border-slate-200 dark:border-white/10 px-3.5 py-2 rounded-full truncate"
            >
              <FiMail size={13} className="text-indigo-500 flex-shrink-0" />
              <span className="truncate">{personalData.email}</span>
              <FiArrowUpRight size={12} className="text-slate-400 flex-shrink-0" />
            </a>

            <div className="flex items-center gap-1.5 flex-shrink-0">
              <Link
                href={personalData.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="p-2 rounded-full bg-white dark:bg-[#111422] border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300"
              >
                <BsGithub size={14} />
              </Link>
              <Link
                href={personalData.linkedIn}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="p-2 rounded-full bg-white dark:bg-[#111422] border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300"
              >
                <BsLinkedin size={14} />
              </Link>
              <Link
                href={personalData.resume}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Resume"
                className="p-2 rounded-full bg-white dark:bg-[#111422] border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300"
              >
                <FiFileText size={14} />
              </Link>
            </div>
          </div>

          {/* Minimal Copyright */}
          <div className="pt-4 border-t border-slate-200/60 dark:border-white/[0.05] text-center text-[11px] font-mono text-slate-500">
            © {currentYear} Simon Emmanuel
          </div>
        </Reveal>
      </div>

      {/* Minimalist Desktop Footer Bar (md+) */}
      <div className="relative hidden md:block max-w-[1480px] mx-auto px-6 lg:px-10 xl:px-12 pb-10">
        <Reveal
          delay={60}
          className="pt-6 border-t border-slate-200/90 dark:border-white/[0.08] flex items-center justify-between gap-6"
        >
          {/* Identity */}
          <div className="flex items-center gap-2.5 text-sm">
            <span className="font-semibold text-slate-900 dark:text-white tracking-tight">
              Simon Emmanuel
            </span>
            <span className="text-slate-300 dark:text-white/15">·</span>
            <span className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-500 dark:text-slate-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>Kano, NG</span>
            </span>
          </div>

          {/* Minimal Nav Links */}
          <nav
            aria-label="Footer navigation"
            className="flex items-center gap-6 text-xs font-mono"
          >
            {NAV_LINKS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Compact Socials */}
          <div className="flex items-center gap-3 text-slate-500 dark:text-slate-400">
            <Link
              href={personalData.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="hover-lift p-1.5 rounded-md hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              <BsGithub size={15} />
            </Link>
            <Link
              href={personalData.linkedIn}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="hover-lift p-1.5 rounded-md hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              <BsLinkedin size={15} />
            </Link>
            <Link
              href={personalData.resume}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Resume"
              className="hover-lift p-1.5 rounded-md hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              <FiFileText size={15} />
            </Link>
            <a
              href={`mailto:${personalData.email}`}
              aria-label="Email"
              className="hover-lift p-1.5 rounded-md hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              <FiMail size={15} />
            </a>
          </div>
        </Reveal>

        {/* Quiet Copyright Line */}
        <div className="pt-6 mt-6 border-t border-slate-200/60 dark:border-white/[0.05] flex items-center justify-between gap-2 text-[11px] font-mono text-slate-500 dark:text-slate-500">
          <span>© {currentYear} Simon Emmanuel</span>
          <a
            href={`mailto:${personalData.email}`}
            className="hover:text-slate-800 dark:hover:text-slate-300 transition-colors"
          >
            {personalData.email}
          </a>
        </div>
      </div>
    </footer>
  );
}
