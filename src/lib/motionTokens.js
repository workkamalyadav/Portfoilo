/**
 * Shared Motion & Animation Tokens
 * Aligned with motion-design & framer-motion standards:
 * - GPU-friendly transform/opacity properties only
 * - Smooth deceleration curve [0.22, 1, 0.36, 1]
 * - Respects <MotionConfig reducedMotion="user"> at app root
 */

export const EASE_OUT_QUART = [0.22, 1, 0.36, 1];

export const SPRING_TAB = {
  type: "spring",
  stiffness: 420,
  damping: 32,
};

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.16,
};

export const staggerContainer = (stagger = 0.06, delay = 0.04) => ({
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: stagger,
      delayChildren: delay,
    },
  },
});

export const fadeUpItem = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: EASE_OUT_QUART,
    },
  },
};
