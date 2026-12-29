"use client";

import { motion } from "framer-motion";
import {
  BadgeDollarSign,
  CheckCircle2,
  Clock,
  CreditCard,
  Globe2,
  Lock,
  ShieldCheck,
  Smartphone,
  Wallet,
} from "lucide-react";
import { PAYMENT_METHODS, PAYMENT_STATUS_STAGES } from "@/data/portfolio";
import type { PaymentMethod } from "@/types";

const METHOD_STYLES: Record<
  PaymentMethod["id"],
  { icon: typeof CreditCard; accent: string; code: string }
> = {
  stripe: {
    icon: CreditCard,
    accent: "from-indigo-500/25 to-blue-500/20 text-indigo-200 border-indigo-400/30",
    code: "STR",
  },
  paypal: {
    icon: Wallet,
    accent: "from-blue-500/25 to-cyan-500/20 text-blue-200 border-blue-400/30",
    code: "PP",
  },
  wise: {
    icon: Globe2,
    accent: "from-emerald-500/20 to-cyan-500/20 text-emerald-200 border-emerald-400/30",
    code: "WISE",
  },
  payoneer: {
    icon: BadgeDollarSign,
    accent: "from-orange-500/20 to-amber-500/15 text-amber-200 border-amber-400/30",
    code: "PYN",
  },
  gpay: {
    icon: Smartphone,
    accent: "from-sky-500/25 to-blue-500/20 text-sky-200 border-sky-400/30",
    code: "GPay",
  },
  paytm: {
    icon: Smartphone,
    accent: "from-cyan-500/25 to-blue-600/20 text-cyan-200 border-cyan-400/30",
    code: "PTM",
  },
};

export default function GlobalPayments() {
  return (
    <section id="payments" className="relative z-10 py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="section-eyebrow">
            <ShieldCheck className="h-3.5 w-3.5" />
            International Payment Methods
          </span>
          <h2 className="section-title">
            Secure &amp; Flexible{" "}
            <span className="text-gradient-blue">Global Payments</span>
          </h2>
          <p className="section-subtitle">
            Primary quotations are issued in <strong className="text-white">USD</strong>.
            INR instructions are available for India-based projects when
            applicable. Actual bank fees, exchange rates, and provider charges
            may apply.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PAYMENT_METHODS.map((method, idx) => {
            const style = METHOD_STYLES[method.id];
            const Icon = style.icon;
            return (
              <motion.article
                key={method.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="glass-card-hover flex h-full flex-col rounded-3xl p-6"
              >
                <div className="flex items-center justify-between gap-3">
                  <div
                    className={`flex h-12 items-center gap-2 rounded-2xl border bg-gradient-to-br px-3.5 font-display text-sm font-bold ${style.accent}`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{style.code}</span>
                  </div>
                  <span className="rounded-full border border-blue-400/20 bg-[#071426]/80 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-[#A9BCD4]">
                    {method.integrationType}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-lg font-bold text-white">
                  {method.name}
                </h3>
                <p className="text-xs font-medium text-cyan-300">
                  {method.subtitle}
                </p>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#A9BCD4]">
                  {method.description}
                </p>

                <div className="mt-4 space-y-1.5 border-t border-blue-400/15 pt-3.5 text-xs">
                  <div className="flex justify-between gap-2">
                    <span className="text-[#7A94B5]">Availability</span>
                    <span className="text-right font-medium text-white">
                      {method.regions}
                    </span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-[#7A94B5]">Currencies</span>
                    <span className="text-right font-mono text-cyan-200">
                      {method.currencies}
                    </span>
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-2 rounded-xl border border-amber-400/20 bg-amber-500/5 px-3 py-2 text-[11px] text-amber-200/90">
                  <Lock className="h-3.5 w-3.5 shrink-0" />
                  <span>
                    Link issued upon quote approval &amp; gateway activation
                  </span>
                </div>
              </motion.article>
            );
          })}
        </div>

        <p className="mt-6 text-center text-xs leading-relaxed text-[#7A94B5]">
          No direct checkout buttons are active before merchant verification and
          project quotation approval. Stripe &amp; PayPal use server-side
          verification and signed webhooks when enabled; secret credentials are
          never exposed in frontend code.
        </p>

        <div className="glass-card mt-12 rounded-3xl p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-display text-xl font-bold text-white">
                Customer Payment Status Journey
              </h3>
              <p className="mt-1 text-sm text-[#A9BCD4]">
                Every confirmed milestone is tracked transparently from initial
                invoice through final handover.
              </p>
            </div>
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-200">
              <Clock className="h-3.5 w-3.5" />
              Verified Server-Side / Invoice Receipt
            </span>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {PAYMENT_STATUS_STAGES.map((item, idx) => (
              <div
                key={item.stage}
                className="relative rounded-2xl border border-blue-400/15 bg-[#071426]/75 p-4"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-semibold text-cyan-300">
                    Stage {idx + 1}
                  </span>
                  <CheckCircle2 className="h-4 w-4 text-blue-400/60" />
                </div>
                <p className="mt-2 font-display text-sm font-bold text-white">
                  {item.stage}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#7A94B5]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
