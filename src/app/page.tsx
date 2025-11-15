import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { InsightsSection } from "./components/InsightsSection";
import { JourneySection } from "./components/JourneySection";
import { MandateSection } from "./components/MandateSection";
import { PlatformSection } from "./components/PlatformSection";
import { SecuritySection } from "./components/SecuritySection";

const stats = [
  { label: "Capital safeguarded", value: "$12.4B" },
  { label: "Jurisdictions with coverage", value: "17" },
  { label: "Avg. onboarding time", value: "21 days" },
  { label: "Incidents in 6 years", value: "0" },
];

const partners = [
  "Swiss SIX",
  "MAS Regulated Desks",
  "CME Clearing",
  "Fireblocks Institutional",
  "Elliptic Surveillance",
];

export default function Home() {
  return (
    <main className="relative mx-auto flex min-h-screen max-w-6xl flex-col gap-24 px-6 pb-24 pt-10 sm:px-10 lg:px-0">
      <div className="absolute -top-40 left-1/2 h-[640px] w-[640px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(92,148,255,0.4),transparent_65%)] blur-3xl" />
      <Hero />
      <section className="grid gap-6 rounded-3xl border border-white/8 bg-black/35 p-6 backdrop-blur-2xl md:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-3xl border border-white/10 bg-white/[0.04] px-6 py-8 shadow-[0_0_25px_rgba(91,150,255,0.22)]"
          >
            <p className="text-xs uppercase tracking-[0.35em] text-white/40">
              {stat.label}
            </p>
            <p className="mt-4 font-serif text-3xl text-white">{stat.value}</p>
          </div>
        ))}
      </section>
      <section className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-white/8 bg-white/[0.02] px-8 py-6 text-xs uppercase tracking-[0.4em] text-white/40 backdrop-blur-2xl">
        <span className="text-white/60">Counterparties & Infrastructure</span>
        <div className="flex flex-wrap items-center gap-4 text-white/45">
          {partners.map((partner) => (
            <span
              key={partner}
              className="rounded-full border border-white/10 bg-black/40 px-5 py-2"
            >
              {partner}
            </span>
          ))}
        </div>
      </section>
      <MandateSection />
      <PlatformSection />
      <SecuritySection />
      <InsightsSection />
      <JourneySection />
      <ContactSection />
      <Footer />
    </main>
  );
}

