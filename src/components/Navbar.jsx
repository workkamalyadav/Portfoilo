import { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { portfolioData } from "../data/portfolioData";
import { EASE_OUT_QUART, SPRING_TAB } from "../lib/motionTokens";
import { MagneticAction } from "./MotionEffects";

const navLinks = [
  { label: "Initiatives", href: "#work", id: "work" },
  { label: "Experience", href: "#about", id: "about" },
  { label: "Competencies", href: "#skills", id: "skills" },
  { label: "Approach", href: "#process", id: "process" },
  { label: "Contact", href: "#contact", id: "contact" },
];

export default function Navbar() {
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
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/92 backdrop-blur-md border-b border-amber-200/70 py-3 shadow-sm"
          : "bg-white/75 backdrop-blur-sm border-b border-stone-200/50 py-4"
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 flex items-center justify-between gap-4">
        {/* Monogram & Name */}
        <a href="#top" className="flex items-center gap-3 group">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-yellow-400 to-amber-500 text-xs font-extrabold tracking-wider text-slate-950 shadow-sm shadow-amber-400/30 transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3">
            {personal.initials}
          </span>
          <div className="leading-tight">
            <span className="font-heading block text-sm sm:text-base font-bold tracking-tight text-slate-900">
              {personal.brandName}
            </span>
            <span className="hidden sm:block text-[11px] font-medium text-slate-500">
              {personal.role}
            </span>
          </div>
        </a>

        {/* Desktop Nav with Active Spring Pill */}
        <nav className="hidden md:flex items-center gap-1 rounded-xl bg-stone-100/70 p-1 border border-stone-200/70">
          {navLinks.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative px-3.5 py-1.5 text-sm font-medium rounded-lg transition-colors ${
                  isActive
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

        {/* Primary Magnetic CTA */}
        <div className="flex items-center gap-3">
          <MagneticAction
            href="#contact"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-yellow-400 to-amber-500 px-4 py-2 text-sm font-bold text-slate-950 shadow-sm shadow-amber-400/30 hover:brightness-105"
          >
            <span className="relative z-10">Contact Me</span>
            <ArrowUpRight className="relative z-10 h-4 w-4" />
          </MagneticAction>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-stone-200 bg-white text-slate-800"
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
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-yellow-400 to-amber-500 px-4 py-2.5 text-sm font-bold text-slate-950"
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
