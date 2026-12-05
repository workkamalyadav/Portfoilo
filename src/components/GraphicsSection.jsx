import { useState, useEffect } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Layers,
  Maximize2,
  Palette,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { portfolioData } from "../data/portfolioData";
import { useLenis } from "../lib/lenisContext";
import {
  EASE_OUT_QUART,
  SPRING_TAB,
  VIEWPORT_ONCE,
} from "../lib/motionTokens";
import GraphicPreview from "./GraphicPreview";
import { ScrollSectionReveal, TiltSpotlightCard } from "./MotionEffects";

const categories = [
  "All",
  "Posters",
  "Banners",
  "Cover Images",
  "Blog Thumbnails",
];

const categoryColors = {
  Posters: "bg-amber-50 text-amber-900 border-amber-300/80",
  Banners: "bg-emerald-50 text-emerald-800 border-emerald-200",
  "Cover Images": "bg-sky-50 text-sky-800 border-sky-200",
  "Blog Thumbnails": "bg-orange-50 text-orange-800 border-orange-200",
};

export default function GraphicsSection() {
  const { graphicsWork } = portfolioData;
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeIndex, setActiveIndex] = useState(null);
  const { stop, start } = useLenis();

  const filtered =
    activeCategory === "All"
      ? graphicsWork
      : graphicsWork.filter((item) => item.category === activeCategory);

  const selectedItem =
    activeIndex !== null && filtered[activeIndex] ? filtered[activeIndex] : null;

  const handlePrev = (e) => {
    e?.stopPropagation();
    if (filtered.length <= 1) return;
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + filtered.length) % filtered.length
    );
  };

  const handleNext = (e) => {
    e?.stopPropagation();
    if (filtered.length <= 1) return;
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % filtered.length
    );
  };

  useEffect(() => {
    if (activeIndex === null) return;
    stop();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowLeft" && filtered.length > 1) {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + filtered.length) % filtered.length
        );
      }
      if (e.key === "ArrowRight" && filtered.length > 1) {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % filtered.length
        );
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
      start();
    };
  }, [activeIndex, filtered.length, stop, start]);

  return (
    <section
      id="graphics"
      className="sunlit-band-bg overflow-x-clip py-12 sm:py-14 px-4 sm:px-6 border-b border-amber-200/50"
    >
      <ScrollSectionReveal className="mx-auto max-w-6xl space-y-7">
        {/* Section Header + Filter Pills */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.45, ease: EASE_OUT_QUART }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-5"
        >
          <div className="space-y-2 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100/80 border border-amber-300/80 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-900">
              <Palette className="h-3.5 w-3.5" />
              Visual &amp; Graphic Design
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
              Posters, Banners, Covers &amp; Thumbnails
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Selected graphic design work across event posters, web campaign
              banners, brand covers, and editorial blog thumbnails.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Graphic design categories"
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
                  onClick={() => {
                    setActiveCategory(cat);
                    setActiveIndex(null);
                  }}
                  className={`relative rounded-lg px-3 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                    isActive
                      ? "text-slate-950 font-bold"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="graphics-filter-pill"
                      transition={SPRING_TAB}
                      className="absolute inset-0 rounded-lg bg-gradient-to-r from-yellow-400 to-amber-500 shadow-xs"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Responsive 3-Column Showcase Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((item, idx) => (
              <motion.div
                key={item.id}
                layout="position"
                initial={{ opacity: 0, y: 16, scale: 0.985 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                viewport={VIEWPORT_ONCE}
                transition={{
                  duration: 0.38,
                  delay: Math.min(idx, 5) * 0.045,
                  ease: EASE_OUT_QUART,
                }}
              >
                <TiltSpotlightCard
                  maxTilt={3.5}
                  spotlightColor="rgba(250, 204, 21, 0.14)"
                  onClick={() => setActiveIndex(idx)}
                  className="h-full positive-card positive-card-hover rounded-2xl overflow-hidden cursor-pointer"
                >
                  <div className="flex flex-col h-full justify-between">
                    {/* Preview Stage */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-stone-100 bg-stone-50">
                      <div className="h-full w-full transition-transform duration-500 group-hover:scale-[1.03]">
                        <GraphicPreview item={item} />
                      </div>
                      <span className="absolute top-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white/95 border border-stone-200 text-slate-900 opacity-0 group-hover:opacity-100 transition-opacity shadow-xs">
                        <Maximize2 className="h-4 w-4" />
                      </span>
                    </div>

                    {/* Metadata */}
                    <div className="p-5 flex-1 flex flex-col justify-between gap-3.5">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`rounded-md border px-2 py-0.5 text-[11px] font-bold ${
                              categoryColors[item.category] ||
                              categoryColors.Posters
                            }`}
                          >
                            {item.category}
                          </span>
                          <span className="tabular-nums text-[11px] font-semibold text-slate-500">
                            {item.dimensions}
                          </span>
                        </div>

                        <h3 className="font-heading text-base sm:text-lg font-bold text-slate-900 group-hover:text-amber-700 transition-colors leading-snug">
                          {item.title}
                        </h3>

                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                          {item.brief}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-stone-100 flex items-center justify-between gap-2">
                        <div className="flex flex-wrap gap-1.5">
                          {item.tools.map((tool) => (
                            <span
                              key={tool}
                              className="rounded-md bg-stone-50 border border-stone-200 px-2 py-0.5 text-[10px] font-semibold text-slate-600"
                            >
                              {tool}
                            </span>
                          ))}
                        </div>
                        <span className="text-[11px] font-bold text-amber-700 shrink-0">
                          Preview →
                        </span>
                      </div>
                    </div>
                  </div>
                </TiltSpotlightCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </ScrollSectionReveal>

      {/* Lightbox Inspection Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            key="graphics-lightbox-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/75 backdrop-blur-sm"
            onClick={() => setActiveIndex(null)}
          >
            <motion.div
              key="graphics-lightbox-dialog"
              role="dialog"
              aria-modal="true"
              aria-label={selectedItem.title}
              data-lenis-prevent
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.24, ease: EASE_OUT_QUART }}
              className="relative w-full max-w-4xl rounded-2xl bg-white border border-amber-200/80 overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-[16/10] w-full bg-stone-100 border-b border-stone-200">
                <GraphicPreview item={selectedItem} isModal />

                <button
                  type="button"
                  onClick={() => setActiveIndex(null)}
                  aria-label="Close Graphic Preview"
                  className="absolute top-3.5 right-3.5 rounded-xl bg-white/95 border border-stone-200 p-2 text-slate-800 hover:bg-amber-50 shadow-md cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>

                {filtered.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous Design"
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 rounded-xl bg-white/90 border border-stone-200 p-2.5 text-slate-900 hover:bg-amber-400 transition-colors shadow-md cursor-pointer"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next Design"
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 rounded-xl bg-white/90 border border-stone-200 p-2.5 text-slate-900 hover:bg-amber-400 transition-colors shadow-md cursor-pointer"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span
                      className={`rounded-md border px-2.5 py-0.5 font-bold ${
                        categoryColors[selectedItem.category] ||
                        categoryColors.Posters
                      }`}
                    >
                      {selectedItem.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-slate-500 font-medium tabular-nums">
                      <Layers className="h-3.5 w-3.5 text-amber-600" />
                      {selectedItem.dimensions} · {selectedItem.year}
                    </span>
                  </div>
                  <h3 className="font-heading text-xl font-bold text-slate-900">
                    {selectedItem.title}
                  </h3>
                  <p className="text-sm text-slate-600">{selectedItem.brief}</p>
                </div>

                <div className="flex flex-col sm:items-end gap-2 shrink-0">
                  <div className="flex flex-wrap gap-1.5">
                    {selectedItem.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-md bg-stone-50 border border-stone-200 px-2.5 py-1 text-xs font-semibold text-slate-700"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                  <span className="tabular-nums text-xs font-semibold text-slate-500">
                    {activeIndex + 1} / {filtered.length}
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
