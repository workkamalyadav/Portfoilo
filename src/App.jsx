import { useState, useCallback } from "react";
import { MotionConfig } from "motion/react";
import { LenisProvider } from "./lib/lenisContext";
import PageLoader from "./components/PageLoader";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import WorkSection from "./components/WorkSection";
import AboutSkillsProcess from "./components/AboutSkillsProcess";
import ContactFooter from "./components/ContactFooter";

export default function App() {
  const [loading, setLoading] = useState(() => {
    if (typeof window === "undefined") return false;
    return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  const handleLoaderFinish = useCallback(() => {
    setLoading(false);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <LenisProvider>
        <PageLoader isVisible={loading} onFinish={handleLoaderFinish} />
        <div className="min-h-screen bg-white text-slate-900">
          <Navbar />
          <main>
            <Hero ready={!loading} />
            <WorkSection />
            <AboutSkillsProcess />
          </main>
          <ContactFooter />
        </div>
      </LenisProvider>
    </MotionConfig>
  );
}
