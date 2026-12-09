import { useState, useEffect, useRef } from "react";
import {
  ArrowLeft,
  Award,
  BookOpen,
  Building2,
  Calendar,
  Camera,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Globe,
  GraduationCap,
  Laptop,
  MapPin,
  Maximize2,
  Medal,
  ShieldCheck,
  Sparkles,
  Trophy,
  Users,
  Wrench,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { EASE_OUT_QUART, SPRING_TAB } from "../lib/motionTokens";
import { MagneticAction } from "./MotionEffects";
import ToolIcon from "./ToolIcons";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const JUSTDIAL_URL =
  "https://www.justdial.com/Ajmer/Aaditya-Skill-Center-Near-Rajeev-Gandhi-School-Govind-Garh/9999PX145-X145-170603184626-V1E2_BZDET";
const GMB_URL = "https://share.google/7JgXiukChbeaceh30";

const initiatives = [
  {
    step: "01",
    key: "pmkvy",
    phase: "Initial 3–4 Months · Foundation",
    title: "Starting Objective & PMKVY / NSDC Registration Effort",
    icon: Building2,
    tone: "bg-orange-50 text-orange-700 border-orange-200",
    highlight: "500+ Applications in 10–15 Days · Strong Community Demand",
    summary:
      "My journey began with a clear goal: empowering rural youth and community members through vocational training, digital literacy, and accessible education. We focused on registering under PMKVY (associated with NSDC) and ran local marketing and community outreach that attracted 500+ applications within just 10–15 days. Although approval delays and procedural challenges prevented PMKVY registration completion, we pivoted proactively to alternative skill and digital literacy programs so the center could stay operational and keep serving the community.",
  },
  {
    step: "02",
    key: "pmgdisha",
    phase: "Major Early-Career Milestone",
    title: "PMGDISHA Village Outreach & 3,000+ Trained",
    icon: Laptop,
    tone: "bg-emerald-50 text-emerald-700 border-emerald-200",
    highlight: "~3,000 Rural Individuals Trained in Essential Digital Skills",
    summary:
      "To keep the center sustainable and serve rural communities, we initiated the Pradhan Mantri Gramin Digital Saksharta Abhiyan (PMGDISHA). Reaching out across nearby villages to people with limited exposure to technology, we successfully trained approximately 3,000 individuals — helping them build practical digital literacy and confidence using technology in everyday life.",
  },
  {
    step: "03",
    key: "csc",
    phase: "Rural Community Access",
    title: "Common Service Centres (CSCs) & Public Facilities",
    icon: ShieldCheck,
    tone: "bg-amber-50 text-amber-800 border-amber-200",
    highlight: "Registered CSC ID: 112225540019 (Reg. 01/05/2017)",
    summary:
      "Alongside digital literacy, we worked through Common Service Centres (CSCs) to help residents access government-related services and public facilities directly at Govindgarh, Ajmer. This hands-on citizen support gave me a deep understanding of the real challenges rural communities face and why accessible public services matter.",
  },
  {
    step: "04",
    key: "classes",
    phase: "Youth Education & Center Operations",
    title: "Free Classes 1–10 Coaching, Speaking Skills & Digital Presence",
    icon: GraduationCap,
    tone: "bg-sky-50 text-sky-700 border-sky-200",
    highlight: "Classes 1–10 Free Coaching · Live Wix Website & Google Profile",
    summary:
      "Our work went beyond adult education — we organized free coaching classes for students from Classes 1 to 10 alongside speaking classes to strengthen academic fundamentals, communication skills, and self-confidence. On the operational side, I supported daily coordination and maintained our Wix-based website and Google Business Profile, learning how every function works together to run an organization effectively.",
  },
];

const centerAchievements = [
  {
    title: "~3,000 Rural Citizens Digitally Empowered",
    tag: "PMGDISHA Milestone",
    detail:
      "Mobilized villages around Govindgarh, Ajmer to train ~3,000 individuals in practical computer literacy and digital access.",
    accent: "border-t-emerald-500",
    icon: Trophy,
  },
  {
    title: "Verified Common Service Centre (CSC)",
    tag: "ID: 112225540019 · Est. 01/05/2017",
    detail:
      "Established and operated registered citizen public-service hub at Govindgarh, Peesangan, Ajmer (listed on locator.csccloud.in).",
    accent: "border-t-amber-400",
    icon: ShieldCheck,
  },
  {
    title: "Financial Self-Sustainability Model",
    tag: "Center Operations",
    detail:
      "Successfully sustained center rent, infrastructure, and daily running costs by launching PMGDISHA alongside CSC citizen services.",
    accent: "border-t-orange-400",
    icon: Medal,
  },
  {
    title: "Free Classes 1–10 Academic & Spoken Support",
    tag: "Community Education",
    detail:
      "Organized zero-fee coaching and spoken English sessions helping village school students strengthen academics & communication.",
    accent: "border-t-sky-500",
    icon: GraduationCap,
  },
];

const centerTools = [
  {
    name: "PMGDISHA Portal",
    category: "Gov Training Portal",
    useCase: "Rural Trainee Enrolment & Exams",
    renderIcon: () => (
      <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
        <rect x="2.5" y="4" width="19" height="13" rx="2.5" fill="#0F766E" />
        <path d="M8 20h8M12 17v3" stroke="#0F766E" strokeWidth="2" strokeLinecap="round" />
        <circle cx="12" cy="10.5" r="3" fill="#FDE047" />
      </svg>
    ),
  },
  {
    name: "CSC Digital Seva",
    category: "Public Services",
    useCase: "E-Governance & Citizen Delivery",
    renderIcon: () => (
      <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="4" fill="#1D4ED8" />
        <path
          d="M12 6.5l5 2.4v3.4c0 3.2-2.1 5.6-5 6.7-2.9-1.1-5-3.5-5-6.7V8.9l5-2.4z"
          fill="#fff"
        />
        <path d="M10.2 12.2l1.3 1.3 2.7-2.8" stroke="#1D4ED8" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
    ),
  },
  {
    name: "PMKVY / NSDC SDMS",
    category: "Compliance & Setup",
    useCase: "Skill Center Accreditation Workflows",
    renderIcon: () => (
      <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="4" fill="#EA580C" />
        <path d="M7 15.5V9.5l5-2.8 5 2.8v6" stroke="#fff" strokeWidth="1.7" strokeLinejoin="round" fill="none" />
        <circle cx="12" cy="13" r="2.2" fill="#FDE047" />
      </svg>
    ),
  },
  {
    name: "Wix Website Builder",
    category: "Digital Presence",
    useCase: "Live Center Website Management",
    renderIcon: () => (
      <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
        <rect x="2.5" y="4" width="19" height="16" rx="4" fill="#0F172A" />
        <text
          x="12"
          y="14.8"
          textAnchor="middle"
          fill="#FACC15"
          fontFamily="Arial, sans-serif"
          fontWeight="800"
          fontSize="8.5"
        >
          WiX
        </text>
      </svg>
    ),
  },
  {
    name: "Google Business Profile",
    category: "Local SEO & Maps",
    useCase: "Live Search & Maps Visibility",
    renderIcon: () => (
      <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
        <path d="M12 2.5A6.5 6.5 0 0 0 5.5 9c0 4.6 6.5 12.5 6.5 12.5S18.5 13.6 18.5 9A6.5 6.5 0 0 0 12 2.5z" fill="#2563EB" />
        <circle cx="12" cy="9" r="2.6" fill="#fff" />
      </svg>
    ),
  },
  {
    name: "Justdial Listing",
    category: "Directory",
    useCase: "Ajmer Local Discovery & Leads",
    renderIcon: () => (
      <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="4" fill="#F97316" />
        <text
          x="12"
          y="15.3"
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="Arial, sans-serif"
          fontWeight="800"
          fontSize="9.5"
        >
          Jd
        </text>
      </svg>
    ),
  },
  {
    name: "Microsoft Excel",
    category: "Ops Tracking",
    useCase: "Batch Rosters & Expense Ledgers",
    renderIcon: () => <ToolIcon name="Microsoft Excel" />,
  },
  {
    name: "Coaching & Spoken Modules",
    category: "Education Delivery",
    useCase: "Classes 1–10 Academic Support",
    renderIcon: () => (
      <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="4" fill="#0284C7" />
        <path d="M6.5 10l5.5-3 5.5 3-5.5 3-5.5-3z" fill="#fff" />
        <path d="M8.5 12.5v3c0 1 1.6 1.8 3.5 1.8s3.5-.8 3.5-1.8v-3" stroke="#E0F2FE" strokeWidth="1.4" fill="none" />
      </svg>
    ),
  },
];

const operationalLearnings = [
  "End-to-end center operations & expense sustainability planning",
  "Rural community mobilization & stakeholder coordination",
  "Execution of government-supported digital literacy programs (PMGDISHA & CSC)",
  "Educational program coordination for Classes 1–10 students",
  "Managing institutional compliance & NSDC / PMKVY workflows",
  "Building & maintaining live digital presence (Wix, Google Business, Justdial)",
];

const registryDetails = [
  { label: "CSC Center ID", value: "112225540019" },
  { label: "Center Name", value: "Aditya Skill Development Centre" },
  { label: "Operator", value: "Kamal Yadav" },
  { label: "Block / District / State", value: "Peesangan · Ajmer · Rajasthan" },
  { label: "Registered Address", value: "Near Bus Stand, Govindgarh, Ajmer 305201" },
  { label: "Registration Date", value: "01/05/2017" },
];

const galleryGlob = import.meta.glob(
  "../assets/aditya-center/**/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}",
  { eager: true, import: "default" }
);

function formatPhotoTitle(filePath) {
  const filename =
    filePath.split("/").pop()?.replace(/\.[^/.]+$/, "") || "Center Photo";
  return filename
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (ch) => ch.toUpperCase());
}

