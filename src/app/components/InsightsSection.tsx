const briefings = [
  {
    title: "Digital Assets Liquidity Pulse",
    date: "Weekly",
    summary:
      "Venue-by-venue liquidity, depth, and slippage analytics benchmarked against sovereign treasury standards.",
  },
  {
    title: "Macro Radar: Interest Rate Repricing",
    date: "Bi-weekly",
    summary:
      "Forward rate curves, cross-asset volatility surface, and central bank narrative analysis delivered in a six-minute digest.",
  },
  {
    title: "Treasury Heatmap",
    date: "Daily",
    summary:
      "Automated covenant monitoring, cash ladder forecasting, and cross-entity FX hedging recommendations.",
  },
];

const council = [
  {
    name: "Alexis Moreau",
    role: "Former Group Treasurer, G-SIB Bank",
  },
  {
    name: "Farah Al Mansoori",
    role: "Governor, Sovereign Wealth Macro Office",
  },
  {
    name: "Noah Bennett",
    role: "Chief Risk Officer, Global Hedge Fund",
  },
];

export function InsightsSection() {
  return (
    <section
      id="insights"
      className="relative mt-28 rounded-[2.75rem] border border-white/10 bg-white/[0.04] px-8 py-16 backdrop-blur-2xl md:px-16"
    >
      <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-white/40">
            Intelligence briefings
          </p>
          <h2 className="mt-4 font-serif text-4xl text-white">
            Intelligence that anticipates, not reacts.
          </h2>
          <p className="mt-5 text-base text-white/60">
            Accrue Flow’s macro council synthesizes cross-asset signals,
            geopolitical risk, and treasury mandates into concise briefings.
            Every briefing is authenticated, encrypted, and recorded for audit.
          </p>
          <div className="mt-10 grid gap-6">
            {briefings.map((briefing) => (
              <article
                key={briefing.title}
                className="rounded-3xl border border-white/12 bg-black/30 p-6 shadow-[0_0_35px_rgba(79,137,255,0.18)] transition hover:border-white/30 hover:bg-black/20"
              >
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-white/40">
                  <span>{briefing.date}</span>
                  <span>Encrypted delivery</span>
                </div>
                <h3 className="mt-4 font-serif text-2xl text-white">
                  {briefing.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/65">
                  {briefing.summary}
                </p>
              </article>
            ))}
          </div>
        </div>
        <div className="relative">
          <div className="absolute inset-0 rounded-[2.5rem] bg-[conic-gradient(from_180deg_at_50%_50%,rgba(120,167,255,0.25),rgba(3,6,16,0.65),rgba(120,167,255,0.25))] blur-2xl" />
          <div className="relative rounded-[2.5rem] border border-white/12 bg-white/[0.06] p-8 text-white shadow-[0_0_50px_rgba(109,165,255,0.25)] backdrop-blur-2xl">
            <p className="text-xs uppercase tracking-[0.35em] text-white/60">
              Council at your disposal
            </p>
            <h3 className="mt-4 font-serif text-3xl text-white">
              The Accrue Council
            </h3>
            <p className="mt-4 text-sm text-white/65">
              A private forum of capital allocators, risk chiefs, and former
              regulators available for strategic counsel sessions within four
              hours of any request.
            </p>
            <div className="mt-8 space-y-4 text-sm text-white/70">
              {council.map((member) => (
                <div
                  key={member.name}
                  className="flex items-baseline justify-between rounded-2xl border border-white/12 bg-black/40 px-5 py-4"
                >
                  <div>
                    <p className="font-serif text-xl text-white">
                      {member.name}
                    </p>
                    <p className="text-xs uppercase tracking-[0.3em] text-white/40">
                      {member.role}
                    </p>
                  </div>
                  <span className="text-xs uppercase tracking-[0.3em] text-emerald-200/70">
                    On call
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-10 rounded-2xl border border-white/12 bg-gradient-to-r from-white/10 via-white/5 to-white/10 p-5 text-xs uppercase tracking-[0.35em] text-white/50">
              <div className="flex items-center justify-between">
                <span>Secure briefing vault</span>
                <span>AES-512 • PQ ready</span>
              </div>
              <div className="mt-3 h-1.5 rounded-full bg-white/10">
                <div className="h-1.5 w-10/12 rounded-full bg-gradient-to-r from-blue-400 via-sky-400 to-emerald-400" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

