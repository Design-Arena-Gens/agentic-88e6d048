export function Footer() {
  return (
    <footer className="mt-24 flex flex-col gap-6 rounded-3xl border border-white/10 bg-black/35 px-8 py-10 text-xs uppercase tracking-[0.35em] text-white/50 backdrop-blur-2xl md:flex-row md:items-center md:justify-between md:px-14">
      <div className="flex items-center gap-4 text-white/60">
        <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-sm font-semibold text-white">
          AF
        </span>
        Accrue Flow © {new Date().getFullYear()} • Digital Private Bank
      </div>
      <div className="flex flex-wrap gap-4 text-white/40">
        <a href="#mandate" className="transition hover:text-white">
          Mandate
        </a>
        <a href="#platform" className="transition hover:text-white">
          Platform
        </a>
        <a href="#security" className="transition hover:text-white">
          Security
        </a>
        <a href="#insights" className="transition hover:text-white">
          Insights
        </a>
        <a href="#contact" className="transition hover:text-white">
          Contact
        </a>
      </div>
      <div className="text-white/30">
        Regulated counterparties • FINMA • MAS • FSRA
      </div>
    </footer>
  );
}

