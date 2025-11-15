const modules = [
  {
    name: "Custody Control Room",
    description:
      "Multi-signature vault authorizations, activity heatmaps, and immutable audit trails mirrored to your sovereign data lake.",
    metrics: ["T+0 reconciliation", "Hardware-enforced policies"],
  },
  {
    name: "Execution Habitat",
    description:
      "Single-click RFQ, TWAP, and sniper algos across digital and traditional markets with venue-neutral price proofs.",
    metrics: ["Trade attribution by relationship", "Event-driven alerts"],
  },
  {
    name: "Intelligence Council",
    description:
      "Live macro dashboards, liquidity stress tests, and scenario guidance from former G-SIB and sovereign wealth strategists.",
    metrics: ["Encrypted weekly briefings", "Risk bands per family entity"],
  },
  {
    name: "Private Office Desk",
    description:
      "Concierge requests for structured products, direct lending, and bespoke reporting, orchestrated by a discreet operations desk.",
    metrics: ["Response SLA under 6 minutes", "Single source of truth"],
  },
];

export function PlatformSection() {
  return (
    <section
      id="platform"
      className="relative mt-28 rounded-[2.75rem] border border-white/8 bg-gradient-to-br from-white/[0.04] via-white/[0.02] to-white/[0.01] px-8 py-16 backdrop-blur-2xl lg:px-16"
    >
      <div className="mx-auto max-w-5xl text-center">
        <p className="text-xs uppercase tracking-[0.4em] text-white/40">
          Unified platform
        </p>
        <h2 className="mt-4 font-serif text-4xl leading-tight text-white">
          One console. Four institutional-grade disciplines.
        </h2>
        <p className="mt-4 text-base text-white/60">
          Accrue Flow was engineered alongside private banking clients to remove
          friction, surface the right intelligence at the right time, and
          orchestrate human counsel when judgment matters.
        </p>
      </div>
      <div className="relative mt-16 grid gap-10 md:grid-cols-2">
        <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-[linear-gradient(to_bottom,rgba(95,149,255,0)_0%,rgba(95,149,255,0.45)_45%,rgba(95,149,255,0)_100%)] md:block" />
        {modules.map((module, index) => (
          <article
            key={module.name}
            className="relative rounded-3xl border border-white/10 bg-white/[0.03] p-7 shadow-[0_0_45px_rgba(84,143,255,0.16)] transition hover:border-white/25 hover:bg-white/[0.05]"
          >
            <div className="flex items-center gap-5">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-sm font-semibold text-white/70">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="font-serif text-2xl text-white">{module.name}</h3>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-white/65">
              {module.description}
            </p>
            <div className="mt-6 grid gap-3 text-xs uppercase tracking-[0.3em] text-white/40">
              {module.metrics.map((metric) => (
                <div
                  key={metric}
                  className="flex items-center gap-3 rounded-full border border-white/10 bg-black/30 px-5 py-3"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_12px_rgba(113,179,255,0.75)]" />
                  {metric}
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
