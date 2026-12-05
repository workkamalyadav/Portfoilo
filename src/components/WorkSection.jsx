import { useState, useEffect, useRef } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Check,
  Target,
  TrendingUp,
  Users,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { portfolioData } from "../data/portfolioData";
import { useLenis } from "../lib/lenisContext";
import { EASE_OUT_QUART, SPRING_TAB, VIEWPORT_ONCE } from "../lib/motionTokens";
import { ScrollSectionReveal, TiltSpotlightCard } from "./MotionEffects";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const categories = ["All", "Process & SOPs", "Vendor & Cost", "Team & Scale"];

const categoryStyles = {
  "Process & SOPs": {
    badge: "bg-amber-50 text-amber-900 border-amber-300/80",
    bar: "bg-gradient-to-r from-yellow-400 to-amber-500",
    accentBorder: "border-t-yellow-400",
    metricText: "text-amber-700",
    dot: "bg-amber-500",
    spotlight: "rgba(250, 204, 21, 0.14)",
  },
  "Vendor & Cost": {
    badge: "bg-emerald-50 text-emerald-800 border-emerald-200",
    bar: "bg-gradient-to-r from-emerald-500 to-teal-400",
    accentBorder: "border-t-emerald-500",
    metricText: "text-emerald-700",
    dot: "bg-emerald-500",
    spotlight: "rgba(16, 185, 129, 0.12)",
  },
  "Team & Scale": {
    badge: "bg-orange-50 text-orange-800 border-orange-200",
    bar: "bg-gradient-to-r from-orange-400 to-amber-500",
    accentBorder: "border-t-orange-400",
    metricText: "text-orange-700",
    dot: "bg-orange-500",
    spotlight: "rgba(249, 115, 22, 0.12)",
  },
};

function MetricDeltaBar({ item, style, animateOnMount = false }) {
  return (
    <div className="rounded-xl bg-stone-50/90 border border-stone-200/80 p-3.5 space-y-2">
      <div className="flex items-center justify-between text-xs tabular-nums gap-2">
        <span className="text-slate-500 font-medium">
          {item.beforeMetric.label}:{" "}
          <strong className="text-slate-800">{item.beforeMetric.value}</strong>
        </span>
        <span className={`font-semibold ${style.metricText}`}>
          {item.afterMetric.label}: <strong>{item.afterMetric.value}</strong>
        </span>
      </div>
      <div className="h-2 w-full rounded-full bg-stone-200/80 overflow-hidden">
        <motion.div
          initial={{ scaleX: 0 }}
          {...(animateOnMount
            ? { animate: { scaleX: 1 } }
            : { whileInView: { scaleX: 1 }, viewport: VIEWPORT_ONCE })}
          transition={{ duration: 0.6, ease: EASE_OUT_QUART }}
          className={`h-full rounded-full origin-left ${style.bar}`}
          style={{ width: `${item.progressPercent}%` }}
        />
      </div>
    </div>
  );
}

