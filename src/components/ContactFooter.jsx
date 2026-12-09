import { useState } from "react";
import {
  Mail,
  Send,
  Copy,
  Check,
  ArrowUp,
  ExternalLink,
  Phone,
  MapPin,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { portfolioData } from "../data/portfolioData";
import { EASE_OUT_QUART, VIEWPORT_ONCE } from "../lib/motionTokens";
import { MagneticAction, ScrollSectionReveal } from "./MotionEffects";

export default function ContactFooter() {
  const { personal, socials } = portfolioData;
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    inquiryType: "Senior Operations Manager Role",
    message: "",
  });

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(personal.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;
    setSubmitted(true);
  };

  return (
    <>
      <section
        id="contact"
        className="sunlit-band-bg overflow-x-clip py-12 sm:py-14 px-4 sm:px-6"
      >
        <ScrollSectionReveal className="mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.32, ease: EASE_OUT_QUART }}
            className="positive-card rounded-2xl p-6 sm:p-8 lg:p-10"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {/* Left Info */}
              <div className="lg:col-span-5 space-y-4 flex flex-col justify-between">
                <span className="inline-block rounded-full bg-amber-100/80 border border-amber-300/80 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-900">
                  Contact
                </span>
                <h2 className="font-heading text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight">
                  Let&apos;s discuss your operations goals.
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Available for Operations Manager, Senior Operations, and
                  Business Process Leadership discussions.
                </p>

                {/* Direct Email */}
                <div className="rounded-xl bg-amber-50/70 border border-amber-200/80 p-4 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-yellow-400 to-amber-500 flex items-center justify-center shrink-0 shadow-xs">
                      <Mail className="h-5 w-5 text-slate-950" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[11px] font-medium text-slate-500">
                        Direct Email
                      </div>
                      <div className="text-sm font-semibold text-slate-900 truncate">
                        {personal.email}
                      </div>
                    </div>
                  </div>

                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.96 }}
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300/80 bg-white px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-amber-50 shrink-0 cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </motion.button>
                </div>

                {/* Phone */}
                <div className="rounded-xl bg-emerald-50/60 border border-emerald-200/80 p-4 flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center shrink-0">
                    <Phone className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <div className="text-[11px] font-medium text-slate-500">
                      Phone
                    </div>
                    <div className="text-sm font-semibold text-slate-900">
                      {personal.phone}
                    </div>
                  </div>
                </div>

                {/* Social Links */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {socials.map((s) => (
                    <a
                      key={s.name}
                      href={s.url}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-xl border border-stone-200 bg-white px-4 py-3 flex items-center justify-between hover:border-amber-400 hover:shadow-xs transition-all"
                    >
                      <div className="min-w-0">
                        <div className="text-sm font-bold text-slate-900">
                          {s.name}
                        </div>
                        <div className="text-[11px] text-slate-500 truncate">
                          {s.handle}
                        </div>
                      </div>
                      <ExternalLink className="h-4 w-4 text-amber-600 shrink-0" />
                    </a>
                  ))}
                </div>
              </div>

              {/* Right Form with Smooth Confirmation Swap */}
              <div className="lg:col-span-7">
                <AnimatePresence mode="wait">
                  {submitted ? (
                    <motion.div
                      key="contact-success"
                      initial={{ opacity: 0, scale: 0.97, y: 8 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.97, y: -8 }}
                      transition={{ duration: 0.25, ease: EASE_OUT_QUART }}
                      className="h-full flex flex-col items-center justify-center rounded-2xl bg-emerald-50 border border-emerald-200 p-8 text-center space-y-4"
                    >
                      <div className="mx-auto h-12 w-12 rounded-xl bg-emerald-500 flex items-center justify-center">
                        <Check className="h-6 w-6 text-white" />
                      </div>
                      <h3 className="font-heading text-2xl font-bold text-slate-900">
                        Thank you, {form.name}.
                      </h3>
                      <p className="text-sm text-slate-600 max-w-md mx-auto">
                        Your message has been logged in this portfolio preview. To
                        receive live emails, connect Formspree or your email backend
                        in{" "}
                        <code className="font-semibold text-amber-700">
                          ContactFooter.jsx
                        </code>
                        .
                      </p>
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.98 }}
                        onClick={() => {
                          setSubmitted(false);
                          setForm({
                            name: "",
                            email: "",
                            inquiryType: "Senior Operations Manager Role",
                            message: "",
                          });
                        }}
                        className="rounded-lg border border-stone-300 bg-white px-4 py-2 text-sm font-semibold text-slate-900 hover:bg-amber-50 cursor-pointer"
                      >
                        Send Another Message
                      </motion.button>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="contact-form"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.16, ease: EASE_OUT_QUART }}
                      onSubmit={handleSubmit}
                      className="h-full flex flex-col justify-between rounded-2xl bg-stone-50/70 border border-stone-200/80 p-6 sm:p-7 space-y-4"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label
                            htmlFor="name"
                            className="text-xs font-semibold text-slate-700"
                          >
                            Full Name
                          </label>
                          <input
                            id="name"
                            type="text"
                            required
                            placeholder="e.g. Ananya Kapoor"
                            value={form.name}
                            onChange={(e) =>
                              setForm({ ...form, name: e.target.value })
                            }
                            className="w-full rounded-xl bg-white border border-stone-200 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-400/20"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label
                            htmlFor="email"
                            className="text-xs font-semibold text-slate-700"
                          >
                            Work Email
                          </label>
                          <input
                            id="email"
                            type="email"
                            required
                            placeholder="ananya@company.com"
                            value={form.email}
                            onChange={(e) =>
                              setForm({ ...form, email: e.target.value })
                            }
                            className="w-full rounded-xl bg-white border border-stone-200 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-400/20"
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="inquiryType"
                          className="text-xs font-semibold text-slate-700"
                        >
                          Purpose of Reaching Out
                        </label>
                        <select
                          id="inquiryType"
                          value={form.inquiryType}
                          onChange={(e) =>
                            setForm({ ...form, inquiryType: e.target.value })
                          }
                          className="w-full rounded-xl bg-white border border-stone-200 px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-400/20"
                        >
                          <option>Senior Operations Manager Role</option>
                          <option>Head of Operations / General Management</option>
                          <option>Process &amp; SLA Advisory</option>
                          <option>General Networking</option>
                        </select>
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="message"
                          className="text-xs font-semibold text-slate-700"
                        >
                          Message
                        </label>
                        <textarea
                          id="message"
                          rows={4}
                          required
                          placeholder="Share role details, team scale, or operational priorities..."
                          value={form.message}
                          onChange={(e) =>
                            setForm({ ...form, message: e.target.value })
                          }
                          className="w-full rounded-xl bg-white border border-stone-200 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-400/20 resize-none"
                        />
                      </div>

                      <MagneticAction
                        as="button"
                        type="submit"
                        strength={0.14}
                        className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-yellow-400 to-amber-500 px-6 py-3.5 text-sm sm:text-base font-bold text-slate-950 shadow-md shadow-amber-400/25 hover:brightness-105 cursor-pointer"
                      >
                        <Send className="relative z-10 h-4 w-4" />
                        <span className="relative z-10">Send Message</span>
                      </MagneticAction>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </ScrollSectionReveal>
      </section>

      {/* Clean, Balanced Executive Footer */}
      <footer className="bg-white text-slate-600 border-t border-amber-200/70">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          {/* Top Row: Brand, Single-Line Navigation & Back to Top */}
          <div className="py-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            {/* Brand */}
            <a
              href="#top"
              aria-label={`${personal.fullName} — ${personal.role}`}
              className="inline-flex items-center group shrink-0"
            >
              <img
                src="/navbar-logo-full.png"
                alt={`${personal.fullName} — ${personal.role}`}
                className="h-10 sm:h-11 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </a>

            {/* Horizontal Quick Links */}
            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm font-medium"
            >
              {[
                { label: "Initiatives", href: "#work" },
                { label: "Experience", href: "#about" },
                { label: "Competencies", href: "#skills" },
                { label: "Approach", href: "#process" },
                { label: "Gallery", href: "#gallery" },
                { label: "Graphics", href: "#graphics" },
                { label: "Aditya Skill Center", href: "#/aditya-skill-center" },
                { label: "PDF Flipbook", href: "#/flipbook" },
                { label: "Contact", href: "#contact" },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-slate-600 hover:text-amber-700 transition-colors whitespace-nowrap"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Back to Top CTA */}
            <div className="shrink-0">
              <MagneticAction
                href="#top"
                strength={0.14}
                className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-yellow-400 to-amber-500 px-4 py-2 text-xs font-bold text-slate-950 shadow-xs shadow-amber-400/25 hover:brightness-105 whitespace-nowrap"
              >
                <span className="relative z-10">Back to top</span>
                <ArrowUp className="relative z-10 h-3.5 w-3.5" />
              </MagneticAction>
            </div>
          </div>

          {/* Bottom Row: Copyright, Location & Direct Links */}
          <div className="py-5 border-t border-stone-200/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
              <span>
                © {new Date().getFullYear()} {personal.fullName}. All rights
                reserved.
              </span>
              <span className="hidden sm:inline text-stone-300">•</span>
              <span className="inline-flex items-center gap-1 text-slate-500">
                <MapPin className="h-3.5 w-3.5 text-amber-600" />
                Jaipur, Rajasthan
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href={`mailto:${personal.email}`}
                className="font-semibold text-slate-700 hover:text-amber-700 transition-colors"
              >
                {personal.email}
              </a>
              {socials.map((s) => (
                <span key={s.name} className="inline-flex items-center gap-3">
                  <span className="text-stone-300">•</span>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    className="font-medium text-slate-600 hover:text-amber-700 transition-colors"
                  >
                    {s.name}
                  </a>
                </span>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
