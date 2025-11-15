const steps = [
  {
    title: "Selection council",
    detail:
      "A three-party briefing with compliance, legal, and treasury leadership to align objectives, jurisdictions, and custodial structure.",
    marker: "Day 0",
  },
  {
    title: "Architecture blueprint",
    detail:
      "Infrastructure is configured across custody, reporting, and execution, with integration to your trusted advisors and auditors.",
    marker: "Day 5",
  },
  {
    title: "Parallel run + calibration",
    detail:
      "We simulate your policy set across shadow accounts, calibrate limits, and sign off on every control with your governance board.",
    marker: "Day 14",
  },
  {
    title: "Production orchestration",
    detail:
      "Go-live with council oversight, continuous monitoring, and a concierge desk tuned to your family office’s rhythm.",
    marker: "Day 21",
  },
];

export function JourneySection() {
  return (
    <section className="relative mt-28 rounded-[2.75rem] border border-white/10 bg-black/30 px-8 py-16 backdrop-blur-2xl md:px-16">
      <div className="flex flex-col gap-12 lg:flex-row lg:items-center">
        <div className="lg:w-1/3">
          <p className="text-xs uppercase tracking-[0.4em] text-white/40">
            Onboarding flow
          </p>
          <h2 className="mt-4 font-serif text-4xl text-white">
            A concierge-led journey with verified milestones.
          </h2>
          <p className="mt-5 text-sm text-white/60">
            From the first briefing to production oversight, Accrue Flow treats
            every step as part of an audit-ready lifecycle. Your team has a
            single accountability partner throughout.
          </p>
        </div>
        <div className="relative flex-1">
          <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-white/0 via-white/40 to-white/0" />
          <div className="space-y-6 pl-12">
            {steps.map((step, index) => (
              <div
                key={step.title}
                className="relative rounded-3xl border border-white/12 bg-white/[0.05] p-6 shadow-[0_0_30px_rgba(91,150,255,0.2)] transition hover:border-accent/50 hover:bg-white/[0.08]"
              >
                <div className="absolute left-[-2.65rem] top-8 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 font-serif text-white">
                  {String(index + 1)}
                </div>
                <p className="text-xs uppercase tracking-[0.3em] text-white/40">
                  {step.marker}
                </p>
                <h3 className="mt-2 font-serif text-2xl text-white">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/65">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