export default function WorkSection() {
  const { initiatives } = portfolioData;
  const [activeCategory, setActiveCategory] = useState("All");
  const [drawerItemId, setDrawerItemId] = useState(null);
  const sectionRef = useRef(null);
  const { stop, start } = useLenis();

  const filtered =
    activeCategory === "All"
      ? initiatives
      : initiatives.filter((item) => item.category === activeCategory);

  const activeIdx = drawerItemId
    ? filtered.findIndex((item) => item.id === drawerItemId)
    : -1;
  const drawerItem = activeIdx >= 0 ? filtered[activeIdx] : null;
  const drawerStyle =
    categoryStyles[drawerItem?.category] || categoryStyles["Process & SOPs"];

  const stepDrawer = (delta) => {
    if (filtered.length <= 1 || activeIdx < 0) return;
    const nextIdx = (activeIdx + delta + filtered.length) % filtered.length;
    setDrawerItemId(filtered[nextIdx].id);
  };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".work-header-reveal", {
          clipPath: "inset(0 0 100% 0)",
          y: 20,
          autoAlpha: 0,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
        });
      });
    },
    { scope: sectionRef }
  );

  useEffect(() => {
    const onKeyDown = (e) => {
      if (!drawerItemId) return;
      if (e.key === "Escape") setDrawerItemId(null);
      if (e.key === "ArrowRight" && filtered.length > 1) {
        const idx = filtered.findIndex((i) => i.id === drawerItemId);
        if (idx >= 0) {
          setDrawerItemId(filtered[(idx + 1) % filtered.length].id);
        }
      }
      if (e.key === "ArrowLeft" && filtered.length > 1) {
        const idx = filtered.findIndex((i) => i.id === drawerItemId);
        if (idx >= 0) {
          setDrawerItemId(
            filtered[(idx - 1 + filtered.length) % filtered.length].id
          );
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [drawerItemId, filtered]);

  useEffect(() => {
    if (drawerItem) {
      stop();
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prevOverflow;
        start();
      };
    }
  }, [drawerItem, stop, start]);

  const openCardKeyHandler = (e, id) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setDrawerItemId(id);
    }
  };

  const isSingleResult = filtered.length === 1;

  return (
    <section
      id="work"
      ref={sectionRef}
      className="sunlit-band-bg overflow-x-clip py-12 sm:py-14 px-4 sm:px-6 border-b border-amber-200/50"
    >
      <ScrollSectionReveal className="mx-auto max-w-6xl space-y-6">
        {/* Section Heading + Smart Category Filter Pills */}
        <div className="work-header-reveal flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div className="space-y-2">
            <span className="inline-block rounded-full bg-amber-100/80 border border-amber-300/80 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-900">
              Operational Track Record
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
              Key Initiatives &amp; Business Impact
            </h2>
            <p className="max-w-xl text-sm sm:text-base text-slate-600">
              Scan core before-and-after operational outcomes at a glance, or click
              any initiative to slide open its full execution dossier.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Initiative categories"
            className="flex flex-wrap gap-1.5 rounded-xl border border-stone-200 bg-white p-1.5 shadow-xs self-start lg:self-auto"
          >
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              const count =
                cat === "All"
                  ? initiatives.length
                  : initiatives.filter((i) => i.category === cat).length;

              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat)}
                  className={`relative rounded-lg px-3 py-1.5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap ${isActive
                    ? "text-slate-950 font-bold"
                    : "text-slate-600 hover:text-slate-900"
                    }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="work-filter-pill"
                      transition={SPRING_TAB}
                      className="absolute inset-0 rounded-lg bg-gradient-to-r from-yellow-400 to-amber-500 shadow-xs"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                  <span
                    className={`relative z-10 tabular-nums text-[11px] rounded-md px-1.5 py-0.5 ${isActive
                      ? "bg-white/45 text-slate-950"
                      : "bg-stone-100 text-slate-500"
                      }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Adaptive Smart Initiative Cards Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((item, idx) => {
              const style =
                categoryStyles[item.category] || categoryStyles["Process & SOPs"];
              const num = String(idx + 1).padStart(2, "0");

              return (
                <motion.div
                  key={item.id}
                  layout="position"
                  initial={{ opacity: 0, y: 16, scale: 0.985 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{
                    duration: 0.34,
                    delay: Math.min(idx, 3) * 0.04,
                    ease: EASE_OUT_QUART,
                  }}
                  className={isSingleResult ? "md:col-span-2" : ""}
                >
                  <TiltSpotlightCard
                    role="button"
                    tabIndex={0}
                    maxTilt={3.5}
                    spotlightColor={style.spotlight}
                    onClick={() => setDrawerItemId(item.id)}
                    onKeyDown={(e) => openCardKeyHandler(e, item.id)}
                    className={`h-full positive-card positive-card-hover rounded-2xl border-t-4 ${style.accentBorder} p-5 sm:p-6 cursor-pointer flex flex-col justify-between gap-4`}
                  >
                    <div
                      className={
                        isSingleResult
                          ? "grid grid-cols-1 lg:grid-cols-12 gap-5 items-center"
                          : "space-y-4"
                      }
                    >
                      {/* Main Overview */}
                      <div
                        className={
                          isSingleResult ? "lg:col-span-7 space-y-3" : "space-y-3"
                        }
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="tabular-nums text-xs font-extrabold text-amber-700">
                              {num}
                            </span>
                            <span
                              className={`rounded-md border px-2.5 py-0.5 text-[11px] font-semibold ${style.badge}`}
                            >
                              {item.category}
                            </span>
                          </div>
                          <span className="tabular-nums text-xs font-medium text-slate-500">
                            {item.year} · {item.scope}
                          </span>
                        </div>

                        <div className="space-y-1.5">
                          <h3 className="font-heading text-lg sm:text-xl font-bold text-slate-900 group-hover:text-amber-800 transition-colors leading-snug">
                            {item.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                            {item.summary}
                          </p>
                        </div>
                      </div>

                      {/* Metric Delta & Top Verified Outcome */}
                      <div
                        className={
                          isSingleResult ? "lg:col-span-5 space-y-3" : "space-y-3"
                        }
                      >
                        <MetricDeltaBar item={item} style={style} />

                        <div className="flex items-start gap-2 rounded-lg bg-emerald-50/60 border border-emerald-200/70 px-3 py-2 text-xs text-slate-700">
                          <Check className="h-3.5 w-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span className="font-medium leading-snug">
                            {item.details.outcomes[0]}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Clean Card Footer */}
                    <div className="pt-3.5 border-t border-stone-100 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-50 border border-emerald-200 px-2.5 py-1 text-xs font-bold text-emerald-700 tabular-nums">
                          <TrendingUp className="h-3.5 w-3.5" />
                          {item.headlineMetric}
                        </span>
                        <span className="hidden sm:inline text-[11px] font-medium text-slate-500">
                          {item.tags.slice(0, 2).join(" · ")}
                        </span>
                      </div>

                      <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-700 group-hover:text-amber-800">
                        Inspect Dossier
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </TiltSpotlightCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </ScrollSectionReveal>

      {/* Slide-Over Executive Case Dossier Drawer */}
      <AnimatePresence>
        {drawerItem && (
          <motion.div
            key="dossier-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 flex justify-end bg-slate-900/45 backdrop-blur-xs"
            onClick={() => setDrawerItemId(null)}
          >
            <motion.aside
              key="dossier-panel"
              role="dialog"
              aria-modal="true"
              aria-labelledby="case-dossier-title"
              data-lenis-prevent
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.34, ease: EASE_OUT_QUART }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl h-full bg-white border-l border-amber-200/80 shadow-2xl flex flex-col"
            >
              {/* Drawer Top Bar */}
              <div className="px-6 py-4 border-b border-stone-200 flex items-center justify-between gap-3 bg-stone-50/70 shrink-0">
                <div className="flex items-center gap-2 text-xs">
                  <span
                    className={`rounded-md border px-2.5 py-0.5 font-semibold ${drawerStyle.badge}`}
                  >
                    {drawerItem.category}
                  </span>
                  <span className="tabular-nums font-medium text-slate-500">
                    Case {activeIdx + 1} of {filtered.length}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setDrawerItemId(null)}
                  aria-label="Close Case Dossier"
                  className="rounded-lg border border-stone-200 bg-white p-1.5 text-slate-500 hover:text-slate-900 hover:bg-amber-50 cursor-pointer transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Scrollable Dossier Body */}
              <div className="flex-1 overflow-y-auto p-6 sm:p-7 space-y-5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={drawerItem.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22, ease: EASE_OUT_QUART }}
                    className="space-y-5"
                  >
                    <div className="space-y-2">
                      <p className="tabular-nums text-xs font-semibold text-amber-800">
                        {drawerItem.scope} · {drawerItem.year}
                      </p>
                      <h3
                        id="case-dossier-title"
                        className="font-heading text-xl sm:text-2xl font-extrabold text-slate-900 leading-snug"
                      >
                        {drawerItem.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {drawerItem.summary}
                      </p>
                    </div>

                    {/* 3-Tile Impact Summary */}
                    <div className="grid grid-cols-3 gap-3">
                      <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-3.5">
                        <div className="text-[11px] font-bold uppercase tracking-wider text-amber-800">
                          Impact
                        </div>
                        <div className="tabular-nums font-heading text-base sm:text-lg font-extrabold text-slate-900 mt-0.5">
                          {drawerItem.headlineMetric}
                        </div>
                      </div>
                      <div className="rounded-xl border border-stone-200 bg-stone-50 p-3.5">
                        <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                          {drawerItem.beforeMetric.label}
                        </div>
                        <div className="tabular-nums text-base sm:text-lg font-bold text-slate-700 mt-0.5">
                          {drawerItem.beforeMetric.value}
                        </div>
                      </div>
                      <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-3.5">
                        <div className="text-[11px] font-semibold uppercase tracking-wider text-emerald-700">
                          {drawerItem.afterMetric.label}
                        </div>
                        <div className="tabular-nums text-base sm:text-lg font-bold text-emerald-700 mt-0.5">
                          {drawerItem.afterMetric.value}
                        </div>
                      </div>
                    </div>

                    {/* Progress Meter */}
                    <MetricDeltaBar
                      item={drawerItem}
                      style={drawerStyle}
                      animateOnMount
                    />

                    {/* 01 Bottleneck & 02 Execution */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div className="rounded-xl border border-orange-200 bg-orange-50/50 p-4 space-y-1.5">
                        <h4 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-orange-800">
                          <Target className="h-3.5 w-3.5 shrink-0" />
                          01 · Operational Bottleneck
                        </h4>
                        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                          {drawerItem.details.bottleneck}
                        </p>
                      </div>

                      <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-4 space-y-1.5">
                        <h4 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-900">
                          <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                          02 · Management Execution
                        </h4>
                        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                          {drawerItem.details.execution}
                        </p>
                      </div>
                    </div>

                    {/* Stakeholders */}
                    <div className="rounded-xl border border-stone-200 bg-stone-50 px-4 py-3 flex items-center gap-2.5 text-xs sm:text-sm text-slate-700">
                      <Users className="h-4 w-4 text-amber-600 shrink-0" />
                      <span>
                        <strong className="text-slate-900">
                          Stakeholders Aligned:{" "}
                        </strong>
                        {drawerItem.details.stakeholders}
                      </span>
                    </div>

                    {/* Deliverables & Outcomes */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div className="rounded-xl border border-stone-200 p-4 space-y-2">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
                          <BarChart3 className="h-3.5 w-3.5 text-amber-600" />
                          Key Deliverables
                        </h4>
                        <ul className="space-y-1.5 text-xs sm:text-sm text-slate-600">
                          {drawerItem.details.deliverables.map((d) => (
                            <li key={d} className="flex items-start gap-2">
                              <span
                                className={`mt-1.5 h-1.5 w-1.5 rounded-full shrink-0 ${drawerStyle.dot}`}
                              />
                              <span>{d}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="rounded-xl border border-emerald-200 bg-emerald-50/55 p-4 space-y-2">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-800 flex items-center gap-1.5">
                          <Check className="h-3.5 w-3.5 text-emerald-600" />
                          Verified Outcomes
                        </h4>
                        <ul className="space-y-1.5 text-xs sm:text-sm text-slate-800">
                          {drawerItem.details.outcomes.map((o) => (
                            <li key={o} className="flex items-start gap-2">
                              <Check className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                              <span>{o}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {drawerItem.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-stone-200 bg-stone-50 px-2.5 py-1 text-[11px] font-medium text-slate-700"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Drawer Footer Prev/Next Navigation */}
              <div className="px-6 py-3.5 border-t border-stone-200 bg-stone-50/70 flex items-center justify-between gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => stepDrawer(-1)}
                  disabled={filtered.length <= 1}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-stone-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:border-amber-300 hover:bg-amber-50/60 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer transition-colors"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Previous Case
                </button>

                <span className="hidden sm:inline text-[11px] text-slate-400 font-medium">
                  Use ← → keys to switch · Esc to close
                </span>

                <button
                  type="button"
                  onClick={() => stepDrawer(1)}
                  disabled={filtered.length <= 1}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-yellow-400 to-amber-500 px-3.5 py-1.5 text-xs font-bold text-slate-950 shadow-xs hover:brightness-105 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer transition-all"
                >
                  Next Case
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
