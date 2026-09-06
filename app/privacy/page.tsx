import Link from "next/link";

export const metadata = {
  title: "Privacy Policy — Enlive Yourself",
};

export default function PrivacyPage() {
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
          Privacy <span className="italic text-[#C9A84C]">Policy</span>
        </h1>

        <div className="space-y-6 text-sm text-[#8AA0BB] leading-relaxed">
          <p>
            Enlive Yourself (operating the brand Data Science Mastermind)
            respects your privacy. This policy explains what we collect and how
            we use it.
          </p>

          <Section title="Information we collect">
            Name, email address, country, and mobile phone number that you
            submit through our registration and lead-capture forms.
          </Section>

          <Section title="How we use it">
            To register you for classes and events, deliver join links and
            materials, respond to enquiries, and — only where you have given
            express consent — send SMS text messages about the AI Agent Master
            Class and related programmes.
          </Section>

          <Section title="SMS / text messaging">
            If you opt in to SMS, we send recurring automated marketing and
            informational messages to the number you provide. Message frequency
            varies. Message and data rates may apply. Reply STOP to unsubscribe
            at any time, or HELP for help. Mobile opt-in data and consent are
            not shared with or sold to third parties or affiliates for their
            marketing purposes.
          </Section>

          <Section title="Sharing">
            We do not sell your personal information. We share it only with
            service providers who help us operate (for example, email and SMS
            delivery platforms), under contract and only as needed.
          </Section>

          <Section title="Your choices">
            You can unsubscribe from email at any time via the link in each
            message, and from SMS by replying STOP. To request access or
            deletion of your data, contact us.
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
