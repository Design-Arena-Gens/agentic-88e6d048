"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import dynamic from "next/dynamic";

const TrustGlobe = dynamic(() => import("./TrustGlobe"), {
  ssr: false,
});

const navLinks = [
  { title: "Mandate", href: "#mandate" },
  { title: "Platform", href: "#platform" },
  { title: "Security", href: "#security" },
  { title: "Insights", href: "#insights" },
];

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden rounded-3xl border border-white/5 bg-gradient-to-br from-white/5 via-white/3 to-white/[0.02] px-8 pb-24 pt-10 shadow-[0_0_120px_rgba(48,101,255,0.25)] backdrop-blur-2xl md:px-14 xl:px-20">
      <div className="pointer-events-none absolute inset-0">
        <video
          className="absolute inset-0 h-full w-full object-cover opacity-20"
          autoPlay
          loop
          muted
          playsInline
          poster="https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1200&q=80"
        >
          <source
            src="https://cdn.coverr.co/videos/coverr-stock-trading-5986/1080p.mp4"
            type="video/mp4"
          />
        </video>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,var(--color-accent-soft),transparent_45%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(140deg,rgba(6,8,24,0.6),rgba(6,8,24,0.95))]" />
      </div>
      <header className="relative z-10 flex flex-col gap-6 pb-20 lg:flex-row lg:items-center lg:justify-between">
        <Link href="/" className="flex items-center gap-3 text-sm uppercase">
          <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/5 font-semibold tracking-[0.35em] text-white">
            AF
          </span>
          <div className="flex flex-col">
            <span className="font-semibold tracking-[0.4em] text-white">
              ACCRUE
            </span>
            <span className="text-xs tracking-[0.35em] text-white/60">
              PRIVATE FLOW
            </span>
          </div>
        </Link>
        <nav className="flex items-center justify-between gap-4 text-sm text-white/70">
          <div className="hidden items-center gap-7 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.title}
                href={link.href}
                className="transition hover:text-white"
              >
                {link.title}
              </a>
            ))}
          </div>
          <Link
            href="#contact"
            className="rounded-full border border-white/30 bg-white/10 px-5 py-2 text-sm font-medium text-white shadow-[0_0_30px_rgba(82,149,255,0.25)] backdrop-blur-lg transition hover:bg-white/15"
          >
            Secure Onboarding
          </Link>
        </nav>
      </header>

      <div className="relative z-10 grid gap-12 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div className="max-w-2xl">
          <motion.p
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-2 text-xs tracking-[0.3em] text-white/60 backdrop-blur-xl"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            DIGITAL PRIVATE BANK
            <span className="inline-flex h-1.5 w-1.5 rounded-full bg-white" />
            ESTABLISHED FOR THE NEXT 50 YEARS
          </motion.p>
          <motion.h1
            className="font-serif text-4xl leading-snug text-white md:text-5xl lg:text-6xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.7 }}
          >
            Fortify generational wealth with a timeless digital mandate.
          </motion.h1>
          <motion.p
            className="mt-6 max-w-xl text-lg leading-relaxed text-white/70"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7 }}
          >
            Accrue Flow unifies custody, multi-venue execution, and macro
            intelligence into a single secure console designed for family
            offices and private banks. Every action is traced, encrypted, and
            counselled by former institutional chiefs.
          </motion.p>
          <motion.div
            className="mt-10 flex flex-wrap items-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
          >
            <Link
              href="#contact"
              className="group inline-flex items-center gap-3 rounded-full border border-accent/40 bg-white text-sm font-semibold uppercase tracking-[0.3em] text-black transition hover:border-accent hover:bg-accent hover:text-black"
            >
              <span className="px-8 py-3">Request Council Call</span>
              <span className="mr-1 flex h-11 w-11 items-center justify-center rounded-full border border-black/15 bg-black/5 font-serif text-lg transition group-hover:border-black/40 group-hover:bg-black/30">
                →
              </span>
            </Link>
            <div className="flex items-center gap-4 rounded-full border border-white/10 bg-white/5 px-6 py-3 text-xs uppercase tracking-[0.3em] text-white/60">
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.8)]" />
              Regulated counterparties across CH, SG, and ADGM
            </div>
          </motion.div>
        </div>
        <motion.div
          className="relative flex items-center justify-center"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.35, duration: 0.8 }}
        >
          <div className="absolute -inset-10 rounded-full bg-[radial-gradient(circle,rgba(116,168,255,0.28),transparent_70%)] blur-3xl" />
          <TrustGlobe />
        </motion.div>
      </div>
    </section>
  );
}

