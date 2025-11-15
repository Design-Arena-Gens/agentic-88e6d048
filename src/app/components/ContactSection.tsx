export function ContactSection() {
  return (
    <section
      id="contact"
      className="relative mt-32 overflow-hidden rounded-[3rem] border border-white/12 bg-gradient-to-br from-white/[0.08] via-white/[0.03] to-white/[0.02] px-8 py-16 text-white shadow-[0_0_80px_rgba(90,148,255,0.35)] backdrop-blur-2xl md:px-16"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(126,184,255,0.45),transparent_65%)] opacity-75" />
      <div className="relative grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-white/60">
            Private onboarding
          </p>
          <h2 className="mt-5 font-serif text-4xl md:text-5xl">
            Reserve a confidential strategy council.
          </h2>
          <p className="mt-6 max-w-xl text-sm text-white/70">
            Submit a secure request and our onboarding desk will coordinate a
            briefing with a managing partner within 24 hours. NDAs, due
            diligence packages, and jurisdictional documentation are provided on
            first contact.
          </p>
          <div className="mt-10 flex flex-wrap gap-4 text-xs uppercase tracking-[0.4em] text-white/60">
            <div className="rounded-full border border-white/30 bg-white/10 px-5 py-3">
              Serving family offices $50M+
            </div>
            <div className="rounded-full border border-white/30 bg-white/10 px-5 py-3">
              Discreet cross-border execution
            </div>
            <div className="rounded-full border border-white/30 bg-white/10 px-5 py-3">
              24/7 operations
            </div>
          </div>
        </div>
        <form className="relative grid gap-5 rounded-[2.5rem] border border-white/20 bg-black/40 p-8 text-sm backdrop-blur-2xl">
          <div className="grid gap-1.5">
            <label className="text-xs uppercase tracking-[0.4em] text-white/50">
              Full name
            </label>
            <input
              type="text"
              placeholder="Jordan Clarke"
              className="rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/40"
            />
          </div>
          <div className="grid gap-1.5">
            <label className="text-xs uppercase tracking-[0.4em] text-white/50">
              Office email
            </label>
            <input
              type="email"
              placeholder="initials@familyoffice.com"
              className="rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/40"
            />
          </div>
          <div className="grid gap-1.5">
            <label className="text-xs uppercase tracking-[0.4em] text-white/50">
              Jurisdiction focus
            </label>
            <input
              type="text"
              placeholder="Switzerland • Singapore • ADGM"
              className="rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/40"
            />
          </div>
          <div className="grid gap-1.5">
            <label className="text-xs uppercase tracking-[0.4em] text-white/50">
              Capital scope
            </label>
            <select className="rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white/80 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/40">
              <option className="bg-black">50M – 100M USD</option>
              <option className="bg-black">100M – 250M USD</option>
              <option className="bg-black">250M – 500M USD</option>
              <option className="bg-black">500M+ USD</option>
            </select>
          </div>
          <div className="grid gap-1.5">
            <label className="text-xs uppercase tracking-[0.4em] text-white/50">
              Intent
            </label>
            <textarea
              placeholder="Outline your objectives, timelines, and current custodial setup."
              rows={4}
              className="resize-none rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/40"
            />
          </div>
          <button
            type="submit"
            className="mt-4 inline-flex items-center justify-center rounded-full border border-white/20 bg-white px-6 py-3 text-xs font-semibold uppercase tracking-[0.35em] text-black transition hover:border-accent hover:bg-accent"
          >
            Schedule confidential call
          </button>
          <p className="text-[0.65rem] text-white/40">
            We respond to qualified requests within one business day. All
            submissions are encrypted in transit and at rest.
          </p>
        </form>
      </div>
    </section>
  );
}

