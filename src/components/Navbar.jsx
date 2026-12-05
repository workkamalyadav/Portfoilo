import { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight, BookOpen } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { portfolioData } from "../data/portfolioData";
import { EASE_OUT_QUART, SPRING_TAB } from "../lib/motionTokens";
import { MagneticAction } from "./MotionEffects";

const navLinks = [
  { label: "Initiatives", href: "#work", id: "work" },
  { label: "Experience", href: "#about", id: "about" },
  { label: "Competencies", href: "#skills", id: "skills" },
  { label: "Approach", href: "#process", id: "process" },
  { label: "Gallery", href: "#gallery", id: "gallery" },
  { label: "Graphics", href: "#graphics", id: "graphics" },
  { label: "Contact", href: "#contact", id: "contact" },
];

export default function Navbar({ onOpenFlipbook }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState("");
  const { personal } = portfolioData;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll, { passive: true });

    const sections = navLinks
      .map((l) => document.getElementById(l.id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach((sec) => observer.observe(sec));

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled
        ? "bg-white/92 backdrop-blur-md border-b border-amber-200/70 py-2 shadow-sm"
        : "bg-white/75 backdrop-blur-sm border-b border-stone-200/50 py-2.5"
        }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 flex items-center justify-between gap-3">
        {/* Full Image-Based Brand Logo */}
        <a
          href="#top"
          aria-label={`${personal.brandName} — ${personal.role}`}
          className="flex items-center shrink-0 group"
        >
          <img
            src="/navbar-logo-full.png"
            alt={`${personal.brandName} — ${personal.role}`}
            className="h-9 sm:h-10 lg:h-11 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </a>

        {/* Desktop Nav with Active Spring Pill */}
        <nav className="hidden md:flex items-center gap-1 rounded-xl bg-stone-100/70 p-1 border border-stone-200/70">
          {navLinks.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative px-2.5 lg:px-3 py-1.5 text-xs lg:text-sm font-medium rounded-lg transition-colors whitespace-nowrap ${isActive
                  ? "text-amber-950 font-semibold"
                  : "text-slate-600 hover:text-slate-900"
                  }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={SPRING_TAB}
                    className="absolute inset-0 rounded-lg bg-white shadow-xs border border-amber-200/80"
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Primary Magnetic CTA + PDF Flipbook Button */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenFlipbook}
            className="hidden sm:inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-xl border border-amber-300/80 bg-amber-50/80 px-3.5 py-1.5 text-xs lg:text-sm font-semibold text-amber-950 hover:bg-amber-100 transition-colors cursor-pointer"
          >
            <BookOpen className="h-3.5 w-3.5 text-amber-700 shrink-0" />
            <span>PDF Book</span>
          </button>

          <MagneticAction
            href="#contact"
            className="hidden sm:inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-xl bg-gradient-to-r from-yellow-400 to-amber-500 px-3.5 py-1.5 text-xs lg:text-sm font-bold text-slate-950 shadow-sm shadow-amber-400/30 hover:brightness-105"
          >
            <span className="relative z-10">Contact Me</span>
            <ArrowUpRight className="relative z-10 h-4 w-4 shrink-0" />
          </MagneticAction>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-xl border border-stone-200 bg-white text-slate-800"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Animated Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-drawer"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: EASE_OUT_QUART }}
            className="md:hidden mx-4 mt-3 rounded-2xl border border-amber-200/80 bg-white p-3 shadow-xl flex flex-col gap-1"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:bg-amber-50 hover:text-amber-900"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenFlipbook?.();
              }}
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-xl border border-amber-300 bg-amber-50 px-4 py-2.5 text-sm font-semibold text-amber-950"
            >
              <BookOpen className="h-4 w-4 text-amber-700" />
              <span>Open PDF Flipbook</span>
            </button>
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-yellow-400 to-amber-500 px-4 py-2.5 text-sm font-bold text-slate-950"
            >
              <span>Contact Me</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
