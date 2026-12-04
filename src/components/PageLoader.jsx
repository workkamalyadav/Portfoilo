import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { EASE_OUT_QUART } from "../lib/motionTokens";

/**
 * Fast, GPU-composited typographic fill-up page loader.
 * Uses clean solid-glyph layering (no stroke fringing) in Outfit display type:
 * Base muted letters fill smoothly from bottom to top, then lift cleanly into the Hero.
 */
export default function PageLoader({ isVisible, onFinish }) {
  useEffect(() => {
    if (!isVisible) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      onFinish?.();
      return;
    }

    const timer = setTimeout(() => {
      onFinish?.();
    }, 1050);

    return () => clearTimeout(timer);
  }, [isVisible, onFinish]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="page-loader"
          initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
          animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
          exit={{
            clipPath: "inset(0% 0% 100% 0%)",
            transition: { duration: 0.46, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-[#FFFDF5] px-4 select-none overflow-hidden"
          style={{
            backgroundImage:
              "radial-gradient(circle at 75% 22%, rgba(250, 204, 21, 0.24) 0%, transparent 45%), radial-gradient(circle at 20% 80%, rgba(16, 185, 129, 0.14) 0%, transparent 45%)",
          }}
        >
          <div className="relative flex flex-col items-center gap-4 text-center">
            <motion.span
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: EASE_OUT_QUART }}
              className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.26em] text-amber-700"
            >
              Operations Leadership Portfolio
            </motion.span>

            {/* Exact-Aligned Stylish Cursive Base + Bottom-to-Top Fill Typography */}
            <div className="relative inline-block">
              {/* Layer 1: Clean Soft Track Text */}
              <span
                aria-hidden="true"
                className="font-loader block px-4 py-3 text-6xl sm:text-8xl md:text-9xl font-bold leading-[1.15] text-stone-200"
              >
                Kamal Yadav
              </span>

              {/* Layer 2: GPU Clip-Path Bottom-to-Top Fill */}
              <motion.span
                initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
                animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
                transition={{
                  duration: 0.9,
                  delay: 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="font-loader absolute inset-0 block px-4 py-3 text-6xl sm:text-8xl md:text-9xl font-bold leading-[1.15] text-slate-900"
              >
                Kamal{" "}
                <span className="bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 bg-clip-text text-transparent">
                  Yadav
                </span>
              </motion.span>
            </div>

            {/* Thin Accent Progress Bar Under Name */}
            <div className="w-40 sm:w-52 h-[3px] rounded-full bg-stone-200/80 overflow-hidden mt-1">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.88, delay: 0.08, ease: EASE_OUT_QUART }}
                className="h-full w-full origin-left rounded-full bg-gradient-to-r from-yellow-400 via-amber-500 to-emerald-500"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
