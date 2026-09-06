"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const SERVICES = [
  {
    icon: "◈",
    title: "Agent Training",
    tag: "AI & Automation",
    description:
      "Master the frontier of AI agents. We train individuals and teams to build, deploy, and orchestrate autonomous agents that solve real business problems — from RAG pipelines to multi-agent systems.",
    accent: "cyan",
  },
  {
    icon: "◉",
    title: "Corporate Training",
    tag: "Enterprise",
    description:
      "Upskill your entire organisation in data science, machine learning, and AI strategy. Custom curricula designed around your industry, stack, and business objectives.",
    accent: "gold",
  },
  {
    icon: "◆",
    title: "Done-For-You Services",
    tag: "Hands-On Delivery",
    description:
      "We build it for you. End-to-end data pipelines, predictive models, dashboards, and AI-powered products — delivered production-ready so your team can focus on outcomes.",
    accent: "cyan",
  },
  {
    icon: "◇",
    title: "Consulting",
    tag: "B2C & B2B",
    description:
      "Strategic data science advisory for individuals charting their career and for businesses unlocking competitive advantage. Whether you're a professional levelling up or an enterprise scaling AI, we guide the path.",
    accent: "gold",
  },
];

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);
  return { ref, inView };
}

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const servicesView = useInView();
  const legalView = useInView();
  const aboutView = useInView();

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#020810] text-[#E8EDF5] font-mono overflow-x-hidden">

      {/* ── HERO ─────────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex flex-col justify-center items-center text-center px-6 scan-container overflow-hidden">

        {/* Grid background */}
        <div className="absolute inset-0 grid-bg opacity-60 pointer-events-none" />

        {/* Radial glow center */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 70% 55% at 50% 50%, rgba(0,212,255,0.06) 0%, transparent 70%)",
          }}
        />

        {/* Corner brackets */}
        <div className="absolute top-8 left-8 w-12 h-12 border-t border-l border-[rgba(0,212,255,0.3)]" />
        <div className="absolute top-8 right-8 w-12 h-12 border-t border-r border-[rgba(0,212,255,0.3)]" />
        <div className="absolute bottom-8 left-8 w-12 h-12 border-b border-l border-[rgba(0,212,255,0.3)]" />
        <div className="absolute bottom-8 right-8 w-12 h-12 border-b border-r border-[rgba(0,212,255,0.3)]" />

        {/* Status badge */}
        <div
          className={`mb-10 inline-flex items-center gap-3 px-4 py-2 rounded-none border border-[rgba(0,212,255,0.25)] bg-[rgba(0,212,255,0.04)] text-xs tracking-[0.2em] uppercase text-[#00D4FF] ${
            mounted ? "animate-fade-in stagger-1" : "opacity-0"
          }`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#00D4FF] animate-pulse inline-block" />
          Registered Company · Est. 2026
          <span className="w-1.5 h-1.5 rounded-full bg-[#00D4FF] animate-pulse inline-block" />
        </div>

        {/* Company name */}
        <h1
          className={`font-display text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-light leading-[0.9] tracking-tight mb-2 ${
            mounted ? "animate-fade-up stagger-1" : "opacity-0"
          }`}
          style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
        >
          <span className="block text-[#E8EDF5]">Enlive</span>
          <span
            className="block italic text-[#C9A84C] text-glow-gold"
            style={{ textShadow: "0 0 40px rgba(201,168,76,0.3)" }}
          >
            Yourself
          </span>
        </h1>

        {/* Divider */}
        <div
          className={`my-8 flex items-center gap-4 w-full max-w-md ${
            mounted ? "animate-fade-in stagger-3" : "opacity-0"
          }`}
        >
          <hr className="hr-gradient flex-1" />
          <span className="text-[#00D4FF] text-xs tracking-widest">◈</span>
          <hr className="hr-gradient flex-1" />
        </div>

        {/* Sub-brand */}
        <p
          className={`text-sm sm:text-base tracking-[0.35em] uppercase text-[#5A7099] mb-3 ${
            mounted ? "animate-fade-up stagger-3" : "opacity-0"
          }`}
        >
          Home of
        </p>
        <p
          className={`text-xl sm:text-2xl md:text-3xl tracking-[0.12em] uppercase font-medium text-[#00D4FF] mb-2 ${
            mounted ? "animate-fade-up stagger-4" : "opacity-0"
          }`}
          style={{ textShadow: "0 0 30px rgba(0,212,255,0.35)" }}
        >
          Data Science Mastermind
        </p>
        <p
          className={`text-xs tracking-[0.2em] text-[#3A5070] mb-12 ${
            mounted ? "animate-fade-in stagger-5" : "opacity-0"
          }`}
        >
          & all associated brands and platforms
        </p>

        {/* CTA */}
        <div
          className={`flex flex-col sm:flex-row gap-4 ${
            mounted ? "animate-fade-up stagger-5" : "opacity-0"
          }`}
        >
          <Link
            href="/register"
            className="px-8 py-3 border border-[#00D4FF] bg-[rgba(0,212,255,0.08)] text-[#00D4FF] text-xs tracking-[0.2em] uppercase hover:bg-[rgba(0,212,255,0.16)] transition-all duration-300 cyan-glow"
          >
            Join the AI Agent Master Classes
          </Link>
          <a
            href="#services"
            className="px-8 py-3 border border-[rgba(201,168,76,0.4)] text-[#C9A84C] text-xs tracking-[0.2em] uppercase hover:bg-[rgba(201,168,76,0.06)] transition-all duration-300"
          >
            Our Services
          </a>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
          <span className="text-[10px] tracking-[0.3em] uppercase text-[#5A7099]">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-[#5A7099] to-transparent" />
        </div>
      </section>

      {/* ── HIGHLIGHT: AI AGENT MASTER CLASS ─────────────────────────── */}
      <section id="masterclass" className="relative py-20 px-6 border-y border-[rgba(0,212,255,0.15)] bg-[rgba(0,212,255,0.03)]">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 60% 60% at 50% 50%, rgba(0,212,255,0.07) 0%, transparent 70%)",
          }}
        />
        <div className="relative max-w-4xl mx-auto text-center">
          <p className="inline-flex items-center gap-2 px-3 py-1.5 border border-[rgba(0,212,255,0.3)] text-[10px] tracking-[0.25em] uppercase text-[#00D4FF] mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00D4FF] animate-pulse inline-block" />
            Now enrolling · Live cohort
          </p>
          <h2
            className="font-display text-4xl sm:text-5xl md:text-6xl font-light leading-tight mb-6"
            style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
          >
            Join the <span className="italic text-[#C9A84C]">AI Agent Master Classes</span>
          </h2>
          <p className="text-sm sm:text-base text-[#8AA0BB] leading-relaxed max-w-2xl mx-auto mb-10">
            Live, hands-on training to build, deploy, and orchestrate autonomous
            AI agents that solve real business problems. Reserve your seat with
            your email and mobile number — we&apos;ll send the join link,
            schedule, and reminders.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/register"
              className="px-10 py-4 border border-[#00D4FF] bg-[rgba(0,212,255,0.1)] text-[#00D4FF] text-xs tracking-[0.25em] uppercase hover:bg-[rgba(0,212,255,0.2)] transition-all duration-300 cyan-glow"
            >
              Register Free
            </Link>
            <Link
              href="/register"
              className="px-10 py-4 border border-[rgba(90,112,153,0.4)] text-[#8AA0BB] text-xs tracking-[0.25em] uppercase hover:border-[#00D4FF] hover:text-[#E8EDF5] transition-all duration-300"
            >
              See what you&apos;ll build
            </Link>
          </div>
          <p className="mt-6 text-[10px] tracking-wide text-[#3A5070]">
            SMS opt-in is optional. Msg &amp; data rates may apply. Reply STOP to unsubscribe.
          </p>
        </div>
      </section>

      {/* ── ABOUT ────────────────────────────────────────────────────── */}
      <section id="about" className="relative py-28 px-6">
        <div className="absolute inset-0 dot-grid opacity-30 pointer-events-none" />
        <div
          ref={aboutView.ref}
          className="relative max-w-5xl mx-auto"
        >
          <div
            className={`transition-all duration-700 ${
              aboutView.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <p className="text-xs tracking-[0.3em] uppercase text-[#00D4FF] mb-6">
              // 001 — Who We Are
            </p>
            <h2
              className="font-display text-4xl sm:text-5xl md:text-6xl font-light leading-tight mb-10"
              style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
            >
              Empowering humans
              <br />
              <span className="italic text-[#C9A84C]">through data intelligence</span>
            </h2>
          </div>

          <div
            className={`grid md:grid-cols-2 gap-12 transition-all duration-700 delay-200 ${
              aboutView.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <div className="space-y-5 text-[#8AA0BB] leading-relaxed text-sm">
              <p>
                <span className="text-[#E8EDF5]">Enlive Yourself</span> is a registered company
                dedicated to advancing human capability at the intersection of data science,
                artificial intelligence, and strategic insight.
              </p>
              <p>
                We serve both individuals — professionals, career-changers, and ambitious
                learners — and organisations that want to embed a data-driven culture from
                the ground up.
              </p>
              <p>
                From hands-on agent training to enterprise-grade consulting,
                every engagement is built on one principle: measurable transformation.
              </p>
            </div>
            <div className="space-y-4">
              {[
                ["Founded", "2026"],
                ["Registration", "Enlive Yourself Ltd."],
                ["Primary Brand", "Data Science Mastermind"],
                ["Scope", "Global · Remote-first"],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="flex justify-between items-center py-3 border-b border-[rgba(90,112,153,0.2)]"
                >
                  <span className="text-xs tracking-widest uppercase text-[#3A5070]">{label}</span>
                  <span className="text-sm text-[#E8EDF5] font-medium">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── DIVIDER ──────────────────────────────────────────────────── */}
      <div className="max-w-5xl mx-auto px-6">
        <hr className="hr-gradient" />
      </div>

      {/* ── SERVICES ─────────────────────────────────────────────────── */}
      <section id="services" className="relative py-28 px-6">
        <div
          ref={servicesView.ref}
          className="max-w-5xl mx-auto"
        >
          <div
            className={`mb-16 transition-all duration-700 ${
              servicesView.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <p className="text-xs tracking-[0.3em] uppercase text-[#00D4FF] mb-4">
              // 002 — What We Do
            </p>
            <h2
              className="font-display text-4xl sm:text-5xl font-light"
              style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
            >
              Services & <span className="italic text-[#C9A84C]">Capabilities</span>
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {SERVICES.map((service, i) => (
              <div
                key={service.title}
                className={`service-card relative p-8 border bg-[#0D1520] transition-all duration-700 ${
                  servicesView.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                } ${
                  service.accent === "cyan"
                    ? "border-[rgba(0,212,255,0.15)]"
                    : "border-[rgba(201,168,76,0.15)]"
                }`}
                style={{ transitionDelay: `${i * 100 + 200}ms` }}
              >
                {/* Icon */}
                <div
                  className={`text-3xl mb-6 ${
                    service.accent === "cyan" ? "text-[#00D4FF]" : "text-[#C9A84C]"
                  }`}
                  style={
                    service.accent === "cyan"
                      ? { textShadow: "0 0 20px rgba(0,212,255,0.5)" }
                      : { textShadow: "0 0 20px rgba(201,168,76,0.5)" }
                  }
                >
                  {service.icon}
                </div>

                {/* Tag */}
                <p
                  className={`text-[10px] tracking-[0.3em] uppercase mb-3 ${
                    service.accent === "cyan" ? "text-[#00D4FF]" : "text-[#C9A84C]"
                  }`}
                >
                  {service.tag}
                </p>

                {/* Title */}
                <h3
                  className="font-display text-2xl font-medium mb-4 text-[#E8EDF5]"
                  style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                >
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-[#5A7099] leading-relaxed">
                  {service.description}
                </p>

                {/* Corner accent */}
                <div
                  className={`absolute bottom-0 right-0 w-8 h-8 border-b border-r ${
                    service.accent === "cyan"
                      ? "border-[rgba(0,212,255,0.2)]"
                      : "border-[rgba(201,168,76,0.2)]"
                  }`}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── DIVIDER ──────────────────────────────────────────────────── */}
      <div className="max-w-5xl mx-auto px-6">
        <hr className="hr-gradient" />
      </div>

      {/* ── LEGAL NOTICE ─────────────────────────────────────────────── */}
      <section id="legal" className="relative py-28 px-6 overflow-hidden">
        {/* Background glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 60% 40% at 50% 50%, rgba(201,168,76,0.04) 0%, transparent 70%)",
          }}
        />

        <div
          ref={legalView.ref}
          className="max-w-5xl mx-auto"
        >
          <div
            className={`transition-all duration-700 ${
              legalView.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <p className="text-xs tracking-[0.3em] uppercase text-[#C9A84C] mb-6">
              // 003 — Legal Notice
            </p>

            <div className="border border-[rgba(201,168,76,0.2)] bg-[rgba(201,168,76,0.03)] p-10 relative">
              {/* Corner brackets */}
              <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-[rgba(201,168,76,0.4)]" />
              <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-[rgba(201,168,76,0.4)]" />
              <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-[rgba(201,168,76,0.4)]" />
              <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-[rgba(201,168,76,0.4)]" />

              <h2
                className="font-display text-3xl sm:text-4xl font-medium text-[#C9A84C] mb-8"
                style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
              >
                Intellectual Property &amp; Registration
              </h2>

              <div className="space-y-6 text-sm text-[#8AA0BB] leading-relaxed">
                <p>
                  <span className="text-[#E8EDF5] font-medium">Enlive Yourself</span> is a
                  registered company. All rights reserved.
                </p>

                <p>
                  The brand name{" "}
                  <span className="text-[#00D4FF]">Data Science Mastermind</span>, together
                  with all associated websites, domain names, social media handles, course
                  platforms, digital products, and intellectual property are the exclusive
                  property of{" "}
                  <span className="text-[#E8EDF5] font-medium">Enlive Yourself</span>.
                </p>

                <p>
                  Unauthorised reproduction, distribution, or commercial use of any content,
                  branding, or materials belonging to Enlive Yourself or its associated
                  properties is strictly prohibited and may be subject to legal action.
                </p>

                <div className="mt-8 pt-6 border-t border-[rgba(201,168,76,0.15)] grid sm:grid-cols-2 gap-4">
                  {[
                    ["Registered Entity", "Enlive Yourself"],
                    ["Owned Brand", "Data Science Mastermind"],
                    ["Jurisdiction", "On File with Registrar"],
                    ["Status", "Active · Registered"],
                  ].map(([label, value]) => (
                    <div key={label} className="flex items-start gap-3">
                      <span className="text-[#C9A84C] text-xs mt-0.5">▸</span>
                      <div>
                        <p className="text-[10px] tracking-widest uppercase text-[#3A5070] mb-0.5">
                          {label}
                        </p>
                        <p className="text-[#E8EDF5] text-xs">{value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ───────────────────────────────────────────────────── */}
      <footer className="relative border-t border-[rgba(90,112,153,0.15)] py-12 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
            <div>
              <p
                className="font-display text-2xl font-light text-[#E8EDF5] mb-1"
                style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
              >
                Enlive <span className="italic text-[#C9A84C]">Yourself</span>
              </p>
              <p className="text-xs tracking-widest text-[#3A5070] uppercase">
                Registered Company
              </p>
            </div>

            <div className="text-right">
              <p className="text-xs text-[#3A5070] mb-1 tracking-wide">
                © {new Date().getFullYear()} Enlive Yourself. All rights reserved.
              </p>
              <p className="text-xs text-[#3A5070] tracking-wide">
                Data Science Mastermind™ is a property of Enlive Yourself.
              </p>
            </div>
          </div>

          <hr className="hr-gradient my-8" />

          <div className="flex flex-wrap gap-x-8 gap-y-2 justify-center text-[10px] tracking-[0.2em] uppercase text-[#2A3A52]">
            {["Agent Training", "Corporate Training", "Done-For-You", "Consulting"].map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
