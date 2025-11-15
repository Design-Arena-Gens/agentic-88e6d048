const assurances = [
  {
    title: "Defence-in-depth custody",
    bullet:
      "Tier-1 regulated custodians in Switzerland, Singapore, and Abu Dhabi with mirrored cold storage attestations.",
  },
  {
    title: "Always-encrypted data spine",
    bullet:
      "Post-quantum ready encryption, hardware-backed HSM signing, real-time anomaly detection, and dual-control release.",
  },
  {
    title: "Independent oversight",
    bullet:
      "Big Four SOC 2 Type II audits, daily reconciliation by an external trustee, and continuous penetration testing.",
  },
  {
    title: "Privileged access council",
    bullet:
      "Four eyes principle on every privileged session, biometric approvals, and documentary evidence stored immutably.",
  },
];

export function SecuritySection() {
  return (
    <section
      id="security"
      className="relative mt-28 rounded-[2.75rem] border border-white/12 bg-black/35 px-8 py-16 backdrop-blur-3xl md:px-16"
    >
      <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:items-center">
        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-white/40">
            Security standard
          </p>
          <h2 className="mt-4 font-serif text-4xl text-white">
            Trust is earned through verifiable controls.
          </h2>
          <p className="mt-5 max-w-xl text-base text-white/60">
            Every workflow inside Accrue Flow maps to binding regulatory
            frameworks and is continuously supervised by independent oversight.
            Transparency is not a marketing claim—it is enforceable logic.
          </p>
          <div className="mt-10 grid gap-6">
            {assurances.map((item) => (
              <div
                key={item.title}
                className="rounded-3xl border border-white/10 bg-white/[0.06] p-6 shadow-[0_0_30px_rgba(95,150,255,0.15)]"
              >
                <h3 className="font-serif text-xl text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/65">
                  {item.bullet}
                </p>
              </div>
            ))}
          </div>
        </div>
        <div className="relative">
          <div className="absolute inset-0 rounded-[2rem] bg-[radial-gradient(circle_at_top,rgba(102,158,255,0.25),transparent_75%)] blur-2xl" />
          <div className="relative space-y-5 rounded-[2rem] border border-white/10 bg-white/10 p-8 backdrop-blur-2xl">
            <div className="flex items-center justify-between text-xs uppercase tracking-[0.4em] text-white/60">
              <span>Live integrity feed</span>
              <span>15:00 ZURICH</span>
            </div>
            <div className="space-y-4 text-sm text-white/80">
              <div className="flex items-center justify-between rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-5 py-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-emerald-200/80">
                    COLD STORAGE
                  </p>
                  <p className="font-serif text-lg text-white">
                    99.998% secure uptime
                  </p>
                </div>
                <span className="text-xs text-emerald-200/70">
                  Verified 12 seconds ago
                </span>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/45 px-5 py-4">
                <p className="text-xs uppercase tracking-[0.3em] text-white/40">
                  CROSS-JURISDICTION WATCH
                </p>
                <ul className="mt-3 space-y-2 text-sm">
                  <li className="flex items-center justify-between text-white/70">
                    <span>MiFID II • Article 24</span>
                    <span className="text-emerald-300/80">Aligned</span>
                  </li>
                  <li className="flex items-center justify-between text-white/70">
                    <span>MAS TRM • 2024</span>
                    <span className="text-emerald-300/80">Aligned</span>
                  </li>
                  <li className="flex items-center justify-between text-white/70">
                    <span>ADGM FSRA</span>
                    <span className="text-emerald-300/80">Aligned</span>
                  </li>
                </ul>
              </div>
              <div className="rounded-2xl border border-white/15 bg-white/5 px-5 py-4 text-xs uppercase tracking-[0.3em] text-white/50">
                <div className="flex items-center justify-between">
                  <span>Incident response</span>
                  <span>0 deviations • 6 years</span>
                </div>
                <div className="mt-3 h-2 rounded-full bg-white/10">
                  <div className="h-2 w-11/12 rounded-full bg-gradient-to-r from-emerald-400 via-sky-400 to-blue-500 shadow-[0_0_20px_rgba(96,165,250,0.6)]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

