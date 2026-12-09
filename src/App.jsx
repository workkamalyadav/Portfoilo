import { useState, useEffect, useCallback, lazy, Suspense } from "react";
import { MotionConfig } from "motion/react";
import { LenisProvider } from "./lib/lenisContext";
import { SectionBridge } from "./components/MotionEffects";
import PageLoader from "./components/PageLoader";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import WorkSection from "./components/WorkSection";
import AboutSkillsProcess from "./components/AboutSkillsProcess";
import GallerySection from "./components/GallerySection";
import GraphicsSection from "./components/GraphicsSection";
import ContactFooter from "./components/ContactFooter";

const FlipbookPage = lazy(() => import("./components/FlipbookPage"));
const AdityaCenterPage = lazy(() => import("./components/AdityaCenterPage"));

function getViewFromHash() {
  if (typeof window === "undefined") return "home";
  if (window.location.hash === "#/flipbook") return "flipbook";
  if (window.location.hash === "#/aditya-skill-center") return "aditya-center";
  return "home";
}

export default function App() {
  const [view, setView] = useState(getViewFromHash);

  const [loading, setLoading] = useState(() => {
    if (typeof window === "undefined") return false;
    if (getViewFromHash() !== "home") return false;
    return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  useEffect(() => {
    const onHashChange = () => {
      setView(getViewFromHash());
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const openFlipbook = useCallback(() => {
    window.location.hash = "#/flipbook";
    setView("flipbook");
    window.scrollTo(0, 0);
  }, []);

  const openAdityaCenter = useCallback(() => {
    window.location.hash = "#/aditya-skill-center";
    setView("aditya-center");
    window.scrollTo(0, 0);
  }, []);

  const closeSubpage = useCallback(() => {
    window.location.hash = "";
    setView("home");
    window.scrollTo(0, 0);
  }, []);

  const handleLoaderFinish = useCallback(() => {
    setLoading(false);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      {view === "flipbook" ? (
        <Suspense
          fallback={
            <div className="min-h-screen sunlit-hero-bg flex items-center justify-center text-sm font-semibold text-slate-600">
              Loading PDF Flipbook...
            </div>
          }
        >
          <FlipbookPage onBack={closeSubpage} />
        </Suspense>
      ) : view === "aditya-center" ? (
        <Suspense
          fallback={
            <div className="min-h-screen sunlit-hero-bg flex items-center justify-center text-sm font-semibold text-slate-600">
              Loading Aditya Skill Development Center...
            </div>
          }
        >
          <AdityaCenterPage onBack={closeSubpage} />
        </Suspense>
      ) : (
        <LenisProvider>
          <PageLoader isVisible={loading} onFinish={handleLoaderFinish} />
          <div className="min-h-screen bg-white text-slate-900">
            <Navbar onOpenFlipbook={openFlipbook} />
            <main>
              <Hero ready={!loading} onOpenFlipbook={openFlipbook} />
              <SectionBridge tone="amber" />
              <WorkSection />
              <SectionBridge tone="emerald" />
              <AboutSkillsProcess onOpenAdityaCenter={openAdityaCenter} />
              <SectionBridge tone="amber" />
              <GallerySection />
              <SectionBridge tone="emerald" />
              <GraphicsSection />
              <SectionBridge tone="amber" />
            </main>
            <ContactFooter />
          </div>
        </LenisProvider>
      )}
    </MotionConfig>
  );
}
