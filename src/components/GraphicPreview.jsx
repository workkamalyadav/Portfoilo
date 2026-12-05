/**
 * Renders either a user-provided image file (if `item.image` is set)
 * or a high-craft, format-accurate Graphic Design artwork specimen
 * (Poster, Web Banner, Social Cover Image, or Blog Thumbnail).
 */
export default function GraphicPreview({ item, isModal = false }) {
  if (item.image) {
    return (
      <img
        src={item.image}
        alt={item.title}
        loading={isModal ? "eager" : "lazy"}
        className="h-full w-full object-cover"
      />
    );
  }

  const sizeClass = isModal ? "scale-100" : "";

  if (item.previewType === "poster-summit") {
    return (
      <div
        className={`relative h-full w-full bg-[#111827] text-white p-5 flex items-center justify-center overflow-hidden ${sizeClass}`}
      >
        <div className="absolute -top-10 -right-10 h-36 w-36 rounded-full bg-amber-400/25 blur-2xl" />
        <div className="absolute -bottom-10 -left-10 h-36 w-36 rounded-full bg-emerald-400/20 blur-2xl" />

        {/* Framed Portrait Poster Inside Stage */}
        <div className="relative h-full aspect-[3/4] rounded-lg bg-gradient-to-b from-[#182238] to-[#0B1120] border border-amber-300/35 p-3.5 flex flex-col justify-between shadow-2xl">
          <div className="flex items-center justify-between text-[8px] font-bold uppercase tracking-[0.2em] text-amber-300">
            <span>Annual Summit</span>
            <span>2026</span>
          </div>
          <div className="space-y-1.5">
            <div className="h-0.5 w-8 bg-amber-400" />
            <div className="font-heading text-base sm:text-lg font-extrabold leading-[1.05] tracking-tight">
              OPERATIONS
              <span className="block text-amber-400">EXCELLENCE</span>
            </div>
            <p className="text-[8px] text-slate-300 leading-snug">
              Scale · SLA Governance · P&amp;L Leadership
            </p>
          </div>
          <div className="flex items-center justify-between pt-2 border-t border-white/10 text-[8px] text-slate-300">
            <span>Jaipur HQ</span>
            <span className="rounded bg-amber-400 px-1.5 py-0.5 font-bold text-slate-950">
              KEYNOTE
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (item.previewType === "poster-campaign") {
    return (
      <div className="relative h-full w-full bg-[#FFF7E6] p-5 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_25%,rgba(250,204,21,0.35),transparent_55%)]" />
        <div className="relative h-full aspect-[3/4] rounded-lg bg-white border border-amber-300 p-3.5 flex flex-col justify-between shadow-lg">
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-emerald-600 px-2 py-0.5 text-[8px] font-bold text-white uppercase">
              Launch Edition
            </span>
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
          </div>
          <div className="my-auto rounded-lg bg-gradient-to-br from-amber-400 via-yellow-300 to-orange-400 p-3 text-slate-950">
            <div className="text-[8px] font-bold uppercase tracking-wider">
              Brand Visual Series
            </div>
            <div className="font-heading text-base font-extrabold leading-tight mt-0.5">
              SMART OPS PLAYBOOK
            </div>
          </div>
          <div className="flex items-center justify-between text-[8px] font-semibold text-slate-600">
            <span>Print + Social</span>
            <span className="text-amber-700 font-bold">1080×1440</span>
          </div>
        </div>
      </div>
    );
  }

  if (item.previewType === "banner-web") {
    return (
      <div className="relative h-full w-full bg-slate-100 p-5 flex items-center justify-center overflow-hidden">
        {/* Wide Web Banner Frame */}
        <div className="w-full rounded-xl bg-gradient-to-r from-[#0F172A] via-[#1E293B] to-[#064E3B] border border-white/20 p-4 sm:p-5 text-white shadow-xl space-y-3">
          <div className="flex items-center justify-between text-[9px] text-amber-300 font-bold uppercase tracking-widest">
            <span>Hero Banner · 1920×640</span>
            <span className="rounded bg-emerald-400/20 px-2 py-0.5 text-emerald-200">
              Web Campaign
            </span>
          </div>
          <div className="grid grid-cols-12 gap-3 items-center">
            <div className="col-span-8 space-y-1.5">
              <div className="font-heading text-base sm:text-lg font-extrabold leading-tight">
                Faster Fulfillment.{" "}
                <span className="text-amber-400">Zero Bottlenecks.</span>
              </div>
              <p className="text-[10px] text-slate-300">
                Enterprise logistics &amp; automated SLA control banner.
              </p>
            </div>
            <div className="col-span-4 flex justify-end">
              <span className="rounded-lg bg-gradient-to-r from-yellow-400 to-amber-500 px-3 py-1.5 text-[10px] font-extrabold text-slate-950">
                Explore →
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (item.previewType === "cover-executive") {
    return (
      <div className="relative h-full w-full bg-[#F8FAFC] p-5 flex flex-col justify-center overflow-hidden">
        {/* LinkedIn Cover Mockup */}
        <div className="w-full rounded-xl border border-stone-200 bg-white overflow-hidden shadow-md">
          <div className="relative h-24 sm:h-28 bg-gradient-to-r from-amber-400 via-yellow-300 to-emerald-400 p-4 flex items-center justify-end">
            <div className="text-right space-y-0.5">
              <div className="text-[9px] font-bold uppercase tracking-widest text-slate-900/75">
                Cover Art · Safe-Zone Ready
              </div>
              <div className="font-heading text-sm sm:text-base font-extrabold text-slate-950">
                Process · P&amp;L · Leadership
              </div>
            </div>
            {/* Avatar Safe-Zone Marker */}
            <div className="absolute -bottom-5 left-4 h-11 w-11 rounded-full bg-slate-900 border-2 border-white flex items-center justify-center text-xs font-bold text-amber-300">
              KY
            </div>
          </div>
          <div className="pt-6 pb-3 px-4 flex items-center justify-between text-[10px] text-slate-500">
            <span className="font-semibold text-slate-800">
              LinkedIn Profile &amp; Brand Header
            </span>
            <span>1584 × 396 px</span>
          </div>
        </div>
      </div>
    );
  }

  if (item.previewType === "thumb-ops") {
    return (
      <div className="relative h-full w-full bg-amber-50/70 p-4 sm:p-5 flex items-center justify-center overflow-hidden">
        {/* 16:9 Blog Thumbnail */}
        <div className="w-full aspect-[16/9] rounded-xl bg-gradient-to-br from-slate-900 to-slate-800 p-4 sm:p-5 text-white flex flex-col justify-between border border-amber-400/30 shadow-lg">
          <div className="flex items-center justify-between">
            <span className="rounded-md bg-amber-400 px-2 py-0.5 text-[9px] font-extrabold text-slate-950 uppercase">
              Blog Thumbnail
            </span>
            <span className="text-[10px] font-semibold text-emerald-300">
              1200 × 630
            </span>
          </div>
          <div className="space-y-1">
            <div className="font-heading text-base sm:text-lg font-extrabold leading-snug">
              How We Lifted Regional SLA from{" "}
              <span className="text-amber-400">86% → 99.2%</span>
            </div>
            <div className="text-[10px] text-slate-300">
              5 Practical SOP Frameworks for Operations Leaders
            </div>
          </div>
          <div className="flex items-center gap-2 text-[9px] text-slate-400">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span>Kamal Yadav · Ops Playbook</span>
          </div>
        </div>
      </div>
    );
  }

  // thumb-growth
  return (
    <div className="relative h-full w-full bg-emerald-50/60 p-4 sm:p-5 flex items-center justify-center overflow-hidden">
      <div className="w-full aspect-[16/9] rounded-xl bg-white border border-emerald-200 p-4 sm:p-5 flex flex-col justify-between shadow-lg relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-2 bg-gradient-to-b from-yellow-400 via-amber-500 to-emerald-500" />
        <div className="flex items-center justify-between pr-2">
          <span className="rounded-md bg-emerald-100 px-2 py-0.5 text-[9px] font-bold text-emerald-800 uppercase">
            Article Series
          </span>
          <span className="text-[10px] font-semibold text-slate-500">
            1280 × 720
          </span>
        </div>
        <div className="space-y-1 pr-3">
          <div className="font-heading text-base sm:text-lg font-extrabold text-slate-900 leading-snug">
            Vendor Consolidation: Saving{" "}
            <span className="text-emerald-600">₹1.4 Cr</span> Without SLA Dip
          </div>
          <div className="text-[10px] text-slate-500">
            Procurement &amp; Quarterly Business Review Guide
          </div>
        </div>
        <div className="flex items-center gap-1.5 text-[9px] font-bold text-amber-700">
          <span>READ INSIGHT</span>
          <span>→</span>
        </div>
      </div>
    </div>
  );
}
