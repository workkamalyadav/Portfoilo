import { useState, useEffect, useRef } from "react";
import {
  ArrowUpRight,
  BarChart3,
  Check,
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
import {
  EASE_OUT_QUART,
  SPRING_TAB,
  VIEWPORT_ONCE,
} from "../lib/motionTokens";
import { TiltSpotlightCard } from "./MotionEffects";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const categories = ["All", "Process & SOPs", "Vendor & Cost", "Team & Scale"];

const categoryStyles = {
  "Process & SOPs": {
    badge: "bg-amber-50 text-amber-900 border-amber-300/80",
    bar: "bg-gradient-to-r from-yellow-400 to-amber-500",
    accentBorder: "border-t-yellow-400",
    metricText: "text-amber-700",
    spotlight: "rgba(250, 204, 21, 0.16)",
  },
  "Vendor & Cost": {
    badge: "bg-emerald-50 text-emerald-800 border-emerald-200",
    bar: "bg-gradient-to-r from-emerald-500 to-teal-400",
    accentBorder: "border-t-emerald-500",
    metricText: "text-emerald-700",
    spotlight: "rgba(16, 185, 129, 0.14)",
  },
  "Team & Scale": {
    badge: "bg-orange-50 text-orange-800 border-orange-200",
    bar: "bg-gradient-to-r from-orange-400 to-amber-500",
    accentBorder: "border-t-orange-400",
    metricText: "text-orange-700",
    spotlight: "rgba(249, 115, 22, 0.14)",
  },
};

export default function WorkSection() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedItem, setSelectedItem] = useState(null);
  const sectionRef = useRef(null);
  const { stop, start } = useLenis();

  const filtered =
    activeCategory === "All"
      ? portfolioData.initiatives
      : portfolioData.initiatives.filter((item) => item.category === activeCategory);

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
      if (e.key === "Escape") setSelectedItem(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (selectedItem) {
      stop();
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prevOverflow;
        start();
      };
    }
  }, [selectedItem, stop, start]);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="sunlit-band-bg overflow-x-clip py-12 sm:py-14 px-4 sm:px-6 border-b border-amber-200/50"
    >
      <div className="mx-auto max-w-6xl space-y-7">
        {/* Section Heading + Animated Filter Tabs */}
        <div className="work-header-reveal flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <span className="inline-block rounded-full bg-amber-100/80 border border-amber-300/80 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-900">
              Operational Track Record
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
              Key Initiatives &amp; Business Impact
            </h2>
            <p className="max-w-xl text-sm sm:text-base text-slate-600">
              Select any initiative to review the operational bottleneck,
              execution plan, cross-functional alignment, and measurable impact.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Initiative categories"
            className="flex flex-wrap gap-1.5 rounded-xl border border-stone-200 bg-white p-1.5 shadow-xs"
          >
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat)}
                  className={`relative rounded-lg px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                    isActive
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
                </button>
              );
            })}
          </div>
        </div>

        {/* Initiative Cards with 3D Tilt, Cursor Spotlight & Smooth Filter Transitions */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((item, idx) => {
              const style =
                categoryStyles[item.category] || categoryStyles["Process & SOPs"];
              return (
                <motion.div
                  key={item.id}
                  layout="position"
                  initial={{ opacity: 0, y: 18, scale: 0.985 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{
                    duration: 0.38,
                    delay: Math.min(idx, 3) * 0.05,
                    ease: EASE_OUT_QUART,
                  }}
                >
                  <TiltSpotlightCard
                    maxTilt={4}
                    spotlightColor={style.spotlight}
                    onClick={() => setSelectedItem(item)}
                    className={`h-full positive-card positive-card-hover rounded-2xl border-t-4 ${style.accentBorder} p-6 cursor-pointer`}
                  >
                    <div className="space-y-4">
                      {/* Category & Scope */}
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`rounded-lg border px-2.5 py-1 text-xs font-semibold ${style.badge}`}
                        >
                          {item.category}
                        </span>
                        <span className="tabular-nums text-xs font-medium text-slate-500">
                          {item.year} · {item.scope}
                        </span>
                      </div>

                      {/* Title & Summary */}
                      <div className="space-y-2">
                        <h3 className="font-heading text-xl font-bold text-slate-900 group-hover:text-amber-700 transition-colors">
                          {item.title}
                        </h3>
                        <p className="text-sm text-slate-600 leading-relaxed">
                          {item.summary}
                        </p>
                      </div>

                      {/* Before vs After KPI Comparison */}
                      <div className="rounded-xl bg-stone-50/85 border border-stone-200/80 p-4 space-y-2.5">
                        <div className="flex items-center justify-between text-xs tabular-nums">
                          <span className="text-slate-500 font-medium">
                            {item.beforeMetric.label}:{" "}
                            <span className="text-slate-900 font-semibold">
                              {item.beforeMetric.value}
                            </span>
                          </span>
                          <span className={`font-semibold ${style.metricText}`}>
                            {item.afterMetric.label}:{" "}
                            <span className="font-bold">
                              {item.afterMetric.value}
                            </span>
                          </span>
                        </div>
                        <div className="h-2.5 w-full rounded-full bg-stone-200/80 overflow-hidden">
                          <motion.div
                            initial={{ scaleX: 0 }}
                            whileInView={{ scaleX: 1 }}
                            viewport={VIEWPORT_ONCE}
                            transition={{
                              duration: 0.65,
                              delay: 0.14,
                              ease: EASE_OUT_QUART,
                            }}
                            className={`h-full rounded-full origin-left ${style.bar}`}
                            style={{ width: `${item.progressPercent}%` }}
                          />
                        </div>
                      </div>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-1.5">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-stone-200 bg-stone-50 px-2.5 py-1 text-[11px] font-medium text-slate-700"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Card Footer */}
                    <div className="pt-4 border-t border-stone-100 flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-bold text-emerald-700">
                        <TrendingUp className="h-3.5 w-3.5" />
                        {item.headlineMetric}
                      </span>

                      <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-700 group-hover:text-amber-800">
                        View Case Brief
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </TiltSpotlightCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Case Brief Modal with Smooth Enter/Exit & Lenis Scroll Guard */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            key="case-brief-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/45 backdrop-blur-xs"
            onClick={() => setSelectedItem(null)}
          >
            <motion.div
              key="case-brief-dialog"
              role="dialog"
              aria-modal="true"
              aria-labelledby="case-brief-title"
              data-lenis-prevent
              initial={{ opacity: 0, scale: 0.95, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.25, ease: EASE_OUT_QUART }}
              className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white border border-amber-200/80 p-6 sm:p-8 space-y-6 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-stone-200">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="rounded-md bg-amber-100 border border-amber-300 px-2.5 py-0.5 text-amber-900 font-semibold">
                      {selectedItem.category}
                    </span>
                    <span className="tabular-nums font-medium text-slate-500">
                      {selectedItem.scope} · {selectedItem.year}
                    </span>
                  </div>
                  <h3
                    id="case-brief-title"
                    className="font-heading text-2xl font-bold text-slate-900"
                  >
                    {selectedItem.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  aria-label="Close Case Brief"
                  className="rounded-lg border border-stone-200 p-2 text-slate-500 hover:text-slate-900 hover:bg-amber-50 cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Highlight KPI Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="rounded-xl bg-gradient-to-br from-yellow-400 to-amber-500 p-3.5 text-slate-950">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-900/80">
                    Primary Impact
                  </div>
                  <div className="tabular-nums font-heading text-lg font-extrabold mt-0.5">
                    {selectedItem.headlineMetric}
                  </div>
                </div>
                <div className="rounded-xl bg-stone-50 border border-stone-200 p-3.5">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    {selectedItem.beforeMetric.label}
                  </div>
                  <div className="tabular-nums text-lg font-bold text-slate-700 mt-0.5">
                    {selectedItem.beforeMetric.value}
                  </div>
                </div>
                <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3.5">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-emerald-700">
                    {selectedItem.afterMetric.label}
                  </div>
                  <div className="tabular-nums text-lg font-bold text-emerald-700 mt-0.5">
                    {selectedItem.afterMetric.value}
                  </div>
                </div>
              </div>

              {/* Bottleneck & Execution */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-xl border border-orange-200 bg-orange-50/60 p-4 space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-orange-800">
                    Operational Bottleneck
                  </h4>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {selectedItem.details.bottleneck}
                  </p>
                </div>
                <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-4 space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-amber-900">
                    Management Execution
                  </h4>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {selectedItem.details.execution}
                  </p>
                </div>
              </div>

              {/* Stakeholders */}
              <div className="rounded-xl border border-stone-200 bg-stone-50 px-4 py-3 flex items-center gap-3 text-sm text-slate-700">
                <Users className="h-4 w-4 text-amber-600 shrink-0" />
                <div>
                  <span className="font-semibold text-slate-900">
                    Stakeholders Aligned:{" "}
                  </span>
                  <span>{selectedItem.details.stakeholders}</span>
                </div>
              </div>

              {/* Deliverables & Outcomes */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-xl border border-stone-200 p-4 space-y-2.5">
                  <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                    <BarChart3 className="h-4 w-4 text-amber-600" />
                    Key Deliverables
                  </h4>
                  <ul className="space-y-2 text-sm text-slate-600">
                    {selectedItem.details.deliverables.map((d) => (
                      <li key={d} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-amber-500 shrink-0" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-4 space-y-2.5">
                  <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                    <Check className="h-4 w-4 text-emerald-600" />
                    Measurable Outcomes
                  </h4>
                  <ul className="space-y-2 text-sm text-slate-800">
                    {selectedItem.details.outcomes.map((o) => (
                      <li key={o} className="flex items-start gap-2">
                        <Check className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{o}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
