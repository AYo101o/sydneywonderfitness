// @ts-nocheck
"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  ArrowRight,
  Instagram,
  Youtube,
  Send,
  Phone,
  CheckCircle2,
} from "lucide-react";
import Head from "next/head";

export default function SidneyWonderLanding() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const ish = ">";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const nav = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Programs", href: "#programs" },
    { label: "Results", href: "#results" },
    { label: "Free Guide", href: "#guide" },
    { label: "Contact", href: "#contact" },
  ];

  const fadeUp = {
    initial: { opacity: 0, y: 28 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-80px" },
    transition: { duration: 0.6, ease: "easeOut" },
  };

  return (
    <>
      <Head>
        <title>Sidney Wonder | Elite Fitness Coaching</title>
        <meta
          name="description"
          content="Transform your body and mind with Sidney Wonder – your personal fitness coach. Get tailored workout plans, nutrition guidance, and motivational support to achieve your dream physique."
        />
        <meta
          name="keywords"
          content="Sidney Wonder, Fitness Coach, Personal Training, Nutrition, Online Coaching, Body Transformation, Workout Plans"
        />
        <meta name="author" content="Sidney Wonder" />
        <meta name="robots" content="index, follow" />
      </Head>
      <div className="min-h-screen bg-[#333333] text-[#e4e6fa] selection:bg-[#a4863d]/30 selection:text-white overflow-x-hidden">
        {/* NAVBAR */}
        <header
          className={`fixed inset-x-0 top-0 z-50 transition-all ${
            scrolled
              ? "backdrop-blur-md bg-black/30 border-b border-white/10"
              : "bg-transparent"
          }`}
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex h-16 items-center justify-between">
              <a
                href="#home"
                className="font-extrabold tracking-[0.2em] text-sm sm:text-base text-white"
              >
                SIDNEY <span className="text-[#a4863d]">WONDER</span>
              </a>

              <nav className="hidden md:flex items-center gap-8">
                {nav.map((n) => (
                  <a
                    key={n.href}
                    href={n.href}
                    className="text-xs uppercase tracking-widest text-[#e4e6fa]/80 hover:text-white"
                  >
                    {n.label}
                  </a>
                ))}
                <a
                  href="#contact"
                  className="rounded-full border border-[#a4863d] px-4 py-2 text-xs uppercase tracking-widest hover:bg-[#a4863d] hover:text-black transition"
                >
                  Book a Free Call
                </a>
              </nav>

              {/* Mobile */}
              <button
                className="md:hidden p-2 rounded-lg border border-white/15"
                onClick={() => setOpen(true)}
                aria-label="Open menu"
              >
                <Menu />
              </button>
            </div>
          </div>

          {/* Mobile Drawer */}
          <AnimatePresence>
            {open && (
              <motion.aside
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 40 }}
                transition={{ duration: 0.25 }}
                className="md:hidden fixed right-0 top-0 h-full w-[82%] max-w-sm bg-[#0e300f] text-white shadow-2xl"
              >
                <div className="flex items-center justify-between px-4 py-4 border-b border-white/10">
                  <span className="font-bold tracking-[0.2em]">MENU</span>
                  <button
                    onClick={() => setOpen(false)}
                    aria-label="Close menu"
                    className="p-2 rounded-lg border border-white/15"
                  >
                    <X />
                  </button>
                </div>
                <nav className="flex flex-col p-4 gap-3">
                  {nav.map((n) => (
                    <a
                      key={n.href}
                      href={n.href}
                      onClick={() => setOpen(false)}
                      className="rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 px-4 py-3 uppercase tracking-widest text-sm"
                    >
                      {n.label}
                    </a>
                  ))}
                  <a
                    href="#contact"
                    onClick={() => setOpen(false)}
                    className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-[#a4863d] text-black px-4 py-3 text-sm font-semibold uppercase tracking-widest"
                  >
                    Book a Free Call <ArrowRight size={16} />
                  </a>
                </nav>
              </motion.aside>
            )}
          </AnimatePresence>
        </header>

        {/* HERO */}
        <section id="home" className="relative pt-28 pb-20">
          {/* Opulent backdrop */}
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <div className="absolute inset-0 bg-[radial-gradient(60%_40%_at_50%_0%,rgba(164,134,61,0.15),transparent_60%)]" />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),transparent_40%)]" />
            <div
              className="absolute -inset-x-10 -bottom-24 h-[40rem] blur-[80px] opacity-30"
              style={{
                background:
                  "conic-gradient(from 120deg,#a4863d30,#0e300f30,#a4863d10)",
              }}
            />
          </div>

          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
              >
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight text-white">
                  Transform Your Body.{" "}
                  <span className="text-[#a4863d]">Own Your Power.</span>
                </h1>
                <p className="mt-4 text-[#e4e6fa]/80 max-w-xl">
                  I’m{" "}
                  <span className="text-white font-semibold">
                    Sidney Wonder
                  </span>{" "}
                  — coach, creator, and your partner in sustainable change.
                  Strength, conditioning, and nutrition that fit real life.
                </p>
                <div className="mt-8 flex flex-col sm:flex-row gap-3">
                  <a
                    href="#contact"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#a4863d] text-black px-6 py-3 text-sm font-semibold uppercase tracking-widest hover:opacity-90"
                  >
                    Book a Free Call <ArrowRight size={16} />
                  </a>
                  <a
                    href="#programs"
                    className="inline-flex items-center justify-center rounded-full border border-white/15 px-6 py-3 text-sm uppercase tracking-widest hover:bg-white/10"
                  >
                    Explore Programs
                  </a>
                </div>
                <div className="mt-6 flex items-center gap-4 text-xs uppercase tracking-widest text-[#e4e6fa]/70">
                  <span className="inline-flex items-center gap-1">
                    <CheckCircle2 size={16} /> ISSA Certified
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <CheckCircle2 size={16} /> 8+ Years Coaching
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <CheckCircle2 size={16} /> Online & In‑Person
                  </span>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="relative"
              >
                <div className="rounded-3xl overflow-hidden border border-white/10 bg-white/5 shadow-[0_0_0_1px_rgba(255,255,255,0.06)_inset]">
                  <img
                    src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=1974&auto=format&fit=crop"
                    alt="Sidney Wonder training"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -left-6 hidden sm:block">
                  <div className="rounded-2xl bg-[#0e300f] text-white border border-white/10 px-4 py-3 shadow-xl">
                    <p className="text-xs uppercase tracking-widest">
                      Next Challenge Starts
                    </p>
                    <p className="font-semibold">October 7</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div {...fadeUp}>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                About Sidney
              </h2>
              <p className="mt-4 max-w-3xl text-[#e4e6fa]/85">
                My method blends evidence-based training with habit systems that
                stick. We’ll build strength, mobility, and nutrition
                discipline—without extreme restrictions. Expect weekly
                check-ins, clear plans, and results that last.
              </p>
            </motion.div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                "Strength & Hypertrophy",
                "Fat Loss, Sustainably",
                "Mobility & Athleticism",
              ].map((t, i) => (
                <motion.div
                  key={i}
                  {...fadeUp}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
                >
                  <h3 className="font-semibold text-white">{t}</h3>
                  <p className="mt-2 text-sm text-[#e4e6fa]/80">
                    Personalized programming, progressive overload, and
                    form-first coaching adapted to your lifestyle and equipment.
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* PROGRAMS */}
        <section id="programs" className="py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div {...fadeUp}>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Programs
              </h2>
              <p className="mt-3 text-[#e4e6fa]/85">
                Choose the path that fits your goals. All programs include
                weekly check-ins and progress tracking.
              </p>
            </motion.div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  name: "1:1 Elite Coaching",
                  blurb:
                    "Fully customized training + nutrition. Direct chat support.",
                  features: [
                    "Custom plan updated weekly",
                    "Form checks",
                    "Lifestyle habit systems",
                  ],
                  price: "From $199/mo",
                },
                {
                  name: "8‑Week Recomp",
                  blurb: "Structured split, macro targets, and weekly targets.",
                  features: [
                    "Gym or home tracks",
                    "Video library",
                    "Accountability check-ins",
                  ],
                  price: "$149 one-time",
                },
                {
                  name: "Starter Build",
                  blurb:
                    "Beginner-friendly strength template with mobility add-ons.",
                  features: [
                    "3 days/week",
                    "Minimal equipment",
                    "Printable sheets",
                  ],
                  price: "$59 one-time",
                },
              ].map((p, i) => (
                <motion.article
                  key={i}
                  {...fadeUp}
                  className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 hover:bg-white/[0.06] transition"
                >
                  <h3 className="text-white font-semibold">{p.name}</h3>
                  <p className="mt-2 text-sm text-[#e4e6fa]/80">{p.blurb}</p>
                  <ul className="mt-4 space-y-2 text-sm text-[#e4e6fa]/85">
                    {p.features.map((f, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2
                          size={16}
                          className="mt-0.5 text-[#a4863d]"
                        />{" "}
                        {f}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex items-center justify-between">
                    <span className="text-[#a4863d] font-semibold">
                      {p.price}
                    </span>
                  </div>
                </motion.article>
              ))}
              {/* <a
                href="#contact"
                className="flex items-center gap-2 rounded-full border border-[#a4863d] px-4 py-2 text-xs uppercase tracking-widest hover:bg-[#a4863d] hover:text-black"
              >
                Apply Now <ArrowRight size={16} />
              </a> */}
            </div>
          </div>
        </section>

        {/* RESULTS / TRANSFORMATIONS */}
        <section id="results" className="py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div {...fadeUp}>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Client Results
              </h2>
              <p className="mt-3 text-[#e4e6fa]/85">
                Real progress from real people. Consistency {ish} extremes.
              </p>
            </motion.div>

            <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                "https://images.unsplash.com/photo-1579758629938-03607ccdbaba?q=80&w=1887&auto=format&fit=crop",
                "https://images.unsplash.com/photo-1583454110551-21f2fa2ed8d2?q=80&w=1887&auto=format&fit=crop",
                "https://images.unsplash.com/photo-1571907480495-7d2a1371d88c?q=80&w=1887&auto=format&fit=crop",
                "https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=1887&auto=format&fit=crop",
              ].map((src, i) => (
                <motion.div
                  key={i}
                  {...fadeUp}
                  className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]"
                >
                  <img
                    src={src}
                    alt="Client transformation"
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* FREE GUIDE / LEAD MAGNET */}
        <section id="guide" className="py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              {...fadeUp}
              className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-transparent p-8"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div>
                  <h3 className="text-white text-2xl font-bold">
                    Free 7‑Day Jumpstart Guide
                  </h3>
                  <p className="mt-3 text-[#e4e6fa]/85 max-w-prose">
                    Simple workouts, realistic meals, and a habit checklist to
                    kick off your transformation—no gym membership required.
                  </p>
                  <div className="mt-6 flex flex-col sm:flex-row gap-3">
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-2 rounded-full bg-[#a4863d] text-black px-6 py-3 text-sm font-semibold uppercase tracking-widest"
                    >
                      Get the Guide <Send size={16} />
                    </a>
                    <a
                      href="#programs"
                      className="inline-flex items-center rounded-full border border-white/15 px-6 py-3 text-sm uppercase tracking-widest hover:bg-white/10"
                    >
                      See Programs
                    </a>
                  </div>
                </div>
                <div>
                  <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 bg-white/5">
                    <img
                      src="https://images.unsplash.com/photo-1571907480495-7d2a1371d88c?q=80&w=1887&auto=format&fit=crop"
                      alt="Guide preview"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div {...fadeUp}>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Contact
              </h2>
              <p className="mt-3 text-[#e4e6fa]/85">
                Spots are limited. Tell me about your goals and we’ll plan your
                next steps.
              </p>
            </motion.div>

            <div className="mt-8 grid grid-cols-1 lg:grid-cols-5 gap-6">
              <div className="lg:col-span-3 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                {/* Simple form (no backend). Replace action with your form handler / Formspree.) */}
                <form
                  action="https://formspree.io/f/xjkekdvk"
                  method="POST"
                  className="space-y-4"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs uppercase tracking-widest text-[#e4e6fa]/70">
                        Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        className="mt-2 w-full rounded-xl bg-black/40 border border-white/10 px-4 py-3 outline-none focus:border-[#a4863d]"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label className="text-xs uppercase tracking-widest text-[#e4e6fa]/70">
                        Phone
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        className="mt-2 w-full rounded-xl bg-black/40 border border-white/10 px-4 py-3 outline-none focus:border-[#a4863d]"
                        placeholder="WhatsApp or mobile"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs uppercase tracking-widest text-[#e4e6fa]/70">
                      Goal
                    </label>
                    <select
                      name="goal"
                      className="mt-2 w-full rounded-xl bg-black/40 border border-white/10 px-4 py-3 outline-none focus:border-[#a4863d]"
                    >
                      <option>Lose fat</option>
                      <option>Build muscle</option>
                      <option>Recomp (both)</option>
                      <option>Performance & mobility</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs uppercase tracking-widest text-[#e4e6fa]/70">
                      Message
                    </label>
                    <textarea
                      name="message"
                      rows={4}
                      className="mt-2 w-full rounded-xl bg-black/40 border border-white/10 px-4 py-3 outline-none focus:border-[#a4863d]"
                      placeholder="Tell me about your experience, schedule, injuries…"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <button
                      className="inline-flex items-center gap-2 rounded-full bg-[#a4863d] text-black px-6 py-3 text-sm font-semibold uppercase tracking-widest"
                      type="submit"
                    >
                      Send Inquiry <Send size={16} />
                    </button>
                    <a
                      href="tel:"
                      className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm uppercase tracking-widest hover:bg-white/10"
                    >
                      <Phone size={16} /> Call Now
                    </a>
                  </div>
                </form>
              </div>

              <div className="lg:col-span-2 space-y-4">
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                  <p className="text-sm text-[#e4e6fa]/80">Prefer social?</p>
                  <div className="mt-3 flex items-center gap-3">
                    <a
                      href="https://www.instagram.com/sidneywonder_?igsh=M3dqOXV5eWxneTA4"
                      className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 hover:bg-white/10"
                    >
                      <Instagram size={18} /> Instagram
                    </a>
                    <a
                      href="https://www.youtube.com/@sidneywonder?si=fmm5ft6Q6PndnlpH"
                      className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 hover:bg-white/10"
                    >
                      <Youtube size={18} /> YouTube
                    </a>
                  </div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-[#0e300f] text-white p-6">
                  <h4 className="font-semibold">Location</h4>
                  <p className="text-sm mt-2 text-white/90">
                    Online coaching worldwide. In‑person sessions available by
                    appointment.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="border-t border-white/10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-[#e4e6fa]/70">
              © {new Date().getFullYear()} Sidney Wonder. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-[11px] uppercase tracking-widest text-[#e4e6fa]/70">
              <a href="#programs" className="hover:text-white">
                Programs
              </a>
              <a href="#results" className="hover:text-white">
                Results
              </a>
              <a href="#contact" className="hover:text-white">
                Contact
              </a>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
