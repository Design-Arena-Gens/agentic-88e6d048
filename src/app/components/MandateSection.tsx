const pillars = [
  {
    title: "Absolute discretion",
    description:
      "Segregated accounts at tier-1 custodians with provable air-gapped cold storage, onshore legal entities, and discreet relationship management.",
    detail: "Dual-signature release • 24/7 oversight",
  },
  {
    title: "Institutional execution",
    description:
      "Access to exchange, OTC, and on-chain liquidity across 54 venues with pre-trade analytics, best-ex rate verifier, and direct clearing.",
    detail: "Benchmark-synced monitoring • MiFID compliant",
  },
  {
    title: "Strategic intelligence",
    description:
      "Macro research, stress-test simulations, and treasury scenario planning delivered by a multidisciplinary council of former CIOs.",
    detail: "Private briefings • Scenario updates",
  },
];

export function MandateSection() {
  return (
    <section
      id="mandate"
      className="relative mt-24 grid gap-10 rounded-3xl border border-white/5 bg-white/[0.03] px-10 pb-14 pt-12 backdrop-blur-xl lg:grid-cols-4 lg:px-16"
    >
      <div className="lg:col-span-1">
        <p className="text-xs uppercase tracking-[0.4em] text-white/40">
          The mandate
        </p>
        <h2 className="mt-4 font-serif text-3xl text-white lg:text-4xl">
          Grounded in fiduciary duty, engineered like critical infrastructure.
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-white/60">
          Every experience, from onboarding to order routing, mirrors the
          diligence of a private banking relationship. We carry the weight of
          generational capital with a timeless, regulation-first architecture.
        </p>
      </div>
      <div className="lg:col-span-3">
        <div className="grid gap-8 md:grid-cols-3">
          {pillars.map((pillar) => (
            <article
              key={pillar.title}
              className="group relative flex flex-col justify-between rounded-3xl border border-white/10 bg-black/30 p-6 shadow-[0_0_35px_rgba(88,147,255,0.18)] transition hover:border-accent/60 hover:bg-black/20"
            >
              <div>
                <h3 className="font-serif text-2xl text-white">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-white/65">
                  {pillar.description}
                </p>
              </div>
              <div className="mt-8 flex items-center gap-3 text-[0.7rem] uppercase tracking-[0.35em] text-white/40">
                <span className="h-px flex-1 bg-gradient-to-r from-white/0 via-white/30 to-white/10" />
                {pillar.detail}
              </div>
              <div className="pointer-events-none absolute inset-0 rounded-3xl border border-white/5 opacity-0 transition group-hover:opacity-100" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

