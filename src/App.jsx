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

export default function App() {
  const [view, setView] = useState(() =>
    typeof window !== "undefined" && window.location.hash === "#/flipbook"
      ? "flipbook"
      : "home"
  );

  const [loading, setLoading] = useState(() => {
    if (typeof window === "undefined") return false;
    if (window.location.hash === "#/flipbook") return false;
    return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  useEffect(() => {
    const onHashChange = () => {
      const isFlipbook = window.location.hash === "#/flipbook";
      setView(isFlipbook ? "flipbook" : "home");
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

  const closeFlipbook = useCallback(() => {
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
          <FlipbookPage onBack={closeFlipbook} />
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
              <AboutSkillsProcess />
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
