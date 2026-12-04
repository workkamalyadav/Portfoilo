import { useRef } from "react";
import { motion } from "motion/react";
import { EASE_OUT_QUART } from "../lib/motionTokens";

/**
 * Magnetic CTA button/link with liquid sheen hover sweep.
 * Uses direct DOM transform via requestAnimationFrame-free pointer math (no state re-renders).
 */
export function MagneticAction({
  as = "a",
  children,
  className = "",
  strength = 0.14,
  ...props
}) {
  const ref = useRef(null);
  const Tag = as === "button" ? motion.button : motion.a;

  const handleMove = (e) => {
    if (!ref.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * strength;
    const y = (e.clientY - rect.top - rect.height / 2) * strength;
    ref.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  const handleLeave = () => {
    if (!ref.current) return;
    ref.current.style.transform = "translate3d(0px, 0px, 0)";
  };

  return (
    <Tag
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      whileTap={{ scale: 0.97 }}
      style={{ transition: "transform 260ms cubic-bezier(0.22, 1, 0.36, 1)" }}
      className={`btn-liquid ${className}`}
      {...props}
    >
      {children}
    </Tag>
  );
}

/**
 * Interactive 3D tilt + cursor spotlight card.
 * Updates CSS custom properties directly on the DOM node (zero React re-renders).
 */
export function TiltSpotlightCard({
  children,
  className = "",
  spotlightColor = "rgba(250, 204, 21, 0.16)",
  maxTilt = 4.5,
  ...props
}) {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    if (window.matchMedia("(pointer: coarse), (prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);

    const rotY = (px - 0.5) * maxTilt * 2;
    const rotX = (0.5 - py) * maxTilt * 2;
    el.style.transform = `perspective(950px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateY(-3px)`;
  };

  const handleMouseLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.transform = "perspective(950px) rotateX(0deg) rotateY(0deg) translateY(0px)";
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transition: "transform 320ms cubic-bezier(0.22, 1, 0.36, 1)",
        transformStyle: "preserve-3d",
      }}
      className={`group relative overflow-hidden ${className}`}
      {...props}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), ${spotlightColor}, transparent 62%)`,
        }}
      />
      <div className="relative z-10 h-full flex flex-col justify-between gap-5">
        {children}
      </div>
    </div>
  );
}

/**
 * Masked word-by-word typography reveal for headlines.
 */
export function SplitWordReveal({
  text,
  accentText = "",
  accentClassName = "",
  ready = true,
}) {
  const words = text.split(" ");
  const accentWords = accentText ? accentText.split(" ") : [];

  return (
    <>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          className="inline-block overflow-hidden align-bottom mr-[0.26em] pb-[0.06em]"
        >
          <motion.span
            className="inline-block"
            initial={{ y: "105%", opacity: 0 }}
            animate={ready ? { y: "0%", opacity: 1 } : { y: "105%", opacity: 0 }}
            transition={{
              duration: 0.62,
              delay: 0.06 + idx * 0.045,
              ease: EASE_OUT_QUART,
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
      {accentWords.map((word, idx) => (
        <span
          key={`accent-${word}-${idx}`}
          className="inline-block overflow-hidden align-bottom mr-[0.24em] pb-[0.08em]"
        >
          <motion.span
            className={`inline-block ${accentClassName}`}
            initial={{ y: "110%", opacity: 0 }}
            animate={ready ? { y: "0%", opacity: 1 } : { y: "110%", opacity: 0 }}
            transition={{
              duration: 0.68,
              delay: 0.06 + (words.length + idx) * 0.05,
              ease: EASE_OUT_QUART,
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </>
  );
}
