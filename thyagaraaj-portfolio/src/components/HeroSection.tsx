"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Bot,
  Cloud,
  Code2,
  Database,
  Globe,
  Layers,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { BRAND, TARGET_MARKETS } from "@/data/portfolio";

const HERO_PILLARS = [
  { icon: Bot, label: "AI Engineer" },
  { icon: Code2, label: "Full-Stack Developer" },
  { icon: Layers, label: "AI Agent Developer" },
  { icon: Cloud, label: "Cloud Solutions" },
  { icon: Globe, label: "Worldwide Freelance Services" },
];

const TECH_ORBIT = [
  { icon: Bot, label: "Multi-Agent AI", detail: "LangGraph & RAG" },
  { icon: Code2, label: "Web Platforms", detail: "Next.js & TypeScript" },
  { icon: Cloud, label: "Cloud & CRM", detail: "AWS & Automation" },
  { icon: ShieldCheck, label: "App Security", detail: "RBAC & API Guard" },
  { icon: Database, label: "Data Analytics", detail: "SQL & Power BI" },
  { icon: Terminal, label: "FastAPI Backend", detail: "Python & PostgreSQL" },
];

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative z-10 flex min-h-screen items-center pb-20 pt-28 sm:pt-32 lg:pb-24"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="lg:col-span-7"
        >
          <div className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-cyan-400/30 bg-[#10233D]/80 px-4 py-1.5 text-xs font-medium text-cyan-200 backdrop-blur-md">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-cyan-400" />
            </span>
            Available remotely for international projects • Based in India, serving clients worldwide
          </div>

          <h1 className="mt-6 font-display text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.5rem]">
            Transform Your Business with{" "}
            <span className="bg-gradient-to-r from-[#60A5FA] via-[#38BDF8] to-[#06B6D4] bg-clip-text text-transparent">
              AI, Automation &amp; Modern Technology.
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#A9BCD4] sm:text-lg">
            From professional websites to intelligent AI agents, cloud
            infrastructure, CRM automation, cybersecurity, and business
            analytics — I create digital solutions that help businesses grow
            worldwide.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a href="#requirements" className="btn-primary px-7 py-3.5 text-sm sm:text-base">
              Hire Me
              <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#services" className="btn-secondary px-7 py-3.5 text-sm sm:text-base">
              Explore Services
            </a>
            <a href="#calculator" className="btn-accent px-6 py-3.5 text-sm sm:text-base">
              Start Your Project
            </a>
          </div>

          <div className="mt-9 flex flex-wrap gap-2.5">
            {HERO_PILLARS.map(({ icon: Icon, label }) => (
              <span
                key={label}
                className="inline-flex items-center gap-2 rounded-xl border border-blue-400/20 bg-[#10233D]/65 px-3.5 py-2 text-xs font-medium text-blue-100 backdrop-blur-sm sm:text-sm"
              >
                <Icon className="h-4 w-4 text-cyan-400" />
                {label}
              </span>
            ))}
          </div>

          <div className="mt-8 border-t border-blue-400/15 pt-5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7A94B5]">
              Remote Delivery For Businesses Across
            </p>
            <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1.5 text-sm font-medium text-[#A9BCD4]">
              {TARGET_MARKETS.map((market) => (
                <span key={market} className="inline-flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-400/80" />
                  {market}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.12, ease: "easeOut" }}
          className="lg:col-span-5"
        >
          <div className="relative mx-auto max-w-md lg:max-w-none">
            <div
              aria-hidden="true"
              className="absolute -inset-1 rounded-[28px] bg-gradient-to-br from-[#2563EB]/45 via-transparent to-[#06B6D4]/40 opacity-75 blur-xl"
            />

            <div className="glass-card relative overflow-hidden rounded-[26px] p-6 sm:p-7">
              <div className="flex items-center justify-between border-b border-blue-400/15 pb-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-cyan-300">
                    Lead Engineer &amp; Founder
                  </p>
                  <h2 className="mt-1 font-display text-xl font-bold text-white">
                    {BRAND.owner}
                  </h2>
                  <p className="text-xs text-[#A9BCD4]">{BRAND.shortRole}</p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-400/35 bg-gradient-to-br from-[#2563EB]/30 to-[#06B6D4]/25 font-display text-lg font-bold text-cyan-200 shadow-glow-sm">
                  TD
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#A9BCD4]">
                &ldquo;{BRAND.tagline}&rdquo;
              </p>

              <div className="mt-5 grid grid-cols-2 gap-3">
                {TECH_ORBIT.map(({ icon: Icon, label, detail }, index) => (
                  <motion.div
                    key={label}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.22 + index * 0.06 }}
                    className="group rounded-2xl border border-blue-400/15 bg-[#071426]/65 p-3.5 transition-all duration-200 hover:border-cyan-400/45 hover:bg-[#0D213D]/90"
                  >
                    <Icon className="h-5 w-5 text-cyan-400 transition-transform duration-200 group-hover:scale-110" />
                    <p className="mt-2 text-xs font-semibold text-white">
                      {label}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#7A94B5]">{detail}</p>
                  </motion.div>
                ))}
              </div>

              <div className="mt-5 rounded-2xl border border-blue-400/20 bg-gradient-to-r from-[#2563EB]/15 to-[#06B6D4]/10 p-4">
                <div className="flex items-center justify-between text-xs font-semibold text-cyan-200">
                  <span>Milestone Payment Structure</span>
                  <span className="font-mono">USD Primary</span>
                </div>
                <div className="mt-2.5 grid grid-cols-3 gap-2 text-center">
                  <div className="rounded-xl bg-[#071426]/70 px-2 py-2">
                    <p className="font-display text-base font-bold text-white">50%</p>
                    <p className="text-[10px] text-[#A9BCD4]">Advance</p>
                  </div>
                  <div className="rounded-xl bg-[#071426]/70 px-2 py-2">
                    <p className="font-display text-base font-bold text-cyan-300">30%</p>
                    <p className="text-[10px] text-[#A9BCD4]">Demo Approval</p>
                  </div>
                  <div className="rounded-xl bg-[#071426]/70 px-2 py-2">
                    <p className="font-display text-base font-bold text-blue-300">20%</p>
                    <p className="text-[10px] text-[#A9BCD4]">Final Delivery</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