function inferPhaseKey(filePath) {
  const lower = filePath.toLowerCase();
  if (lower.includes("achievement") || lower.includes("award") || lower.includes("cert") || lower.includes("medal")) {
    return "achievements";
  }
  if (lower.includes("pmkvy") || lower.includes("nsdc") || lower.includes("lab")) {
    return "pmkvy";
  }
  if (lower.includes("pmgdisha") || lower.includes("digital") || lower.includes("village")) {
    return "pmgdisha";
  }
  if (lower.includes("csc") || lower.includes("locator")) {
    return "csc";
  }
  if (lower.includes("class") || lower.includes("school") || lower.includes("coach") || lower.includes("student")) {
    return "classes";
  }
  return "general";
}

const phaseLabels = {
  achievements: "Achievements",
  pmkvy: "PMKVY Setup",
  pmgdisha: "PMGDISHA",
  csc: "CSC Registry",
  classes: "Classes 1–10",
  general: "Center & Training",
};

const uploadedPhotos = Object.entries(galleryGlob)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([path, src], idx) => {
    const phaseKey = inferPhaseKey(path);
    return {
      id: `aditya-photo-${idx}`,
      src,
      title: formatPhotoTitle(path),
      phaseKey,
      tag: phaseLabels[phaseKey],
    };
  });

