import { useState, useEffect } from "react";
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Maximize2,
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
import { ScrollSectionReveal } from "./MotionEffects";

const categories = ["All", "Floor Leadership", "Hub Operations", "Strategy & QBR"];

export default function GallerySection() {
  const { gallery } = portfolioData;
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const { stop, start } = useLenis();

  const filtered =
    activeCategory === "All"
      ? gallery
      : gallery.filter((item) => item.category === activeCategory);

  const safeIndex =
    filtered.length > 0 ? Math.min(selectedIndex, filtered.length - 1) : 0;
  const currentPhoto = filtered[safeIndex] || gallery[0];

  const handlePrev = (e) => {
    e?.stopPropagation();
    if (filtered.length <= 1) return;
    setSelectedIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
  };

  const handleNext = (e) => {
    e?.stopPropagation();
    if (filtered.length <= 1) return;
    setSelectedIndex((prev) => (prev + 1) % filtered.length);
  };

  useEffect(() => {
    if (!lightboxOpen) return;
    stop();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e) => {
      if (e.key === "Escape") setLightboxOpen(false);
      if (e.key === "ArrowLeft" && filtered.length > 1) {
        setSelectedIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
      }
      if (e.key === "ArrowRight" && filtered.length > 1) {
        setSelectedIndex((prev) => (prev + 1) % filtered.length);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
      start();
    };
  }, [lightboxOpen, filtered.length, stop, start]);

  return (
    <section
      id="gallery"
      className="bg-white overflow-x-clip py-12 sm:py-14 px-4 sm:px-6 border-b border-amber-200/50"
    >
      <ScrollSectionReveal className="mx-auto max-w-6xl space-y-6">
        {/* Section Header + Animated Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.45, ease: EASE_OUT_QUART }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4"
        >
          <div className="space-y-2 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100/80 border border-amber-300/80 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-900">
              <Camera className="h-3.5 w-3.5" />
              Work &amp; Life Gallery
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
              In Action Across Floors &amp; Boardrooms
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Gallery categories"
            className="flex flex-wrap gap-1.5 rounded-xl border border-stone-200 bg-stone-50/70 p-1.5 shadow-xs"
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
                    setSelectedIndex(0);
                  }}
                  className={`relative rounded-lg px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                    isActive
                      ? "text-slate-950 font-bold"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="gallery-filter-pill"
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

        {/* Balanced Editorial Split: Featured Stage + Selector Reel */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.5, ease: EASE_OUT_QUART }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
        >
          {/* Left Column: Featured Spotlight Stage */}
          <div className="lg:col-span-7 positive-card rounded-2xl overflow-hidden flex flex-col justify-between">
            <div
              onClick={() => setLightboxOpen(true)}
              className="group relative aspect-[16/10] w-full overflow-hidden bg-stone-100 cursor-pointer"
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentPhoto.id}
                  src={currentPhoto.image}
                  alt={currentPhoto.title}
                  decoding="async"
                  initial={{ opacity: 0, scale: 1.015 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.16, ease: EASE_OUT_QUART }}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </AnimatePresence>

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-slate-950/15" />

              {/* Top Overlay Bar */}
              <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                <span className="rounded-lg bg-white/95 backdrop-blur-xs border border-amber-200/80 px-3 py-1 text-xs font-bold text-amber-900 shadow-xs">
                  {currentPhoto.category}
                </span>

                <div className="flex items-center gap-2">
                  <span className="tabular-nums rounded-lg bg-slate-950/65 backdrop-blur-xs px-2.5 py-1 text-xs font-semibold text-white">
                    {String(safeIndex + 1).padStart(2, "0")} /{" "}
                    {String(filtered.length).padStart(2, "0")}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setLightboxOpen(true);
                    }}
                    aria-label="Open Fullscreen Photo"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white/95 text-slate-900 hover:bg-amber-400 transition-colors shadow-xs cursor-pointer"
                  >
                    <Maximize2 className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Bottom Controls Overlay */}
              {filtered.length > 1 && (
                <div className="absolute bottom-3.5 right-3.5 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous photo"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/90 border border-stone-200 text-slate-900 hover:bg-amber-400 transition-colors shadow-sm cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next photo"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/90 border border-stone-200 text-slate-900 hover:bg-amber-400 transition-colors shadow-sm cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>

            {/* Active Caption Footer */}
            <div className="p-5 sm:p-6 bg-white border-t border-stone-100">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`caption-${currentPhoto.id}`}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -3 }}
                  transition={{ duration: 0.15, ease: EASE_OUT_QUART }}
                  className="space-y-1.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-heading text-lg sm:text-xl font-bold text-slate-900">
                      {currentPhoto.title}
                    </h3>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-800">
                      <MapPin className="h-3.5 w-3.5 text-amber-600" />
                      {currentPhoto.location} · {currentPhoto.date}
                    </span>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {currentPhoto.caption}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Right Column: Curated Thumbnail Selector Rail */}
          <div className="lg:col-span-5 positive-card rounded-2xl p-5 flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between pb-3 border-b border-stone-100">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                Gallery Highlights
              </span>
              <span className="tabular-nums text-xs font-semibold text-slate-500">
                {filtered.length} {filtered.length === 1 ? "Moment" : "Moments"}
              </span>
            </div>

            <div className="flex-1 flex flex-col gap-2.5">
              {filtered.map((item, idx) => {
                const isSelected = safeIndex === idx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedIndex(idx)}
                    className={`relative w-full text-left rounded-xl border p-2.5 flex items-center gap-3.5 transition-colors cursor-pointer group ${
                      isSelected
                        ? "border-amber-300 bg-amber-50/70"
                        : "border-stone-200/80 bg-stone-50/60 hover:bg-white hover:border-stone-300"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="gallery-active-item"
                        transition={SPRING_TAB}
                        className="absolute inset-0 rounded-xl border-2 border-amber-400/75 pointer-events-none"
                      />
                    )}

                    {/* Mini Thumbnail */}
                    <div className="relative z-10 h-16 w-24 sm:w-28 shrink-0 rounded-lg overflow-hidden bg-stone-200">
                      <img
                        src={item.image}
                        alt={item.title}
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
                      />
                    </div>

                    {/* Item Details */}
                    <div className="relative z-10 min-w-0 flex-1 space-y-1">
                      <span className="inline-block rounded-md bg-white border border-stone-200 px-2 py-0.5 text-[10px] font-bold text-amber-800">
                        {item.category}
                      </span>
                      <div className="font-heading text-sm font-bold text-slate-900 truncate">
                        {item.title}
                      </div>
                      <div className="text-[11px] font-medium text-slate-500 truncate">
                        {item.location} · {item.date}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="pt-3 border-t border-stone-100 flex items-center justify-between text-xs text-slate-500">
              <span>Click featured photo for fullscreen view</span>
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                className="font-bold text-amber-700 hover:text-amber-800 cursor-pointer"
              >
                Expand →
              </button>
            </div>
          </div>
        </motion.div>
      </ScrollSectionReveal>

      {/* Interactive Lightbox Modal */}
      <AnimatePresence>
        {lightboxOpen && currentPhoto && (
          <motion.div
            key="gallery-lightbox-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/75 backdrop-blur-sm"
            onClick={() => setLightboxOpen(false)}
          >
            <motion.div
              key="gallery-lightbox-dialog"
              role="dialog"
              aria-modal="true"
              aria-label={currentPhoto.title}
              data-lenis-prevent
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.24, ease: EASE_OUT_QUART }}
              className="relative w-full max-w-4xl rounded-2xl bg-white border border-amber-200/80 overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Image View */}
              <div className="relative aspect-[16/10] w-full bg-stone-100">
                <img
                  src={currentPhoto.image}
                  alt={currentPhoto.title}
                  className="h-full w-full object-cover"
                />

                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  aria-label="Close Gallery Preview"
                  className="absolute top-3.5 right-3.5 rounded-xl bg-white/95 border border-stone-200 p-2 text-slate-800 hover:bg-amber-50 shadow-md cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>

                {filtered.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous Photo"
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 rounded-xl bg-white/90 border border-stone-200 p-2.5 text-slate-900 hover:bg-amber-400 transition-colors shadow-md cursor-pointer"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next Photo"
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 rounded-xl bg-white/90 border border-stone-200 p-2.5 text-slate-900 hover:bg-amber-400 transition-colors shadow-md cursor-pointer"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              {/* Details Bar */}
              <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="rounded-md bg-amber-100 border border-amber-300 px-2.5 py-0.5 font-semibold text-amber-900">
                      {currentPhoto.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-slate-500 font-medium">
                      <MapPin className="h-3.5 w-3.5 text-amber-600" />
                      {currentPhoto.location} · {currentPhoto.date}
                    </span>
                  </div>
                  <h3 className="font-heading text-xl font-bold text-slate-900">
                    {currentPhoto.title}
                  </h3>
                  <p className="text-sm text-slate-600">
                    {currentPhoto.caption}
                  </p>
                </div>

                <div className="tabular-nums text-xs font-semibold text-slate-500 shrink-0">
                  {safeIndex + 1} / {filtered.length}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
