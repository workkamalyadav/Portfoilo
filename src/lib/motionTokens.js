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
  stiffness: 540,
  damping: 36,
  mass: 0.8,
};

export const VIEWPORT_ONCE = {
  once: true,
  amount: "some",
};

export const staggerContainer = (stagger = 0.035, delay = 0) => ({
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
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.3,
      ease: EASE_OUT_QUART,
    },
  },
};