const centerPhotos = [
  ...uploadedPhotos,
  {
    id: "csc-registry-proof",
    src: "/docs/csc-locator-aditya.jpg",
    title: "CSC Locator Verification (ID 112225540019)",
    phaseKey: "csc",
    tag: "CSC Registry",
  },
];

export default function AdityaCenterPage({ onBack }) {
  const [proofLightbox, setProofLightbox] = useState(false);
  const [photoIndex, setPhotoIndex] = useState(null);
  const [photoFilter, setPhotoFilter] = useState("All");
  const timelineRef = useRef(null);

  const achievementPhotos = uploadedPhotos.filter(
    (p) => p.phaseKey === "achievements"
  );
  const photoCategories = ["All", "PMKVY Setup", "Achievements", "Center & Training"];
  const filteredGalleryPhotos =
    photoFilter === "All"
      ? uploadedPhotos
      : uploadedPhotos.filter((p) => {
          if (photoFilter === "PMKVY Setup") return p.phaseKey === "pmkvy";
          if (photoFilter === "Achievements") return p.phaseKey === "achievements";
          return p.phaseKey !== "pmkvy" && p.phaseKey !== "achievements";
        });

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".aditya-timeline-fill",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: timelineRef.current,
              start: "top 80%",
              end: "bottom 75%",
              scrub: 0.45,
            },
          }
        );
      });
    },
    { scope: timelineRef }
  );

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setProofLightbox(false);
        setPhotoIndex(null);
      }
      if (photoIndex !== null && centerPhotos.length > 1) {
        if (e.key === "ArrowLeft") {
          setPhotoIndex((p) => (p === null ? null : (p - 1 + centerPhotos.length) % centerPhotos.length));
        }
        if (e.key === "ArrowRight") {
          setPhotoIndex((p) => (p === null ? null : (p + 1) % centerPhotos.length));
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [photoIndex]);

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Sticky Subpage Header */}
      <header className="sticky top-0 z-40 bg-white/92 backdrop-blur-md border-b border-amber-200/70 shadow-2xs">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 rounded-xl border border-stone-200 bg-white px-3.5 py-2 text-xs sm:text-sm font-semibold text-slate-800 hover:border-amber-300 hover:bg-amber-50/70 transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4 text-amber-700" />
            <span>Back to Portfolio</span>
          </button>

          <div className="hidden md:flex items-center gap-2 text-xs font-semibold text-slate-600">
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
            <span>Aditya Skill Development Center · CSC ID: 112225540019</span>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={GMB_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300/80 bg-amber-50/80 px-3 py-2 text-xs font-bold text-amber-950 hover:bg-amber-100 transition-colors whitespace-nowrap"
            >
              <span>Google Profile</span>
              <ExternalLink className="h-3.5 w-3.5 text-amber-700" />
            </a>
            <a
              href={JUSTDIAL_URL}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-yellow-400 to-amber-500 px-3.5 py-2 text-xs font-bold text-slate-950 shadow-xs hover:brightness-105 transition-all whitespace-nowrap"
            >
              <span>Justdial</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </header>

      {/* Hero Overview Banner */}
      <section className="sunlit-hero-bg py-12 sm:py-16 px-4 sm:px-6 border-b border-amber-200/50">
        <div className="mx-auto max-w-6xl space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: EASE_OUT_QUART }}
            className="space-y-4 max-w-3xl"
          >
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100/80 border border-amber-300/80 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-amber-900">
                <Award className="h-3.5 w-3.5 text-amber-700" />
                Foundational Experience · Est. May 2017
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-bold text-emerald-800">
                <MapPin className="h-3.5 w-3.5 text-emerald-600" />
                Govindgarh, Ajmer, Rajasthan
              </span>
            </div>

            <h1 className="font-heading text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.1] text-slate-900">
              Aditya Skill Development{" "}
              <span className="bg-gradient-to-r from-amber-500 via-orange-500 to-emerald-600 bg-clip-text text-transparent">
                Center
              </span>
            </h1>

            <p className="text-sm sm:text-base font-bold uppercase tracking-wider text-amber-800">
              Role: Skill Development &amp; Operations
            </p>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              My professional journey began with Aditya Skill Development Center,
              based in Ajmer, Rajasthan, where I got my first opportunity to work
              in skill development, education, and community empowerment —
              turning operational challenges into meaningful community action.
            </p>

            {/* Live Public Links */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={GMB_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-amber-300/80 bg-white px-4 py-2.5 text-xs sm:text-sm font-bold text-amber-950 shadow-xs hover:bg-amber-50 transition-colors"
              >
                <Globe className="h-4 w-4 text-amber-700" />
                <span>Google Business Profile</span>
                <ExternalLink className="h-3.5 w-3.5 text-amber-700" />
              </a>

              <a
                href={JUSTDIAL_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-yellow-400 to-amber-500 px-4 py-2.5 text-xs sm:text-sm font-bold text-slate-950 shadow-sm shadow-amber-400/25 hover:brightness-105 transition-all"
              >
                <BookOpen className="h-4 w-4" />
                <span>Justdial Listing</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Operational Journey & Readable Program Story + Embedded Visuals */}
      <section className="py-12 sm:py-14 px-4 sm:px-6 border-b border-amber-200/50 bg-white">
        <div className="mx-auto max-w-6xl space-y-8">
          <div className="space-y-2.5 max-w-3xl mx-auto text-center">
            <span className="inline-block rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-700">
              Execution &amp; Impact Story
            </span>
            <h2 className="font-heading text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
              From Center Setup to 3,000+ Citizens Empowered
            </h2>
            <p className="max-w-2xl mx-auto text-sm sm:text-base text-slate-600 leading-relaxed">
              Step-by-step operational journey from launching Govindgarh center
              facilities and rural digital outreach to live community coaching.
            </p>
          </div>

          {/* True Vertical Chronological Timeline */}
          <div ref={timelineRef} className="relative pl-9 sm:pl-14 space-y-7">
            {/* Background Track Rail (left offset 15px on mobile, 21px on sm+) */}
            <div
              aria-hidden="true"
              className="absolute left-[15px] sm:left-[21px] top-6 bottom-6 w-[3px] rounded-full bg-stone-200"
            />
            <div
              aria-hidden="true"
              className="aditya-timeline-fill absolute left-[15px] sm:left-[21px] top-6 bottom-6 w-[3px] origin-top rounded-full bg-gradient-to-b from-amber-400 via-orange-400 to-emerald-500"
            />

            {initiatives.map((item, idx) => {
              const Icon = item.icon;
              const phaseImgs = centerPhotos.filter(
                (p) => p.phaseKey === item.key
              );
              const hasMedia = phaseImgs.length > 0;

              return (
                <motion.article
                  key={item.step}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.3,
                    delay: idx * 0.04,
                    ease: EASE_OUT_QUART,
                  }}
                  className="relative"
                >
                  {/* Numbered Timeline Node on Spine */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-9 sm:-left-14 top-6 flex h-8 w-8 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-white border-2 border-amber-400 shadow-sm ring-4 ring-white font-heading text-xs sm:text-sm font-extrabold text-amber-800"
                  >
                    {item.step}
                  </span>

                  {/* Milestone Card */}
                  <div className="positive-card rounded-2xl p-5 sm:p-6">
                    <div
                      className={
                        hasMedia
                          ? "grid grid-cols-1 lg:grid-cols-12 gap-5 items-start"
                          : "space-y-3"
                      }
                    >
                      <div
                        className={
                          hasMedia ? "lg:col-span-8 space-y-2.5" : "space-y-2.5"
                        }
                      >
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`h-7 w-7 rounded-lg border flex items-center justify-center shrink-0 ${item.tone}`}
                          >
                            <Icon className="h-3.5 w-3.5" />
                          </span>
                          <span className="inline-flex items-center gap-1.5 rounded-md bg-amber-50 border border-amber-200 px-2.5 py-0.5 text-[11px] font-bold text-amber-900">
                            <Calendar className="h-3 w-3 text-amber-700" />
                            Milestone {item.step} · {item.phase}
                          </span>
                        </div>

                        <h3 className="font-heading text-base sm:text-lg font-bold text-slate-900 leading-snug">
                          {item.title}
                        </h3>

                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                          {item.summary}
                        </p>

                        <div className="pt-0.5">
                          <span className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-50 border border-emerald-200 px-2.5 py-1 text-[11px] font-bold text-emerald-800">
                            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                            {item.highlight}
                          </span>
                        </div>
                      </div>

                      {hasMedia && (
                        <div className="lg:col-span-4 space-y-2.5">
                          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                            Milestone Visuals ({phaseImgs.length})
                          </div>
                          <div
                            className={`grid gap-2.5 ${
                              phaseImgs.length === 1
                                ? "grid-cols-1"
                                : "grid-cols-2"
                            }`}
                          >
                            {phaseImgs.slice(0, 4).map((img) => {
                              const globalIdx = centerPhotos.findIndex(
                                (p) => p.id === img.id
                              );
                              return (
                                <button
                                  key={img.id}
                                  type="button"
                                  onClick={() =>
                                    setPhotoIndex(
                                      globalIdx >= 0 ? globalIdx : 0
                                    )
                                  }
                                  className="group relative aspect-[16/10] rounded-xl overflow-hidden border border-stone-200 bg-stone-50 cursor-pointer text-left"
                                >
                                  <img
                                    src={img.src}
                                    alt={img.title}
                                    loading="lazy"
                                    decoding="async"
                                    className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                                  />
                                  <span className="absolute inset-0 bg-slate-950/0 group-hover:bg-slate-950/20 transition-colors flex items-center justify-center">
                                    <Maximize2 className="h-4 w-4 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>

          {/* Center & PMKVY Photos Strip Inside Section */}
          {uploadedPhotos.length > 0 && (
            <div className="rounded-2xl border border-stone-200/90 bg-stone-50/70 p-5 sm:p-6 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-amber-900">
                  <Camera className="h-4 w-4 text-amber-700" />
                  <span>PMKVY, Achievements &amp; Center Photos ({filteredGalleryPhotos.length})</span>
                </div>

                <div className="flex flex-wrap gap-1.5 rounded-xl border border-stone-200 bg-white p-1">
                  {photoCategories.map((cat) => {
                    const isActive = photoFilter === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setPhotoFilter(cat)}
                        className={`relative rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                          isActive
                            ? "text-slate-950 font-bold"
                            : "text-slate-600 hover:text-slate-900"
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="aditya-photo-filter"
                            transition={SPRING_TAB}
                            className="absolute inset-0 rounded-lg bg-gradient-to-r from-yellow-400 to-amber-500 shadow-2xs"
                          />
                        )}
                        <span className="relative z-10">{cat}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {filteredGalleryPhotos.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredGalleryPhotos.map((photo, idx) => {
                    const globalIdx = uploadedPhotos.findIndex(
                      (p) => p.id === photo.id
                    );
                    return (
                      <button
                        key={photo.id}
                        type="button"
                        onClick={() =>
                          setPhotoIndex(globalIdx >= 0 ? globalIdx : idx)
                        }
                        className="group positive-card positive-card-hover rounded-xl overflow-hidden text-left cursor-pointer"
                      >
                        <div className="relative aspect-[16/10] w-full bg-white overflow-hidden">
                          <img
                            src={photo.src}
                            alt={photo.title}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-contain p-1.5 transition-transform duration-300 group-hover:scale-[1.03]"
                          />
                          <span className="absolute top-2.5 left-2.5 rounded-md bg-white/95 border border-amber-200 px-2 py-0.5 text-[10px] font-bold text-amber-900 shadow-2xs">
                            {photo.tag}
                          </span>
                          <span className="absolute top-2.5 right-2.5 inline-flex h-7 w-7 items-center justify-center rounded-lg bg-white/95 border border-stone-200 text-slate-900 opacity-0 group-hover:opacity-100 transition-opacity shadow-xs">
                            <Maximize2 className="h-3.5 w-3.5" />
                          </span>
                        </div>
                        <div className="px-3.5 py-2.5 bg-white border-t border-stone-100 flex items-center justify-between gap-2">
                          <span className="font-heading text-xs sm:text-sm font-bold text-slate-900 truncate">
                            {photo.title}
                          </span>
                          <span className="tabular-nums text-[11px] font-semibold text-amber-700 shrink-0">
                            #{String(idx + 1).padStart(2, "0")}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="rounded-xl border border-dashed border-stone-300 bg-white/70 px-4 py-6 text-center text-xs sm:text-sm text-slate-500">
                  Is category me abhi koi photo uploaded nahi hai —{" "}
                  <code className="font-semibold text-amber-800">
                    src/assets/aditya-center/
                  </code>{" "}
                  me images daalne par yahan automatically show hongi.
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Key Achievements & Tools Used During That Time */}
      <section className="sunlit-band-bg py-12 sm:py-14 px-4 sm:px-6 border-b border-amber-200/50">
        <div className="mx-auto max-w-6xl space-y-10">
          {/* Achievements Block */}
          <div className="space-y-6">
            <div className="space-y-2 max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100/80 border border-amber-300/80 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-900">
                <Sparkles className="h-3.5 w-3.5 text-amber-700" />
                Achievements &amp; Milestones
              </span>
              <h2 className="font-heading text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
                Key Achievements at Aditya Skill Center
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {centerAchievements.map((ach, idx) => {
                const AchIcon = ach.icon;
                return (
                  <motion.div
                    key={ach.title}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{
                      duration: 0.3,
                      delay: idx * 0.04,
                      ease: EASE_OUT_QUART,
                    }}
                    className={`positive-card rounded-2xl border-t-4 ${ach.accent} p-5 space-y-3`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="h-9 w-9 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center shrink-0">
                        <AchIcon className="h-4.5 w-4.5 text-amber-700" />
                      </span>
                      <span className="rounded-md bg-stone-100 border border-stone-200 px-2 py-0.5 text-[10px] font-bold text-slate-700">
                        {ach.tag}
                      </span>
                    </div>
                    <h3 className="font-heading text-base font-extrabold text-slate-900 leading-snug">
                      {ach.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {ach.detail}
                    </p>
                  </motion.div>
                );
              })}
            </div>

            {/* Achievement Images Strip if present */}
            {achievementPhotos.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-1">
                {achievementPhotos.map((img) => {
                  const globalIdx = centerPhotos.findIndex((p) => p.id === img.id);
                  return (
                    <button
                      key={`ach-img-${img.id}`}
                      type="button"
                      onClick={() =>
                        setPhotoIndex(globalIdx >= 0 ? globalIdx : 0)
                      }
                      className="group positive-card positive-card-hover rounded-xl overflow-hidden text-left cursor-pointer"
                    >
                      <div className="aspect-[16/10] w-full bg-white overflow-hidden">
                        <img
                          src={img.src}
                          alt={img.title}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <div className="px-4 py-2.5 bg-white border-t border-stone-100 flex items-center justify-between gap-2">
                        <span className="font-heading text-xs sm:text-sm font-bold text-slate-900 truncate">
                          {img.title}
                        </span>
                        <Maximize2 className="h-3.5 w-3.5 text-amber-700 shrink-0" />
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Tools & Portals Used Block */}
          <div className="positive-card rounded-2xl p-6 sm:p-7 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-stone-100">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700">
                  <Wrench className="h-3.5 w-3.5" />
                  Tools &amp; Portals Used (2017 Onwards)
                </span>
                <h3 className="font-heading text-xl sm:text-2xl font-extrabold text-slate-900 mt-0.5">
                  Platforms Managed Across Operations &amp; Digital Outreach
                </h3>
              </div>
              <span className="text-xs font-semibold text-slate-500">
                {centerTools.length} Active Systems &amp; Portals
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {centerTools.map((tool) => (
                <div
                  key={tool.name}
                  className="group rounded-xl border border-stone-200/80 bg-stone-50/60 p-3.5 flex items-start gap-3 hover:bg-white hover:border-amber-300/80 transition-colors"
                >
                  <span className="h-11 w-11 rounded-xl border border-stone-200/80 bg-white shadow-2xs flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105">
                    {tool.renderIcon()}
                  </span>
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="font-heading text-sm font-bold text-slate-900 truncate">
                      {tool.name}
                    </div>
                    <p className="text-[11px] text-slate-500 truncate">
                      {tool.useCase}
                    </p>
                    <span className="inline-block rounded-md bg-white border border-stone-200 px-2 py-0.5 text-[10px] font-semibold text-amber-800">
                      {tool.category}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Verified CSC Cloud Record & Live Digital Presence */}
      <section className="sunlit-band-bg py-12 sm:py-14 px-4 sm:px-6 border-b border-amber-200/50">
        <div className="mx-auto max-w-6xl space-y-7">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-block rounded-full bg-amber-100/80 border border-amber-300/80 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-900">
              Verified Public Records &amp; Live Presence
            </span>
            <h2 className="font-heading text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
              CSC Registry Proof &amp; Active Profiles
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left: Registry Metadata + Live Directory Links */}
            <div className="lg:col-span-6 positive-card rounded-2xl p-6 space-y-5 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center gap-2.5 pb-3 border-b border-stone-100">
                  <ShieldCheck className="h-5 w-5 text-emerald-600" />
                  <h3 className="font-heading text-lg font-bold text-slate-900">
                    Official CSC Locator Record
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {registryDetails.map((row) => (
                    <div
                      key={row.label}
                      className="rounded-xl bg-stone-50/90 border border-stone-200/80 px-3.5 py-2.5"
                    >
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                        {row.label}
                      </div>
                      <div className="text-xs sm:text-sm font-bold text-slate-900 mt-0.5 tabular-nums">
                        {row.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* External Verification Links */}
              <div className="pt-3 border-t border-stone-100 space-y-2.5">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Live Online Listings
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <a
                    href={GMB_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-xl border border-amber-300/80 bg-amber-50/70 px-4 py-3 flex items-center justify-between hover:bg-amber-100/80 transition-colors"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Globe className="h-4 w-4 text-amber-700 shrink-0" />
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-slate-900 truncate">
                          Google Business Profile
                        </div>
                        <div className="text-[11px] text-slate-600">
                          Verified Live Listing
                        </div>
                      </div>
                    </div>
                    <ExternalLink className="h-4 w-4 text-amber-700 shrink-0" />
                  </a>

                  <a
                    href={JUSTDIAL_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-xl border border-emerald-200 bg-emerald-50/60 px-4 py-3 flex items-center justify-between hover:bg-emerald-100/70 transition-colors"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <BookOpen className="h-4 w-4 text-emerald-700 shrink-0" />
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-slate-900 truncate">
                          Justdial Directory
                        </div>
                        <div className="text-[11px] text-slate-600">
                          Govindgarh, Ajmer
                        </div>
                      </div>
                    </div>
                    <ExternalLink className="h-4 w-4 text-emerald-700 shrink-0" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right: CSC Locator Screenshot Card */}
            <div className="lg:col-span-6 positive-card rounded-2xl overflow-hidden flex flex-col justify-between">
              <div
                onClick={() => setProofLightbox(true)}
                className="group relative flex-1 min-h-[16rem] bg-stone-100 overflow-hidden cursor-pointer"
              >
                <img
                  src="/docs/csc-locator-aditya.jpg"
                  alt="CSC Locator Registry Entry for Aditya Skill Development Centre (ID 112225540019)"
                  className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-lg bg-white/95 border border-stone-200 px-3 py-1.5 text-xs font-bold text-slate-900 shadow-xs">
                  <Maximize2 className="h-3.5 w-3.5 text-amber-700" />
                  Zoom Registry Proof
                </span>
              </div>

              <div className="px-5 py-4 bg-white border-t border-stone-100 flex items-center justify-between gap-3 text-xs text-slate-600">
                <span>
                  Source: <strong className="text-slate-900">locator.csccloud.in</strong>{" "}
                  (Row ID 112225540019)
                </span>
                <button
                  type="button"
                  onClick={() => setProofLightbox(true)}
                  className="font-bold text-amber-700 hover:text-amber-800 cursor-pointer shrink-0"
                >
                  Inspect Fullscreen →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Practical Exposure & Core Takeaways */}
      <section className="py-12 px-4 sm:px-6 bg-white">
        <div className="mx-auto max-w-6xl">
          <div className="positive-card rounded-2xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-5 space-y-2.5">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-700">
                <Users className="h-4 w-4" />
                Leadership Foundation
              </span>
              <h3 className="font-heading text-2xl font-extrabold text-slate-900">
                Foundation That Shapes My Journey Today
              </h3>
              <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                Looking back, Aditya Skill Development Center was much more than
                just the beginning of my career. It taught me how to work through
                challenges, manage responsibilities, identify opportunities, and
                turn an idea into meaningful action — building the foundation in
                operations, coordination, and community engagement that continues
                to guide my work today.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {operationalLearnings.map((item) => (
                <div
                  key={item}
                  className="rounded-xl bg-stone-50 border border-stone-200/80 px-4 py-3 flex items-start gap-2.5 text-xs sm:text-sm font-medium text-slate-800"
                >
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Back Navigation */}
          <div className="mt-8 flex justify-center">
            <MagneticAction
              as="button"
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-yellow-400 to-amber-500 px-6 py-3 text-sm font-bold text-slate-950 shadow-sm shadow-amber-400/30 hover:brightness-105 cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Return to Main Portfolio</span>
            </MagneticAction>
          </div>
        </div>
      </section>

      {/* Lightbox for CSC Locator Proof */}
      <AnimatePresence>
        {proofLightbox && (
          <motion.div
            key="proof-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setProofLightbox(false)}
            className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.2, ease: EASE_OUT_QUART }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl rounded-2xl bg-white border border-amber-200 p-3 sm:p-4 shadow-2xl space-y-3"
            >
              <div className="flex items-center justify-between gap-3 px-1">
                <span className="text-xs sm:text-sm font-bold text-slate-900">
                  CSC Locator Registry — ID 112225540019 (Aditya Skill Development Centre)
                </span>
                <button
                  type="button"
                  onClick={() => setProofLightbox(false)}
                  aria-label="Close Registry Proof"
                  className="rounded-lg border border-stone-200 p-1.5 text-slate-600 hover:bg-amber-50 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <img
                src="/docs/csc-locator-aditya.jpg"
                alt="CSC Locator Registry Fullscreen Proof"
                className="w-full max-h-[78vh] object-contain rounded-xl border border-stone-200"
              />
            </motion.div>
          </motion.div>
        )}

        {photoIndex !== null && centerPhotos[photoIndex] && (
          <motion.div
            key="center-photo-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setPhotoIndex(null)}
            className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.2, ease: EASE_OUT_QUART }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl rounded-2xl bg-white border border-amber-200 p-3 sm:p-4 shadow-2xl space-y-3"
            >
              <div className="flex items-center justify-between gap-3 px-1">
                <span className="text-xs sm:text-sm font-bold text-slate-900 truncate">
                  {centerPhotos[photoIndex].title} ({photoIndex + 1} / {centerPhotos.length})
                </span>
                <div className="flex items-center gap-2 shrink-0">
                  {centerPhotos.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setPhotoIndex(
                            (p) => (p - 1 + centerPhotos.length) % centerPhotos.length
                          )
                        }
                        aria-label="Previous photo"
                        className="rounded-lg border border-stone-200 p-1.5 text-slate-600 hover:bg-amber-50 cursor-pointer"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setPhotoIndex((p) => (p + 1) % centerPhotos.length)
                        }
                        aria-label="Next photo"
                        className="rounded-lg border border-stone-200 p-1.5 text-slate-600 hover:bg-amber-50 cursor-pointer"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </>
                  )}
                  <button
                    type="button"
                    onClick={() => setPhotoIndex(null)}
                    aria-label="Close photo preview"
                    className="rounded-lg border border-stone-200 p-1.5 text-slate-600 hover:bg-amber-50 cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <img
                src={centerPhotos[photoIndex].src}
                alt={centerPhotos[photoIndex].title}
                className="w-full max-h-[78vh] object-contain rounded-xl border border-stone-200"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
