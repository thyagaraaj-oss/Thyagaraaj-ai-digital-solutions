"use client";

import { motion } from "framer-motion";
import { CheckCircle2, FileText, Layers, Rocket, ShieldAlert } from "lucide-react";
import { PAYMENT_MILESTONES } from "@/data/portfolio";

const MILESTONE_ICONS = [FileText, Layers, Rocket];

export default function PaymentMilestones() {
  return (
    <section id="milestones" className="relative z-10 py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="section-eyebrow">
            <Layers className="h-3.5 w-3.5" />
            Payment Milestones
          </span>
          <h2 className="section-title">
            Transparent Project{" "}
            <span className="text-gradient-blue">Payment Structure</span>
          </h2>
          <p className="section-subtitle">
            Every approved project follows a clear three-stage milestone plan so
            you stay informed and approve progress before final production
            handover.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {PAYMENT_MILESTONES.map((milestone, idx) => {
            const Icon = MILESTONE_ICONS[idx] || Layers;
            return (
              <motion.article
                key={milestone.step}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="glass-card-hover flex h-full flex-col rounded-3xl p-6 sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#2563EB]/30 to-[#06B6D4]/20 text-cyan-300 ring-1 ring-cyan-400/25">
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="font-display text-3xl font-bold text-cyan-300">
                    {milestone.percentage}%
                  </span>
                </div>

                <p className="mt-5 text-xs font-semibold uppercase tracking-[0.14em] text-blue-300">
                  Milestone {milestone.step}
                </p>
                <h3 className="mt-1 font-display text-xl font-bold text-white">
                  {milestone.percentage}% {milestone.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-[#7A94B5]">
                  When: {milestone.timing}
                </p>

                <blockquote className="mt-4 rounded-xl border-l-2 border-cyan-400 bg-[#071426]/70 px-4 py-3 text-xs leading-relaxed text-blue-100">
                  &ldquo;{milestone.quote}&rdquo;
                </blockquote>

                <ol className="mt-5 flex-1 space-y-2.5 text-sm text-[#A9BCD4]">
                  {milestone.process.map((stepText) => (
                    <li key={stepText} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                      <span>{stepText}</span>
                    </li>
                  ))}
                </ol>

                <div className="mt-6 rounded-xl border border-blue-400/15 bg-[#0A1A31]/80 p-3 text-xs text-[#A9BCD4]">
                  <span className="font-semibold text-white">Handover scope: </span>
                  {milestone.deliverableNote}
                </div>
              </motion.article>
            );
          })}
        </div>

        <div className="mt-8 flex items-start gap-3.5 rounded-2xl border border-blue-400/25 bg-[#10233D]/70 p-5 text-sm text-[#A9BCD4]">
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-cyan-400" />
          <p className="leading-relaxed">
            <strong className="text-white">
              Demo Access vs. Final Production Handover:
            </strong>{" "}
            Milestone 2 provides access to a working demo or staging environment
            for review and agreed feedback. Source ownership, production
            deployment, and final credentials are transferred only after the
            remaining 20% Milestone 3 payment is confirmed. Revision limits and
            out-of-scope change requests are clearly defined in each mutual
            project agreement.
          </p>
        </div>
      </div>
    </section>
  );
}
