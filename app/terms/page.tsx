import Link from "next/link";

export const metadata = {
  title: "Terms & Conditions — Enlive Yourself",
};

export default function TermsPage() {
  return (
    <div className="relative min-h-screen bg-[#020810] text-[#E8EDF5] font-mono">
      <div className="max-w-3xl mx-auto px-6 py-20">
        <Link
          href="/"
          className="text-[10px] tracking-[0.25em] uppercase text-[#5A7099] hover:text-[#00D4FF] transition-colors"
        >
          ← Enlive Yourself
        </Link>

        <h1
          className="mt-10 font-display text-4xl font-light mb-8"
          style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
        >
          Terms &amp; <span className="italic text-[#C9A84C]">Conditions</span>
        </h1>

        <div className="space-y-6 text-sm text-[#8AA0BB] leading-relaxed">
          <p>
            By registering for the AI Agent Master Class or submitting a form on
            this site, you agree to these terms.
          </p>

          <Section title="Registration">
            You agree to provide accurate contact details. Seats are limited and
            confirmed by email.
          </Section>

          <Section title="SMS programme">
            The Enlive Yourself SMS programme sends recurring automated marketing
            and informational messages about the AI Agent Master Class and
            related programmes to subscribers who opt in. Message frequency
            varies. Message and data rates may apply. Reply STOP to cancel or
            HELP for help. Carriers are not liable for delayed or undelivered
            messages.
          </Section>

          <Section title="Intellectual property">
            All course content, branding, and materials are the property of
            Enlive Yourself. Unauthorised reproduction or distribution is
            prohibited.
          </Section>

          <Section title="Contact">
            rajshree@enliveyourself.com · enliveyourself.com
          </Section>
        </div>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="text-[#E8EDF5] text-xs tracking-[0.2em] uppercase mb-2">
        {title}
      </h2>
      <p>{children}</p>
    </div>
  );
}
