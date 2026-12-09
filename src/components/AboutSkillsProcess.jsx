import { useRef, useState } from "react";
import {
  Briefcase,
  Globe2,
  MapPin,
  Quote,
  ClipboardCheck,
  Compass,
  Award,
  TrendingUp,
  Users,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  ShieldCheck,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { portfolioData } from "../data/portfolioData";
import {
  EASE_OUT_QUART,
  SPRING_TAB,
  VIEWPORT_ONCE,
  fadeUpItem,
  staggerContainer,
} from "../lib/motionTokens";
import {
  ScrollSectionReveal,
  SectionBridge,
  TiltSpotlightCard,
} from "./MotionEffects";
import ToolIcon from "./ToolIcons";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const pillarAccents = [
  {
    icon: ClipboardCheck,
    bar: "bg-gradient-to-r from-yellow-400 to-amber-500",
    iconBg: "bg-amber-50 text-amber-700 border-amber-200",
    badge: "text-amber-900 bg-amber-50 border border-amber-200/80",
    spotlight: "rgba(250, 204, 21, 0.16)",
  },
  {
    icon: TrendingUp,
    bar: "bg-gradient-to-r from-emerald-500 to-teal-400",
    iconBg: "bg-emerald-50 text-emerald-700 border-emerald-200",
    badge: "text-emerald-800 bg-emerald-50 border border-emerald-200/80",
    spotlight: "rgba(16, 185, 129, 0.14)",
  },
  {
    icon: Users,
    bar: "bg-gradient-to-r from-orange-400 to-amber-500",
    iconBg: "bg-orange-50 text-orange-700 border-orange-200",
    badge: "text-orange-800 bg-orange-50 border border-orange-200/80",
    spotlight: "rgba(249, 115, 22, 0.14)",
  },
];

const phaseColors = [
  "bg-amber-100/80 text-amber-900 border-amber-300",
  "bg-emerald-50 text-emerald-800 border-emerald-200",
  "bg-orange-50 text-orange-800 border-orange-200",
  "bg-sky-50 text-sky-800 border-sky-200",
];

export default function AboutSkillsProcess({ onOpenAdityaCenter }) {
  const {
    personal,
    experience,
    capabilityGroups,
    toolsStack,
    operatingSteps,
    testimonials,
  } = portfolioData;

  const [activeRoleIdx, setActiveRoleIdx] = useState(0);
  const [activeToolCat, setActiveToolCat] = useState("All");
  const activeRole = experience[activeRoleIdx] || experience[0];
  const toolCategories = ["All", "Operations & ERP", "Analytics & MIS", "Graphic Design"];
  const filteredTools =
    activeToolCat === "All"
      ? toolsStack
      : toolsStack.filter((t) => t.category === activeToolCat);

  const aboutRef = useRef(null);
  const processPinRef = useRef(null);
  const trackWrapperRef = useRef(null);
  const trackRef = useRef(null);
  const wavePathRef = useRef(null);

  // 1. Sticky About + GSAP Scroll-Drawn Career Spine
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".career-spine-fill",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: ".career-timeline-list",
              start: "top 75%",
              end: "bottom 65%",
              scrub: 0.6,
            },
          }
        );

        gsap.from(".career-milestone", {
          y: 10,
          autoAlpha: 0,
          duration: 0.34,
          stagger: 0.05,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".career-timeline-list",
            start: "top 95%",
            once: true,
          },
        });
      });
    },
    { scope: aboutRef }
  );

  // 2. Pinned Horizontal Operating Cadence + Scrubbed SVG Path Draw on Desktop (>= 1024px)
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const track = trackRef.current;
        const wrapper = trackWrapperRef.current;
        const wave = wavePathRef.current;
        if (!track || !wrapper) return;

        const getDistance = () =>
          Math.max(0, track.scrollWidth - wrapper.clientWidth);

        if (wave) {
          gsap.set(wave, { scaleX: 0 });
          gsap.to(wave, {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: processPinRef.current,
              start: "top top+=60",
              end: () => `+=${Math.max(320, getDistance())}`,
              scrub: 0.6,
            },
          });
        }

        gsap.to(track, {
          x: () => -getDistance(),
          ease: "none",
          scrollTrigger: {
            trigger: processPinRef.current,
            pin: true,
            scrub: 0.35,
            start: "top top+=60",
            end: () => `+=${Math.max(320, getDistance())}`,
            invalidateOnRefresh: true,
          },
        });
      });
    },
    { scope: processPinRef }
  );

  return (
    <>
      {/* ABOUT & INTERACTIVE MASTER-DETAIL EXPERIENCE */}
      <section
        id="about"
        ref={aboutRef}
        className="bg-white py-12 sm:py-14 px-4 sm:px-6 border-b border-amber-200/50"
      >
        <ScrollSectionReveal className="mx-auto max-w-6xl space-y-6">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.45, ease: EASE_OUT_QUART }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-4"
          >
            <div className="space-y-2 max-w-2xl">
              <span className="inline-block rounded-full bg-amber-100/80 border border-amber-300/80 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-900">
                Experience &amp; Background
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
                Leadership Journey &amp; Operational Scope
              </h2>
            </div>
            <span className="text-xs font-semibold text-slate-500">
              Select a role to inspect impact &amp; scope
            </span>
          </motion.div>

          {/* Compact Executive Summary & Credentials Strip */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.45, ease: EASE_OUT_QUART }}
            className="positive-card rounded-2xl p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center"
          >
            <div className="lg:col-span-7 space-y-1.5">
              <h3 className="font-heading text-lg sm:text-xl font-bold text-slate-900">
                {personal.aboutTitle}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {personal.aboutParagraphs[0]}
              </p>
            </div>

            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-2">
              <div className="rounded-xl bg-amber-50/70 border border-amber-200/70 px-3 py-2 flex items-center gap-2.5 text-xs">
                <MapPin className="h-3.5 w-3.5 text-amber-600 shrink-0" />
                <span className="font-semibold text-slate-800 truncate">
                  {personal.location}
                </span>
              </div>
              <div className="rounded-xl bg-emerald-50/60 border border-emerald-200/70 px-3 py-2 flex items-center gap-2.5 text-xs">
                <Award className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                <span className="font-semibold text-slate-800 truncate">
                  {personal.education}
                </span>
              </div>
              <div className="rounded-xl bg-stone-50 border border-stone-200/80 px-3 py-2 flex items-center gap-2.5 text-xs">
                <Globe2 className="h-3.5 w-3.5 text-orange-500 shrink-0" />
                <span className="font-semibold text-slate-800 truncate">
                  {personal.languages.join(" · ")} · 6+ Years in Ops
                </span>
              </div>
            </div>
          </motion.div>

          {/* Balanced Master-Detail Experience Workspace */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left Column: Interactive Role Timeline Selector */}
            <div className="lg:col-span-5 h-full positive-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-4">
              <div className="flex items-center justify-between pb-3 border-b border-stone-100">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700">
                  <Briefcase className="h-4 w-4" />
                  Career Timeline
                </span>
                <span className="text-xs font-semibold text-slate-500">
                  Career Progression
                </span>
              </div>

              <div className="career-timeline-list relative flex-1 flex flex-col justify-between gap-3">
                {/* Scroll-Drawn Golden-Emerald Spine (center at x=6px) */}
                <div
                  aria-hidden="true"
                  className="absolute left-[5px] top-5 bottom-5 w-[2px] bg-stone-200 rounded-full"
                />
                <div
                  aria-hidden="true"
                  className="career-spine-fill absolute left-[5px] top-5 bottom-5 w-[2px] origin-top bg-gradient-to-b from-yellow-400 via-amber-500 to-emerald-500 rounded-full"
                />

                {experience.map((item, idx) => {
                  const isActive = activeRoleIdx === idx;
                  return (
                    <button
                      key={item.period}
                      type="button"
                      onClick={() => setActiveRoleIdx(idx)}
                      className="career-milestone relative pl-7 w-full text-left cursor-pointer group"
                    >
                      <span
                        className={`absolute left-0 top-1/2 -translate-y-1/2 h-3 w-3 rounded-full ring-4 ring-white transition-colors ${
                          isActive
                            ? "bg-amber-500 scale-110"
                            : "bg-stone-300 group-hover:bg-emerald-500"
                        }`}
                      />

                      <div
                        className={`relative rounded-xl border p-4 transition-colors ${
                          isActive
                            ? "border-amber-300 bg-amber-50/70"
                            : "border-stone-200/80 bg-stone-50/60 hover:bg-white hover:border-stone-300"
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="exp-active-role"
                            transition={SPRING_TAB}
                            className="absolute inset-0 rounded-xl border-2 border-amber-400/70 pointer-events-none"
                          />
                        )}

                        <div className="relative z-10 flex items-center justify-between gap-3">
                          <div className="min-w-0 space-y-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-heading text-sm sm:text-base font-bold text-slate-900 truncate">
                                {item.role}
                              </span>
                              {item.isCurrent && (
                                <span className="rounded-full bg-emerald-100 border border-emerald-200 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-800">
                                  Current
                                </span>
                              )}
                            </div>
                            <div className="text-xs font-medium text-slate-600 truncate">
                              {item.company} · {item.location}
                            </div>
                            <div className="tabular-nums text-[11px] font-semibold text-amber-800">
                              {item.period}
                            </div>
                          </div>

                          <ChevronRight
                            className={`h-4 w-4 shrink-0 transition-transform ${
                              isActive
                                ? "text-amber-700 translate-x-0.5"
                                : "text-slate-400 group-hover:text-slate-700"
                            }`}
                          />
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Active Role Spotlight & Impact Panel */}
            <div className="lg:col-span-7 h-full positive-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeRole.period}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.15, ease: EASE_OUT_QUART }}
                  className="h-full flex flex-col justify-between gap-5"
                >
                  <div className="space-y-4">
                    {/* Header */}
                    <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-stone-100">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-heading text-xl sm:text-2xl font-extrabold text-slate-900">
                            {activeRole.role}
                          </h3>
                          {activeRole.isCurrent && (
                            <span className="rounded-full bg-emerald-100 border border-emerald-200 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-800">
                              Current Role
                            </span>
                          )}
                        </div>
                        <p className="text-sm font-semibold text-amber-700 mt-0.5">
                          {activeRole.company} · {activeRole.location}
                        </p>
                      </div>

                      <span className="tabular-nums rounded-lg bg-amber-50 border border-amber-200/80 px-3 py-1.5 text-xs font-bold text-amber-900 shrink-0">
                        {activeRole.period}
                      </span>
                    </div>

                    {/* Role Summary */}
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {activeRole.roleSummary}
                    </p>

                    {/* 3-Box Role KPI Strip */}
                    <div className="grid grid-cols-3 gap-3">
                      {activeRole.metrics.map((m, mIdx) => (
                        <div
                          key={m.label}
                          className={`rounded-xl border px-3.5 py-3 ${
                            mIdx === 0
                              ? "bg-amber-50/70 border-amber-200/80"
                              : mIdx === 1
                              ? "bg-emerald-50/60 border-emerald-200/80"
                              : "bg-stone-50 border-stone-200/80"
                          }`}
                        >
                          <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                            {m.label}
                          </div>
                          <div className="tabular-nums font-heading text-base sm:text-lg font-extrabold text-slate-900 mt-0.5">
                            {m.value}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Key Achievements */}
                    <div className="space-y-2.5 pt-1">
                      <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        Key Responsibilities &amp; Outcomes
                      </div>
                      <ul className="space-y-2 text-sm text-slate-700 leading-relaxed">
                        {activeRole.highlights.map((bullet) => (
                          <li key={bullet} className="flex items-start gap-2.5">
                            <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    {/* Verified Registration & Live Public Links */}
                    {activeRole.verification && (
                      <div className="rounded-xl border border-emerald-200/85 bg-emerald-50/55 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
                        <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-900 tabular-nums">
                          <ShieldCheck className="h-4 w-4 text-emerald-600 shrink-0" />
                          <span>{activeRole.verification.credentialLabel}</span>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          {activeRole.verification.detailRoute && onOpenAdityaCenter && (
                            <button
                              type="button"
                              onClick={onOpenAdityaCenter}
                              className="inline-flex items-center gap-1 rounded-lg bg-gradient-to-r from-yellow-400 to-amber-500 px-3 py-1 text-[11px] font-bold text-slate-950 shadow-2xs hover:brightness-105 transition-all cursor-pointer"
                            >
                              <span>View Full Page</span>
                              <ChevronRight className="h-3.5 w-3.5" />
                            </button>
                          )}
                          {activeRole.verification.links.map((ext) => (
                            <a
                              key={ext.label}
                              href={ext.url}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 rounded-lg border border-amber-300/80 bg-white px-2.5 py-1 text-[11px] font-bold text-amber-900 hover:bg-amber-50 transition-colors"
                            >
                              <span>{ext.label}</span>
                              <ExternalLink className="h-3 w-3 text-amber-600" />
                            </a>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Focus Tags Footer */}
                  <div className="pt-4 border-t border-stone-100 flex flex-wrap items-center gap-2">
                    <span className="text-[11px] font-semibold text-slate-500 mr-1">
                      Focus Areas:
                    </span>
                    {activeRole.focusTags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg bg-stone-50 border border-stone-200 px-2.5 py-1 text-xs font-semibold text-slate-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </ScrollSectionReveal>
      </section>

      <SectionBridge tone="amber" />

      {/* CORE COMPETENCIES WITH 3D TILT SPOTLIGHT */}
      <section
        id="skills"
        className="sunlit-band-bg overflow-x-clip py-12 sm:py-14 px-4 sm:px-6 border-b border-amber-200/50"
      >
        <ScrollSectionReveal className="mx-auto max-w-6xl space-y-7">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.45, ease: EASE_OUT_QUART }}
            className="space-y-2 max-w-2xl"
          >
            <span className="inline-block rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-700">
              Core Competencies
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
              Operational, Financial &amp; People Leadership
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Practical management capabilities developed across live floor
              operations, stakeholder reviews, and quarterly budget cycles.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer(0.08, 0.04)}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {capabilityGroups.map((group, idx) => {
              const accent = pillarAccents[idx % pillarAccents.length];
              const Icon = accent.icon;
              return (
                <motion.div key={group.title} variants={fadeUpItem}>
                  <TiltSpotlightCard
                    maxTilt={3.5}
                    spotlightColor={accent.spotlight}
                    className="h-full positive-card positive-card-hover rounded-2xl overflow-hidden flex flex-col"
                  >
                    <div className={`h-1.5 w-full ${accent.bar}`} />
                    <div className="p-6 space-y-5 flex-1">
                      <div className="flex items-start gap-3 pb-3.5 border-b border-stone-100 min-h-[4.25rem]">
                        <div
                          className={`h-10 w-10 rounded-xl border flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105 ${accent.iconBg}`}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <h3 className="font-heading text-lg font-bold text-slate-900">
                            {group.title}
                          </h3>
                          <p className="text-xs text-slate-500 mt-0.5">
                            {group.subtitle}
                          </p>
                        </div>
                      </div>

                      <div className="space-y-2.5">
                        {group.items.map((item) => (
                          <div
                            key={item.name}
                            className="flex items-center justify-between gap-2 rounded-lg bg-stone-50/90 border border-stone-200/70 px-3.5 py-2.5 transition-transform duration-200 hover:translate-x-1"
                          >
                            <span className="text-sm font-medium text-slate-800">
                              {item.name}
                            </span>
                            <span
                              className={`rounded-md px-2 py-0.5 text-[10px] font-bold shrink-0 ${accent.badge}`}
                            >
                              {item.level}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </TiltSpotlightCard>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Interactive Tools & Software Stack */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.45, ease: EASE_OUT_QUART }}
            className="positive-card rounded-2xl p-6 sm:p-7 space-y-6"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-stone-100">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
                  Tools &amp; Platforms
                </span>
                <h3 className="font-heading text-xl sm:text-2xl font-bold text-slate-900 mt-0.5">
                  Software Stack Across Operations &amp; Design
                </h3>
              </div>

              <div
                role="tablist"
                aria-label="Tools categories"
                className="flex flex-wrap gap-1.5 rounded-xl border border-stone-200 bg-stone-50/70 p-1"
              >
                {toolCategories.map((cat) => {
                  const isActive = activeToolCat === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveToolCat(cat)}
                      className={`relative rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                        isActive
                          ? "text-slate-950 font-bold"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="tools-filter-pill"
                          transition={SPRING_TAB}
                          className="absolute inset-0 rounded-lg bg-gradient-to-r from-yellow-400 to-amber-500 shadow-xs"
                        />
                      )}
                      <span className="relative z-10">{cat}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              <AnimatePresence mode="popLayout">
                {filteredTools.map((tool) => (
                  <motion.div
                    key={tool.name}
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.16, ease: EASE_OUT_QUART }}
                    className="group rounded-xl border border-stone-200/80 bg-stone-50/60 p-3.5 flex items-start gap-3 hover:bg-white hover:border-amber-300/80 transition-colors"
                  >
                    <span
                      className="h-11 w-11 rounded-xl border border-stone-200/80 bg-white shadow-2xs flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105"
                    >
                      <ToolIcon name={tool.name} />
                    </span>

                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex items-center justify-between gap-1.5">
                        <span className="font-heading text-sm font-bold text-slate-900 truncate">
                          {tool.name}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 truncate">
                        {tool.useCase}
                      </p>
                      <span className="inline-block rounded-md bg-white border border-stone-200 px-2 py-0.5 text-[10px] font-semibold text-amber-800">
                        {tool.level}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </motion.div>
        </ScrollSectionReveal>
      </section>

      <SectionBridge tone="emerald" />

      {/* PINNED HORIZONTAL OPERATING CADENCE + ENDORSEMENTS */}
      <section
        id="process"
        className="sunlit-hero-bg overflow-x-clip border-b border-amber-200/50"
      >
        {/* Pinned Storytelling Cadence Band */}
        <div
          ref={processPinRef}
          className="py-12 lg:py-14 px-4 sm:px-6"
        >
          <div className="mx-auto max-w-6xl space-y-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100/80 border border-amber-300/80 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-900">
                  <Compass className="h-3.5 w-3.5" />
                  Operating Cadence
                </span>
                <h2 className="font-heading text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
                  How I Stabilize &amp; Scale Operations
                </h2>
              </div>

              <span className="hidden lg:inline-block text-xs font-semibold text-amber-800 bg-amber-50 border border-amber-200 rounded-full px-3.5 py-1.5">
                Scroll to step through phases →
              </span>
            </div>

            {/* Clean Straight Horizontal Step Track (Desktop) */}
            <div className="hidden lg:block relative h-[3px] w-full rounded-full bg-stone-200 overflow-hidden">
              <div
                ref={wavePathRef}
                className="h-full w-full origin-left rounded-full bg-gradient-to-r from-yellow-400 via-amber-500 to-emerald-500"
              />
            </div>

            {/* Horizontal Track on Desktop / Responsive Grid on Tablet & Mobile */}
            <div ref={trackWrapperRef} className="lg:overflow-hidden">
              <div
                ref={trackRef}
                className="grid grid-cols-1 sm:grid-cols-2 gap-5 lg:flex lg:flex-nowrap lg:gap-6 lg:w-max"
              >
                {operatingSteps.map((step, idx) => (
                  <div
                    key={step.step}
                    className="positive-card positive-card-hover rounded-2xl p-6 sm:p-7 space-y-4 lg:w-[22.5rem] lg:shrink-0"
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`tabular-nums text-xs font-bold rounded-lg border px-2.5 py-1 inline-block ${phaseColors[idx % phaseColors.length]
                          }`}
                      >
                        Phase {step.step}
                      </span>
                      <span className="font-heading text-3xl font-extrabold text-stone-200 select-none">
                        {step.step}
                      </span>
                    </div>
                    <h3 className="font-heading text-xl font-bold text-slate-900">
                      {step.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Stakeholder Endorsements */}
        <ScrollSectionReveal className="mx-auto max-w-6xl px-4 sm:px-6 pb-12 sm:pb-14">
          <motion.div
            variants={staggerContainer(0.08, 0.04)}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {testimonials.map((t, idx) => (
              <motion.div key={t.author} variants={fadeUpItem}>
                <TiltSpotlightCard
                  maxTilt={3}
                  spotlightColor={
                    idx === 0
                      ? "rgba(250, 204, 21, 0.14)"
                      : "rgba(16, 185, 129, 0.14)"
                  }
                  className={`h-full positive-card rounded-2xl p-6 sm:p-7 ${idx === 0
                      ? "bg-gradient-to-br from-amber-50/70 to-white"
                      : "bg-gradient-to-br from-emerald-50/60 to-white"
                    }`}
                >
                  <blockquote className="space-y-4">
                    <Quote
                      className={`h-6 w-6 ${idx === 0 ? "text-amber-500" : "text-emerald-500"
                        }`}
                    />
                    <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                    <footer className="pt-3 border-t border-stone-200/80">
                      <div className="font-heading text-sm font-bold text-slate-900">
                        {t.author}
                      </div>
                      <div className="text-xs font-semibold text-amber-700">
                        {t.title}
                      </div>
                    </footer>
                  </blockquote>
                </TiltSpotlightCard>
              </motion.div>
            ))}
          </motion.div>
        </ScrollSectionReveal>
      </section>
    </>
  );
}
