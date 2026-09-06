"use client";

import Link from "next/link";
import { useState } from "react";

export default function RegisterPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    country: "",
    phone: "",
    smsConsent: false,
  });

  const update = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    setForm((f) => ({
      ...f,
      [name]:
        type === "checkbox"
          ? (e.target as HTMLInputElement).checked
          : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Dummy registration — no data leaves the browser.
    setSubmitted(true);
  };

  return (
    <div className="relative min-h-screen bg-[#020810] text-[#E8EDF5] font-mono overflow-x-hidden">
      {/* Grid background */}
      <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 55% at 50% 20%, rgba(0,212,255,0.06) 0%, transparent 70%)",
        }}
      />

      <div className="relative max-w-2xl mx-auto px-6 py-20">
        {/* Back link */}
        <Link
          href="/"
          className="text-[10px] tracking-[0.25em] uppercase text-[#5A7099] hover:text-[#00D4FF] transition-colors"
        >
          ← Enlive Yourself
        </Link>

        {/* Heading */}
        <p className="mt-10 text-xs tracking-[0.3em] uppercase text-[#00D4FF] mb-4">
          // AI Agent Master Class — Registration
        </p>
        <h1
          className="font-display text-4xl sm:text-5xl font-light leading-tight mb-5"
          style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
        >
          Reserve your seat for the{" "}
          <span className="italic text-[#C9A84C]">AI Agent Master Class</span>
        </h1>
        <p className="text-sm text-[#8AA0BB] leading-relaxed mb-10">
          Live, hands-on training on building and deploying autonomous AI agents.
          Register with your email and mobile number to get your seat, the join
          link, schedule, and class reminders.
        </p>

        {submitted ? (
          <div className="border border-[rgba(0,212,255,0.25)] bg-[rgba(0,212,255,0.04)] p-10 relative">
            <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-[rgba(0,212,255,0.4)]" />
            <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-[rgba(0,212,255,0.4)]" />
            <p className="text-[#00D4FF] text-2xl mb-4">◈</p>
            <h2
              className="font-display text-2xl font-medium mb-3"
              style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
            >
              You&apos;re registered.
            </h2>
            <p className="text-sm text-[#8AA0BB] leading-relaxed">
              Thanks{form.name ? `, ${form.name}` : ""}. A confirmation email is
              on its way to{" "}
              <span className="text-[#E8EDF5]">{form.email || "your inbox"}</span>
              .
              {form.smsConsent && form.phone
                ? " We'll also text class reminders to " +
                  form.phone +
                  ". Reply STOP any time to opt out."
                : ""}
            </p>
            <Link
              href="/"
              className="inline-block mt-8 px-6 py-3 border border-[#00D4FF] text-[#00D4FF] text-xs tracking-[0.2em] uppercase hover:bg-[rgba(0,212,255,0.08)] transition-all"
            >
              Back to home
            </Link>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="border border-[rgba(90,112,153,0.2)] bg-[#0D1520] p-8 sm:p-10 space-y-6"
          >
            <Field label="Full name">
              <input
                required
                name="name"
                type="text"
                value={form.name}
                onChange={update}
                autoComplete="name"
                className={inputCls}
                placeholder="Ada Lovelace"
              />
            </Field>

            <Field label="Email address">
              <input
                required
                name="email"
                type="email"
                value={form.email}
                onChange={update}
                autoComplete="email"
                className={inputCls}
                placeholder="you@example.com"
              />
            </Field>

            <Field label="Country">
              <select
                required
                name="country"
                value={form.country}
                onChange={update}
                className={inputCls}
              >
                <option value="" disabled>
                  Select your country
                </option>
                {COUNTRIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </Field>

            <Field label="Mobile phone number (with country code)">
              <input
                required
                name="phone"
                type="tel"
                value={form.phone}
                onChange={update}
                autoComplete="tel"
                inputMode="tel"
                minLength={7}
                maxLength={20}
                className={inputCls}
                placeholder="+1 555 123 4567"
              />
            </Field>

            {/* SMS consent — unchecked by default */}
            <label className="flex items-start gap-3 pt-2 cursor-pointer select-none">
              <input
                type="checkbox"
                name="smsConsent"
                checked={form.smsConsent}
                onChange={update}
                className="mt-1 h-4 w-4 shrink-0 accent-[#00D4FF]"
              />
              <span className="text-xs text-[#8AA0BB] leading-relaxed">
                By checking this box, I agree to receive recurring automated
                marketing and informational{" "}
                <span className="text-[#E8EDF5]">SMS text messages</span> from
                Enlive Yourself (Data Science Mastermind) about the AI Agent
                Master Class, including class schedules, join links, reminders,
                resources, and related offers, at the mobile number provided.
                Consent is not a condition of purchase. Message frequency varies.
                Message &amp; data rates may apply. Reply STOP to unsubscribe or
                HELP for help. See our{" "}
                <Link href="/privacy" className="text-[#00D4FF] underline">
                  Privacy Policy
                </Link>{" "}
                and{" "}
                <Link href="/terms" className="text-[#00D4FF] underline">
                  Terms &amp; Conditions
                </Link>
                .
              </span>
            </label>

            <button
              type="submit"
              className="w-full px-8 py-4 border border-[#00D4FF] text-[#00D4FF] text-xs tracking-[0.25em] uppercase hover:bg-[rgba(0,212,255,0.08)] transition-all duration-300 cyan-glow"
            >
              Register for the Master Class
            </button>

            <p className="text-[10px] leading-relaxed text-[#3A5070]">
              We use your email to send registration and class details. Mobile
              number is used only for SMS class updates and only if you check the
              box above. You can opt out of SMS at any time by replying STOP. We
              do not sell your information.
            </p>
          </form>
        )}
      </div>
    </div>
  );
}

const inputCls =
  "w-full bg-[#020810] border border-[rgba(90,112,153,0.3)] px-4 py-3 text-sm text-[#E8EDF5] placeholder:text-[#3A5070] focus:border-[#00D4FF] focus:outline-none transition-colors";

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="block text-[10px] tracking-[0.25em] uppercase text-[#5A7099] mb-2">
        {label}
      </span>
      {children}
    </label>
  );
}

const COUNTRIES = [
  "United States",
  "Canada",
  "United Kingdom",
  "India",
  "Australia",
  "United Arab Emirates",
  "Singapore",
  "Germany",
  "Netherlands",
  "France",
  "Nigeria",
  "South Africa",
  "Other",
];
