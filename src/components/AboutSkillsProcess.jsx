import { useRef } from "react";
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
} from "lucide-react";
import { motion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { portfolioData } from "../data/portfolioData";
import {
  EASE_OUT_QUART,
  VIEWPORT_ONCE,
  fadeUpItem,
  staggerContainer,
} from "../lib/motionTokens";
import { TiltSpotlightCard } from "./MotionEffects";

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

export default function AboutSkillsProcess() {
  const {
    personal,
    experience,
    capabilityGroups,
    operatingSteps,
    testimonials,
  } = portfolioData;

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
          y: 14,
          autoAlpha: 0,
          duration: 0.55,
          stagger: 0.14,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".career-timeline-list",
            start: "top 80%",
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
            scrub: 0.8,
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
      {/* ABOUT & EXPERIENCE */}
      <section
        id="about"
        ref={aboutRef}
        className="bg-white py-12 sm:py-14 px-4 sm:px-6 border-b border-amber-200/50"
      >
        <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Leadership Overview */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.5, ease: EASE_OUT_QUART }}
            className="lg:col-span-6 h-full positive-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-5"
          >
            <div className="space-y-4">
              <span className="inline-block rounded-full bg-amber-100/80 border border-amber-300/80 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-900">
                Management Background
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 leading-snug">
                {personal.aboutTitle}
              </h2>
              <div className="space-y-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                {personal.aboutParagraphs.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-stone-200 flex flex-wrap gap-2.5 text-xs font-medium text-slate-700">
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-amber-50/80 border border-amber-200/80 px-3 py-2">
                <MapPin className="h-3.5 w-3.5 text-amber-600" />
                {personal.location}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-50/80 border border-emerald-200/80 px-3 py-2">
                <Globe2 className="h-3.5 w-3.5 text-emerald-600" />
                {personal.languages.join(" · ")}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-orange-50/80 border border-orange-200/80 px-3 py-2">
                <Award className="h-3.5 w-3.5 text-orange-600" />
                {personal.education}
              </span>
            </div>
          </motion.div>

          {/* Scroll-Drawn Career Progression Timeline */}
          <div className="lg:col-span-6 h-full positive-card rounded-2xl p-6 sm:p-7 space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-stone-100">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-700">
                <Briefcase className="h-3.5 w-3.5" />
                Career Progression
              </span>
              <span className="text-xs font-semibold text-slate-500">
                Operations &amp; P&amp;L
              </span>
            </div>

            <div className="career-timeline-list relative space-y-6">
              {/* Background Track + Scroll-Drawn Golden-Emerald Spine (center at x=6px) */}
              <div
                aria-hidden="true"
                className="absolute left-[5px] top-2 bottom-2 w-[2px] bg-stone-200 rounded-full"
              />
              <div
                aria-hidden="true"
                className="career-spine-fill absolute left-[5px] top-2 bottom-2 w-[2px] origin-top bg-gradient-to-b from-yellow-400 via-amber-500 to-emerald-500 rounded-full"
              />

              {experience.map((item, idx) => (
                <div
                  key={item.period}
                  className="career-milestone relative pl-7 space-y-1"
                >
                  <span
                    className={`absolute left-0 top-1.5 h-3 w-3 rounded-full ring-4 ring-white ${
                      idx === 0 ? "bg-amber-500" : "bg-emerald-500"
                    }`}
                  />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-heading text-base sm:text-lg font-bold text-slate-900">
                      {item.role}
                    </h3>
                    <span className="tabular-nums text-xs font-semibold rounded-md bg-amber-50 border border-amber-200/80 px-2.5 py-0.5 text-amber-900">
                      {item.period}
                    </span>
                  </div>
                  <div className="text-xs font-semibold text-emerald-700">
                    {item.company}
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CORE COMPETENCIES WITH 3D TILT SPOTLIGHT */}
      <section
        id="skills"
        className="sunlit-band-bg overflow-x-clip py-12 sm:py-14 px-4 sm:px-6 border-b border-amber-200/50"
      >
        <div className="mx-auto max-w-6xl space-y-7">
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
        </div>
      </section>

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
                        className={`tabular-nums text-xs font-bold rounded-lg border px-2.5 py-1 inline-block ${
                          phaseColors[idx % phaseColors.length]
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
        <div className="mx-auto max-w-6xl px-4 sm:px-6 pb-12 sm:pb-14">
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
                  className={`h-full positive-card rounded-2xl p-6 sm:p-7 ${
                    idx === 0
                      ? "bg-gradient-to-br from-amber-50/70 to-white"
                      : "bg-gradient-to-br from-emerald-50/60 to-white"
                  }`}
                >
                  <blockquote className="space-y-4">
                    <Quote
                      className={`h-6 w-6 ${
                        idx === 0 ? "text-amber-500" : "text-emerald-500"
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
        </div>
      </section>
    </>
  );
}
