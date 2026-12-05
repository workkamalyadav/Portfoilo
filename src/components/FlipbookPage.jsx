import { useState, useEffect, useRef, useCallback } from "react";
import {
  ArrowLeft,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Columns2,
  Download,
  FileText,
  Maximize2,
  Minimize2,
  Square,
  Upload,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { GlobalWorkerOptions, getDocument } from "pdfjs-dist";
import pdfWorkerUrl from "pdfjs-dist/build/pdf.worker.min.mjs?url";
import { portfolioData } from "../data/portfolioData";
import { EASE_OUT_QUART } from "../lib/motionTokens";
import { MagneticAction } from "./MotionEffects";

GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

/**
 * Interactive 3D PDF Flipbook Page.
 * Renders real PDF pages via pdfjs-dist onto high-DPI images and presents them
 * as a 3D page-turning book (2-page desktop spread or single-page mode),
 * with drag-and-drop / file-picker upload for any local PDF.
 */
const DEFAULT_PDF_URL = "/docs/kamal-yadav-portfolio.pdf";

export default function FlipbookPage({ onBack }) {
  const { personal } = portfolioData;
  const [pdfSource, setPdfSource] = useState(
    () => personal.flipbookPdfUrl || DEFAULT_PDF_URL
  );
  const [pdfBytes, setPdfBytes] = useState(null);
  const [pdfTitle, setPdfTitle] = useState("Kamal Yadav — Portfolio & Ops Deck");
  const [pages, setPages] = useState([]);
  const [aspectRatio, setAspectRatio] = useState(595 / 842);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [isParsing, setIsParsing] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");

  const [spreadMode, setSpreadMode] = useState(() =>
    typeof window !== "undefined" && window.innerWidth >= 900 ? "double" : "single"
  );
  const [pageIndex, setPageIndex] = useState(0);
  const [flipDirection, setFlipDirection] = useState(1);
  const [zoom, setZoom] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isDraggingFile, setIsDraggingFile] = useState(false);

  const stageRef = useRef(null);
  const fileInputRef = useRef(null);
  const objectUrlRef = useRef(null);

  const stepSize = spreadMode === "double" ? 2 : 1;

  // Render all PDF pages to crisp high-DPI data URLs
  useEffect(() => {
    let cancelled = false;

    async function loadPdf() {
      setIsParsing(true);
      setErrorMsg("");
      setLoadingProgress(5);
      setPages([]);
      setPageIndex(0);

      try {
        let dataBytes;
        if (pdfBytes) {
          dataBytes = pdfBytes.slice();
        } else {
          const targetUrl =
            pdfSource || personal.flipbookPdfUrl || DEFAULT_PDF_URL;
          const res = await fetch(targetUrl);
          if (!res.ok) {
            throw new Error(`Could not fetch PDF (${res.status})`);
          }
          const buf = await res.arrayBuffer();
          dataBytes = new Uint8Array(buf);
        }

        const loadingTask = getDocument({ data: dataBytes });
        const pdf = await loadingTask.promise;
        if (cancelled) return;

        const rendered = [];
        const total = pdf.numPages;

        for (let i = 1; i <= total; i++) {
          const page = await pdf.getPage(i);
          if (cancelled) return;

          const baseViewport = page.getViewport({ scale: 1 });
          if (i === 1) {
            const ratio = baseViewport.width / baseViewport.height;
            setAspectRatio(ratio);
            if (ratio > 1.15) {
              // Landscape slide decks look cleanest in single-page view
              setSpreadMode("single");
            }
          }

          const renderScale = Math.min(2.2, Math.max(1.5, 1400 / baseViewport.width));
          const viewport = page.getViewport({ scale: renderScale });

          const canvas = document.createElement("canvas");
          canvas.width = Math.floor(viewport.width);
          canvas.height = Math.floor(viewport.height);
          const ctx = canvas.getContext("2d");

          await page.render({ canvasContext: ctx, viewport }).promise;
          if (cancelled) return;

          rendered.push({
            pageNumber: i,
            src: canvas.toDataURL("image/jpeg", 0.92),
            width: viewport.width,
            height: viewport.height,
          });

          setLoadingProgress(Math.round((i / total) * 100));
        }

        if (!cancelled) {
          setPages(rendered);
          setIsParsing(false);
        }
      } catch (err) {
        if (!cancelled) {
          setErrorMsg(
            err?.message || "Could not load this PDF file. Please try another PDF."
          );
          setIsParsing(false);
        }
      }
    }

    loadPdf();

    return () => {
      cancelled = true;
    };
  }, [pdfSource, pdfBytes, personal.flipbookPdfUrl]);

  useEffect(() => {
    return () => {
      if (objectUrlRef.current) {
        URL.revokeObjectURL(objectUrlRef.current);
      }
    };
  }, []);

  const maxIndex = Math.max(0, pages.length - stepSize);
  const canPrev = pageIndex > 0;
  const canNext =
    spreadMode === "double"
      ? pageIndex + 2 < pages.length
      : pageIndex + 1 < pages.length;

  const goPrev = useCallback(() => {
    if (!canPrev) return;
    setFlipDirection(-1);
    setPageIndex((prev) => Math.max(0, prev - stepSize));
  }, [canPrev, stepSize]);

  const goNext = useCallback(() => {
    if (!canNext) return;
    setFlipDirection(1);
    setPageIndex((prev) => Math.min(pages.length - 1, prev + stepSize));
  }, [canNext, pages.length, stepSize]);

  // Keyboard arrow navigation
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [goPrev, goNext]);

  const handleFileSelect = async (file) => {
    if (!file || file.type !== "application/pdf") {
      setErrorMsg("Please select a valid .pdf file.");
      return;
    }
    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current);
    }
    const url = URL.createObjectURL(file);
    objectUrlRef.current = url;
    const buf = await file.arrayBuffer();
    setPdfTitle(file.name.replace(/\.pdf$/i, ""));
    setPdfSource(url);
    setPdfBytes(new Uint8Array(buf));
  };

  const toggleFullscreen = () => {
    if (!stageRef.current) return;
    if (!document.fullscreenElement) {
      stageRef.current.requestFullscreen?.();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen?.();
      setIsFullscreen(false);
    }
  };

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  const leftPage = pages[pageIndex];
  const rightPage = spreadMode === "double" ? pages[pageIndex + 1] : null;

  return (
    <div className="min-h-screen sunlit-hero-bg text-slate-900 flex flex-col">
      {/* Top Flipbook Header Bar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-amber-200/70 shadow-xs">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-3.5 py-2 text-xs sm:text-sm font-semibold text-slate-800 hover:border-amber-300 hover:bg-amber-50 transition-colors cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4 text-amber-700" />
              <span>Back to Portfolio</span>
            </button>

            <div className="hidden sm:flex items-center gap-2.5 pl-2 border-l border-stone-200">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-yellow-400 to-amber-500 text-slate-950">
                <BookOpen className="h-4 w-4" />
              </span>
              <div className="leading-tight">
                <div className="font-heading text-sm font-bold text-slate-900 truncate max-w-[220px] md:max-w-xs">
                  {pdfTitle}
                </div>
                <div className="text-[11px] font-medium text-slate-500">
                  Interactive 3D PDF Flipbook
                </div>
              </div>
            </div>
          </div>

          {/* Right Toolbar Actions */}
          <div className="flex flex-wrap items-center gap-2">
            <input
              ref={fileInputRef}
              type="file"
              accept="application/pdf"
              onChange={(e) => handleFileSelect(e.target.files?.[0])}
              className="hidden"
            />

            <MagneticAction
              as="button"
              type="button"
              onClick={() => fileInputRef.current?.click()}
              strength={0.12}
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-yellow-400 to-amber-500 px-3.5 py-2 text-xs font-bold text-slate-950 shadow-xs shadow-amber-400/25 hover:brightness-105 cursor-pointer"
            >
              <Upload className="relative z-10 h-3.5 w-3.5" />
              <span className="relative z-10">Open Your PDF</span>
            </MagneticAction>

            <a
              href={pdfSource}
              download={`${pdfTitle}.pdf`}
              className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:border-emerald-300 hover:bg-emerald-50/60 transition-colors"
            >
              <Download className="h-3.5 w-3.5 text-emerald-600" />
              <span className="hidden sm:inline">Download</span>
            </a>
          </div>
        </div>
      </header>

      {/* Main Book Stage */}
      <main
        ref={stageRef}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDraggingFile(true);
        }}
        onDragLeave={() => setIsDraggingFile(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDraggingFile(false);
          handleFileSelect(e.dataTransfer.files?.[0]);
        }}
        className={`flex-1 flex flex-col items-center justify-between px-4 sm:px-6 py-6 sm:py-8 relative ${
          isFullscreen ? "bg-[#FFFDF5] overflow-y-auto" : ""
        }`}
      >
        {/* Drag-and-Drop Overlay */}
        {isDraggingFile && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-amber-500/15 backdrop-blur-xs border-4 border-dashed border-amber-500 m-4 rounded-3xl pointer-events-none">
            <div className="rounded-2xl bg-white px-8 py-6 text-center shadow-xl border border-amber-300">
              <FileText className="h-10 w-10 text-amber-500 mx-auto mb-2" />
              <div className="font-heading text-lg font-bold text-slate-900">
                Drop your PDF to open in Flipbook
              </div>
            </div>
          </div>
        )}

        {/* Controls Bar */}
        <div className="w-full max-w-5xl flex flex-wrap items-center justify-between gap-3 mb-5">
          <div className="flex items-center gap-2 text-xs text-slate-600">
            <span className="rounded-full bg-amber-100/80 border border-amber-300/80 px-3 py-1 font-bold text-amber-900 tabular-nums">
              {pages.length > 0
                ? spreadMode === "double" && rightPage
                  ? `Pages ${pageIndex + 1}–${pageIndex + 2} of ${pages.length}`
                  : `Page ${pageIndex + 1} of ${pages.length}`
                : "Loading PDF..."}
            </span>
            <span className="hidden md:inline text-slate-500">
              Click page edges or press ← / → to flip
            </span>
          </div>

          <div className="flex items-center gap-2">
            {/* Single / Double Spread Toggle */}
            <div className="inline-flex rounded-xl border border-stone-200 bg-white p-1 shadow-xs">
              <button
                type="button"
                onClick={() => {
                  setSpreadMode("single");
                }}
                title="Single Page View"
                className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold cursor-pointer ${
                  spreadMode === "single"
                    ? "bg-amber-400 text-slate-950 font-bold"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <Square className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Single</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setSpreadMode("double");
                  setPageIndex((p) => (p % 2 === 0 ? p : Math.max(0, p - 1)));
                }}
                title="2-Page Book Spread"
                className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold cursor-pointer ${
                  spreadMode === "double"
                    ? "bg-amber-400 text-slate-950 font-bold"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <Columns2 className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Spread</span>
              </button>
            </div>

            {/* Zoom Controls */}
            <div className="inline-flex items-center gap-1 rounded-xl border border-stone-200 bg-white px-2 py-1 shadow-xs">
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(0.75, +(z - 0.15).toFixed(2)))}
                aria-label="Zoom out"
                className="p-1 text-slate-600 hover:text-slate-900 cursor-pointer"
              >
                <ZoomOut className="h-3.5 w-3.5" />
              </button>
              <span className="tabular-nums text-xs font-semibold text-slate-700 w-10 text-center">
                {Math.round(zoom * 100)}%
              </span>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(1.45, +(z + 0.15).toFixed(2)))}
                aria-label="Zoom in"
                className="p-1 text-slate-600 hover:text-slate-900 cursor-pointer"
              >
                <ZoomIn className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Fullscreen */}
            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label="Toggle fullscreen"
              className="rounded-xl border border-stone-200 bg-white p-2 text-slate-700 hover:border-amber-300 hover:bg-amber-50 shadow-xs cursor-pointer"
            >
              {isFullscreen ? (
                <Minimize2 className="h-4 w-4" />
              ) : (
                <Maximize2 className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* 3D Book Stage */}
        <div className="w-full flex-1 flex items-center justify-center my-auto">
          {isParsing ? (
            <div className="positive-card rounded-2xl p-8 w-full max-w-md text-center space-y-4">
              <div className="mx-auto h-12 w-12 rounded-xl bg-amber-100 border border-amber-300 flex items-center justify-center">
                <BookOpen className="h-6 w-6 text-amber-700 animate-pulse" />
              </div>
              <div className="space-y-1">
                <div className="font-heading text-base font-bold text-slate-900">
                  Preparing 3D Flipbook...
                </div>
                <div className="text-xs text-slate-500 tabular-nums">
                  Rendering PDF pages ({loadingProgress}%)
                </div>
              </div>
              <div className="h-2 w-full rounded-full bg-stone-200 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-yellow-400 via-amber-500 to-emerald-500 transition-all duration-200"
                  style={{ width: `${loadingProgress}%` }}
                />
              </div>
            </div>
          ) : errorMsg ? (
            <div className="positive-card rounded-2xl p-8 max-w-md text-center space-y-4 border-orange-200">
              <div className="font-heading text-lg font-bold text-slate-900">
                Unable to render PDF
              </div>
              <p className="text-sm text-slate-600">{errorMsg}</p>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="rounded-xl bg-gradient-to-r from-yellow-400 to-amber-500 px-5 py-2.5 text-sm font-bold text-slate-950 cursor-pointer"
              >
                Choose Another PDF
              </button>
            </div>
          ) : (
            <div className="relative w-full flex items-center justify-center gap-3 sm:gap-5">
              {/* Prev Arrow */}
              <button
                type="button"
                onClick={goPrev}
                disabled={!canPrev}
                aria-label="Previous page"
                className="hidden sm:inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-stone-200 bg-white text-slate-900 shadow-sm hover:border-amber-400 hover:bg-amber-50 disabled:opacity-35 disabled:cursor-not-allowed transition-all cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              {/* 3D Perspective Book Container */}
              <div
                style={{
                  perspective: "2200px",
                  transform: `scale(${zoom})`,
                  transformOrigin: "center center",
                  transition: "transform 240ms cubic-bezier(0.22, 1, 0.36, 1)",
                }}
                className="relative"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={`${spreadMode}-${pageIndex}`}
                    initial={{
                      opacity: 0.7,
                      rotateY: flipDirection > 0 ? 18 : -18,
                      scale: 0.985,
                    }}
                    animate={{
                      opacity: 1,
                      rotateY: 0,
                      scale: 1,
                    }}
                    exit={{
                      opacity: 0.5,
                      rotateY: flipDirection > 0 ? -16 : 16,
                      scale: 0.985,
                    }}
                    transition={{ duration: 0.42, ease: EASE_OUT_QUART }}
                    style={{ transformStyle: "preserve-3d" }}
                    className={`relative rounded-2xl bg-stone-100 p-2 sm:p-3 border border-amber-200/80 shadow-[0_28px_60px_-15px_rgba(15,23,42,0.22)] ${
                      spreadMode === "double" && rightPage
                        ? "grid grid-cols-2 gap-0"
                        : "inline-block"
                    }`}
                  >
                    {/* Left / Single Page */}
                    {leftPage && (
                      <div
                        onClick={
                          spreadMode === "double" && canPrev
                            ? goPrev
                            : canNext
                            ? goNext
                            : undefined
                        }
                        style={{
                          aspectRatio: `${aspectRatio}`,
                        }}
                        className={`relative h-[54vh] sm:h-[62vh] max-h-[680px] bg-white overflow-hidden select-none ${
                          spreadMode === "double" && rightPage
                            ? "rounded-l-xl border-r border-stone-200 cursor-pointer"
                            : "rounded-xl cursor-pointer"
                        }`}
                      >
                        <img
                          src={leftPage.src}
                          alt={`Page ${leftPage.pageNumber}`}
                          className="h-full w-full object-contain bg-white"
                          draggable={false}
                        />
                        {/* Center Book Binding Inner Shadow */}
                        {spreadMode === "double" && rightPage && (
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-slate-900/12 to-transparent"
                          />
                        )}
                      </div>
                    )}

                    {/* Right Page (Spread Mode) */}
                    {spreadMode === "double" && rightPage && (
                      <div
                        onClick={canNext ? goNext : undefined}
                        style={{
                          aspectRatio: `${aspectRatio}`,
                        }}
                        className="relative h-[54vh] sm:h-[62vh] max-h-[680px] bg-white rounded-r-xl overflow-hidden select-none cursor-pointer group"
                      >
                        <img
                          src={rightPage.src}
                          alt={`Page ${rightPage.pageNumber}`}
                          className="h-full w-full object-contain bg-white"
                          draggable={false}
                        />
                        {/* Center Book Binding Inner Shadow */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-slate-900/12 to-transparent"
                        />
                        {/* Subtle Corner Curl Hint */}
                        {canNext && (
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute bottom-0 right-0 h-8 w-8 bg-gradient-to-tl from-amber-300/45 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"
                          />
                        )}
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Next Arrow */}
              <button
                type="button"
                onClick={goNext}
                disabled={!canNext}
                aria-label="Next page"
                className="hidden sm:inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-stone-200 bg-white text-slate-900 shadow-sm hover:border-amber-400 hover:bg-amber-50 disabled:opacity-35 disabled:cursor-not-allowed transition-all cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          )}
        </div>

        {/* Bottom Page Thumbnails + Mobile Controls */}
        {!isParsing && pages.length > 0 && (
          <div className="w-full max-w-5xl mt-5 space-y-3">
            {/* Mobile Prev / Next */}
            <div className="flex sm:hidden items-center justify-center gap-3">
              <button
                type="button"
                onClick={goPrev}
                disabled={!canPrev}
                className="inline-flex items-center gap-1 rounded-xl border border-stone-200 bg-white px-4 py-2 text-xs font-semibold text-slate-900 disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" />
                Prev
              </button>
              <button
                type="button"
                onClick={goNext}
                disabled={!canNext}
                className="inline-flex items-center gap-1 rounded-xl border border-stone-200 bg-white px-4 py-2 text-xs font-semibold text-slate-900 disabled:opacity-40"
              >
                Next
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            {/* Thumbnail Strip */}
            <div className="flex items-center justify-center gap-2 overflow-x-auto py-1 px-2">
              {pages.map((p, idx) => {
                const isActive =
                  spreadMode === "double"
                    ? idx === pageIndex || idx === pageIndex + 1
                    : idx === pageIndex;
                return (
                  <button
                    key={p.pageNumber}
                    type="button"
                    onClick={() => {
                      const targetIdx =
                        spreadMode === "double" ? idx - (idx % 2) : idx;
                      setFlipDirection(targetIdx >= pageIndex ? 1 : -1);
                      setPageIndex(Math.min(maxIndex, Math.max(0, targetIdx)));
                    }}
                    className={`relative shrink-0 rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                      isActive
                        ? "border-amber-500 shadow-md scale-105"
                        : "border-stone-200 opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={p.src}
                      alt={`Thumbnail ${p.pageNumber}`}
                      className="h-14 w-auto object-cover bg-white"
                    />
                    <span className="absolute bottom-0.5 right-0.5 rounded bg-slate-900/75 px-1 text-[9px] font-bold text-white tabular-nums">
                      {p.pageNumber}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
