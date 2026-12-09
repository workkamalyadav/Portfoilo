import { useRef, useState } from "react";
import {
  ArrowRight,
  Download,
  CheckCircle2,
  MapPin,
  GraduationCap,
  TrendingUp,
  GripHorizontal,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { portfolioData } from "../data/portfolioData";
import { EASE_OUT_QUART, SPRING_TAB } from "../lib/motionTokens";
import {
  MagneticAction,
  SplitWordReveal,
  TiltSpotlightCard,
} from "./MotionEffects";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const kpiTabs = [
  {
    id: "sla",
    label: "SLA Health",
    headline: "99.2%",
    delta: "+12.8% vs baseline",
    subtitle: "Regional On-Time Delivery & SLA Adherence",
    bars: [
      { period: "Q1", val: 86, display: "86%" },
      { period: "Q2", val: 92, display: "92%" },
      { period: "Q3", val: 97, display: "97%" },
      { period: "Q4", val: 99, display: "99.2%" },
    ],
    barColor: "bg-gradient-to-t from-amber-500 to-yellow-300",
    badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  {
    id: "cost",
    label: "Cost Savings",
    headline: "₹1.4 Cr",
    delta: "-21% unit cost",
    subtitle: "Annualized Vendor & Overhead Savings",
    bars: [
      { period: "Q1", val: 38, display: "₹0.2Cr" },
      { period: "Q2", val: 62, display: "₹0.5Cr" },
      { period: "Q3", val: 84, display: "₹1.0Cr" },
      { period: "Q4", val: 100, display: "₹1.4Cr" },
    ],
    barColor: "bg-gradient-to-t from-emerald-500 to-teal-400",
    badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  {
    id: "team",
    label: "Team Ramp-Up",
    headline: "11 Days",
    delta: "60% faster onboarding",
    subtitle: "Time-to-Productivity Across 45+ Floor Staff",
    bars: [
      { period: "Before", val: 95, display: "28d" },
      { period: "Pilot", val: 72, display: "19d" },
      { period: "Rollout", val: 52, display: "14d" },
      { period: "Current", val: 39, display: "11d" },
    ],
    barColor: "bg-gradient-to-t from-orange-500 to-amber-300",
    badgeClass: "bg-amber-50 text-amber-800 border-amber-200",
  },
];

export default function Hero({ ready = true }) {
  const { personal } = portfolioData;
  const [activeTab, setActiveTab] = useState(0);
  const current = kpiTabs[activeTab];
  const heroRef = useRef(null);
  const orbitRef = useRef(null);
  const networkRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        // Multi-speed scroll parallax across hero layers
        gsap.to(".hero-parallax-text", {
          yPercent: -8,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.7,
          },
        });

        gsap.to(".hero-parallax-card", {
          yPercent: -14,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.7,
          },
        });

        gsap.to(".hero-bg-parallax", {
          yPercent: 6,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.8,
          },
        });
      });
    },
    { scope: heroRef }
  );

  const handleHeroPointer = (e) => {
    if (window.matchMedia("(pointer: coarse), (prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width;
    const relY = (e.clientY - rect.top) / rect.height;

    e.currentTarget.style.setProperty("--hx", `${(relX * 100).toFixed(1)}%`);
    e.currentTarget.style.setProperty("--hy", `${(relY * 100).toFixed(1)}%`);

    if (orbitRef.current) {
      const dx = (relX - 0.5) * -14;
      const dy = (relY - 0.5) * -10;
      orbitRef.current.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
    }

    if (networkRef.current) {
      const nx = (relX - 0.5) * -28;
      const ny = (relY - 0.5) * -20;
      networkRef.current.style.transform = `translate3d(${nx}px, ${ny}px, 0)`;
    }
  };

  return (
    <section
      id="top"
      ref={heroRef}
      onMouseMove={handleHeroPointer}
      className="sunlit-hero-bg relative overflow-x-clip pt-24 pb-12 sm:pt-28 sm:pb-14 px-4 sm:px-6 border-b border-amber-200/50"
    >
      {/* Clean Sunlit World-Map Watermark + Animated Route Network + Cursor Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div
          ref={orbitRef}
          style={{ transition: "transform 500ms cubic-bezier(0.22, 1, 0.36, 1)" }}
          className="hero-bg-parallax absolute -inset-5"
        >
          <img
            src="/hero-bg.jpg"
            alt=""
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover object-right sm:object-center opacity-95 select-none"
          />
        </div>

        {/* Interactive Cursor-Following Warm Sunlit Spotlight */}
        <div
          className="hidden md:block absolute inset-0 transition-opacity duration-300"
          style={{
            background:
              "radial-gradient(540px circle at var(--hx, 68%) var(--hy, 38%), rgba(250, 204, 21, 0.16), transparent 68%)",
          }}
        />

        {/* Multi-Depth Animated Operations Network Arcs & Hub Beacons */}
        <div
          ref={networkRef}
          style={{ transition: "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)" }}
          className="hidden md:block absolute inset-0"
        >
          <svg
            viewBox="0 0 1200 620"
            preserveAspectRatio="xMidYMid slice"
            className="h-full w-full opacity-75"
          >
            {/* Animated dashed operational routes across hubs */}
            <motion.path
              d="M 650 320 Q 790 190 955 250"
              fill="none"
              stroke="rgba(245, 158, 11, 0.36)"
              strokeWidth="1.6"
              strokeDasharray="6 8"
              animate={{ strokeDashoffset: [0, -56] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "linear" }}
            />
            <motion.path
              d="M 590 250 Q 750 140 900 290"
              fill="none"
              stroke="rgba(16, 185, 129, 0.32)"
              strokeWidth="1.4"
              strokeDasharray="5 9"
              animate={{ strokeDashoffset: [0, 56] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "linear" }}
            />
            <motion.path
              d="M 760 365 Q 920 275 1070 330"
              fill="none"
              stroke="rgba(245, 158, 11, 0.28)"
              strokeWidth="1.4"
              strokeDasharray="4 8"
              animate={{ strokeDashoffset: [0, -48] }}
              transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
            />

            {/* Pulsing Logistics / Ops Hub Beacons */}
            {[
              { cx: 650, cy: 320, color: "#10b981", delay: 0 },
              { cx: 795, cy: 232, color: "#f59e0b", delay: 0.7 },
              { cx: 955, cy: 250, color: "#10b981", delay: 1.4 },
              { cx: 1070, cy: 330, color: "#f59e0b", delay: 2.1 },
            ].map((hub, idx) => (
              <g key={`hub-${idx}`}>
                <motion.circle
                  cx={hub.cx}
                  cy={hub.cy}
                  r="14"
                  fill="none"
                  stroke={hub.color}
                  strokeWidth="1.2"
                  style={{ transformOrigin: `${hub.cx}px ${hub.cy}px` }}
                  animate={{ scale: [0.4, 1.8], opacity: [0.75, 0] }}
                  transition={{
                    duration: 2.8,
                    delay: hub.delay,
                    repeat: Infinity,
                    ease: "easeOut",
                  }}
                />
                <circle cx={hub.cx} cy={hub.cy} r="3.5" fill={hub.color} fillOpacity="0.8" />
              </g>
            ))}
          </svg>
        </div>

        {/* Soft Ambient Light Breathing & Seamless Edge Blending (Zero blur-filter repaint overhead) */}
        <div
          className="animate-hero-drift-a absolute -top-20 right-[4%] h-96 w-96 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(252, 211, 77, 0.22) 0%, transparent 70%)",
          }}
        />
        <div
          className="animate-hero-drift-b absolute -bottom-16 left-[2%] h-80 w-80 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(110, 231, 183, 0.18) 0%, transparent 70%)",
          }}
        />
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white/75 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column: Cinematic Word-by-Word Typography & Magnetic CTAs */}
          <div className="hero-parallax-text lg:col-span-7 space-y-5">
            <div>
              <h1 className="font-heading text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-tight leading-[1.08] text-slate-900">
                <SplitWordReveal
                  text={personal.heroHeadlineStart}
                  accentText={personal.heroHeadlineAccent}
                  accentClassName="animated-gradient-text bg-gradient-to-r from-amber-500 via-orange-500 to-emerald-600 bg-clip-text text-transparent"
                  ready={ready}
                />
              </h1>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.36, delay: 0.12, ease: EASE_OUT_QUART }}
              className="max-w-xl text-base sm:text-lg text-slate-600 leading-relaxed"
            >
              {personal.heroSubheadline}
            </motion.p>

            {/* Primary Magnetic Actions */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.36, delay: 0.16, ease: EASE_OUT_QUART }}
              className="flex flex-wrap items-center gap-3.5 pt-1"
            >
              <MagneticAction
                href="#work"
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-yellow-400 to-amber-500 px-6 py-3.5 text-sm sm:text-base font-bold text-slate-950 shadow-md shadow-amber-400/30 hover:brightness-105"
              >
                <span className="relative z-10">View Key Initiatives</span>
                <ArrowRight className="relative z-10 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </MagneticAction>

              <MagneticAction
                href={personal.resumeUrl}
                strength={0.18}
                className="inline-flex items-center gap-2 rounded-xl border border-stone-200 bg-white px-5 py-3.5 text-sm sm:text-base font-semibold text-slate-800 shadow-xs hover:border-amber-300 hover:bg-amber-50/50"
              >
                <Download className="relative z-10 h-4 w-4 text-emerald-600" />
                <span className="relative z-10">Request Resume</span>
              </MagneticAction>
            </motion.div>

            {/* Bright KPI Strip with Staggered Clip Reveal */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              {personal.stats.map((stat, idx) => {
                const topColors = [
                  "border-t-yellow-400",
                  "border-t-emerald-500",
                  "border-t-amber-500",
                  "border-t-sky-500",
                ];
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 16, clipPath: "inset(0 0 100% 0)" }}
                    animate={
                      ready
                        ? { opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" }
                        : { opacity: 0, y: 16, clipPath: "inset(0 0 100% 0)" }
                    }
                    transition={{
                      duration: 0.34,
                      delay: 0.18 + idx * 0.035,
                      ease: EASE_OUT_QUART,
                    }}
                    whileHover={{ y: -3, scale: 1.02 }}
                    className={`positive-card positive-card-hover rounded-xl border-t-4 ${
                      topColors[idx % topColors.length]
                    } px-4 py-3.5 cursor-default`}
                  >
                    <div className="tabular-nums font-heading text-2xl font-extrabold text-slate-900">
                      {stat.value}
                    </div>
                    <div className="text-xs font-medium text-slate-500 mt-0.5">
                      {stat.label}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Operations Scorecard + Movable Draggable KPI Chips */}
          <div className="hero-parallax-card lg:col-span-5 relative">
            {/* Draggable Floating Chip 1 (Top-Right) */}
            <motion.div
              drag
              dragConstraints={heroRef}
              dragElastic={0.18}
              whileHover={{ scale: 1.05 }}
              whileDrag={{ scale: 1.08, boxShadow: "0 18px 36px -8px rgba(16, 185, 129, 0.25)" }}
              initial={{ opacity: 0, y: 12 }}
              animate={
                ready
                  ? { opacity: 1, y: [0, -5, 0] }
                  : { opacity: 0, y: 12 }
              }
              transition={{
                opacity: { duration: 0.35, delay: 0.28 },
                y: { duration: 4.2, repeat: Infinity, ease: "easeInOut", delay: 0.3 },
              }}
              title="Drag to move"
              className="hidden lg:flex absolute -top-4 -right-3 z-20 items-center gap-2 rounded-full bg-white/95 backdrop-blur-sm border border-emerald-200 px-3.5 py-1.5 shadow-lg shadow-emerald-500/10 cursor-grab active:cursor-grabbing select-none"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="tabular-nums text-xs font-bold text-slate-900">
                99.2% SLA Live
              </span>
              <GripHorizontal className="h-3.5 w-3.5 text-slate-400" />
            </motion.div>

            {/* Draggable Floating Chip 2 (Bottom-Left) */}
            <motion.div
              drag
              dragConstraints={heroRef}
              dragElastic={0.18}
              whileHover={{ scale: 1.05 }}
              whileDrag={{ scale: 1.08, boxShadow: "0 18px 36px -8px rgba(245, 158, 11, 0.28)" }}
              initial={{ opacity: 0, y: 12 }}
              animate={
                ready
                  ? { opacity: 1, y: [0, 5, 0] }
                  : { opacity: 0, y: 12 }
              }
              transition={{
                opacity: { duration: 0.35, delay: 0.34 },
                y: { duration: 4.8, repeat: Infinity, ease: "easeInOut", delay: 0.45 },
              }}
              title="Drag to move"
              className="hidden lg:flex absolute -bottom-4 -left-4 z-20 items-center gap-2 rounded-full bg-white/95 backdrop-blur-sm border border-amber-300 px-3.5 py-1.5 shadow-lg shadow-amber-500/15 cursor-grab active:cursor-grabbing select-none"
            >
              <Zap className="h-3.5 w-3.5 text-amber-600" />
              <span className="tabular-nums text-xs font-bold text-slate-900">
                34% Faster TAT
              </span>
              <GripHorizontal className="h-3.5 w-3.5 text-slate-400" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{ duration: 0.42, delay: 0.08, ease: EASE_OUT_QUART }}
            >
            <TiltSpotlightCard
              maxTilt={3.5}
              spotlightColor="rgba(250, 204, 21, 0.16)"
              className="positive-card rounded-2xl p-6"
            >
              {/* Header */}
              <div className="flex items-center justify-between gap-4 pb-3.5 border-b border-stone-100">
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-amber-600">
                    Performance Overview
                  </div>
                  <h2 className="font-heading text-lg font-bold text-slate-900 mt-0.5">
                    Operations Scorecard
                  </h2>
                </div>
                <span className="shrink-0 whitespace-nowrap rounded-lg bg-amber-100/80 border border-amber-300/80 px-2.5 py-1 text-[11px] font-bold text-amber-900">
                  Verified Impact
                </span>
              </div>

              {/* Animated Shared-Layout 3-Tab Switcher */}
              <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-amber-50/70 p-1 border border-amber-200/60">
                {kpiTabs.map((tab, idx) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(idx)}
                    className={`relative rounded-lg py-2 px-2 text-xs font-semibold transition-colors cursor-pointer ${
                      activeTab === idx
                        ? "text-amber-900"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {activeTab === idx && (
                      <motion.span
                        layoutId="hero-scorecard-tab"
                        transition={SPRING_TAB}
                        className="absolute inset-0 rounded-lg bg-white shadow-xs border border-amber-200/80"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                ))}
              </div>

              {/* Active KPI Readout + GPU-Scaled Quarterly Bar Chart */}
              <div className="rounded-xl bg-gradient-to-br from-amber-50/60 via-white to-emerald-50/50 border border-stone-200/80 p-4 space-y-4">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: EASE_OUT_QUART }}
                    className="space-y-4"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="text-xs font-medium text-slate-500">
                          {current.subtitle}
                        </div>
                        <div className="tabular-nums font-heading text-3xl font-extrabold text-slate-900 mt-1">
                          {current.headline}
                        </div>
                      </div>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-semibold ${current.badgeClass}`}
                      >
                        <TrendingUp className="h-3 w-3" />
                        {current.delta}
                      </span>
                    </div>

                    {/* Bar Chart */}
                    <div className="grid grid-cols-4 gap-3 items-end h-24 pt-2">
                      {current.bars.map((bar, barIdx) => (
                        <div
                          key={bar.period}
                          className="flex flex-col items-center justify-end h-full gap-1.5"
                        >
                          <span className="tabular-nums text-[10px] font-bold text-slate-700">
                            {bar.display}
                          </span>
                          <div className="w-full flex-1 flex items-end bg-stone-100 rounded-lg overflow-hidden p-0.5">
                            <motion.div
                              initial={{ scaleY: 0 }}
                              animate={{ scaleY: 1 }}
                              transition={{
                                duration: 0.45,
                                delay: barIdx * 0.05,
                                ease: EASE_OUT_QUART,
                              }}
                              className={`w-full rounded-md origin-bottom ${current.barColor}`}
                              style={{ height: `${bar.val}%` }}
                            />
                          </div>
                          <span className="text-[10px] font-semibold text-slate-500">
                            {bar.period}
                          </span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Core Mandate Quick List */}
              <div className="grid grid-cols-2 gap-2.5">
                {personal.pillars.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="rounded-xl bg-stone-50/90 border border-stone-200/70 p-3 flex items-start gap-2"
                  >
                    <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span className="text-xs font-semibold text-slate-700 leading-snug">
                      {pillar.title}
                    </span>
                  </div>
                ))}
              </div>

              {/* Location & Education Footer */}
              <div className="pt-3 border-t border-stone-100 flex flex-col gap-1.5 text-xs font-medium text-slate-600">
                <div className="flex items-center gap-2">
                  <MapPin className="h-3.5 w-3.5 text-amber-600 shrink-0" />
                  <span>{personal.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <GraduationCap className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                  <span>{personal.education}</span>
                </div>
              </div>
            </TiltSpotlightCard>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
