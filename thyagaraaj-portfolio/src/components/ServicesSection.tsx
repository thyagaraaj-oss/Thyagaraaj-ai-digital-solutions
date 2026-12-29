"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Bot,
  Check,
  Code2,
  Database,
  Globe,
  Info,
  Scale,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { BRAND, COMPARISON_ROWS, SERVICES } from "@/data/portfolio";
import type { ServiceId } from "@/types";

const SERVICE_ICONS: Record<ServiceId, typeof Globe> = {
  "starter-website": Globe,
  "full-website": Code2,
  "ai-agents-cloud-crm": Bot,
  cybersecurity: ShieldCheck,
  "data-analytics": Database,
};

interface ServicesSectionProps {
  onSelectServiceForEnquiry: (serviceLabel: string) => void;
}

export default function ServicesSection({
  onSelectServiceForEnquiry,
}: ServicesSectionProps) {
  const [showCompare, setShowCompare] = useState(false);

  return (
    <section id="services" className="relative z-10 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="section-eyebrow">
              <Sparkles className="h-3.5 w-3.5" />
              Services &amp; Indicative Pricing
            </span>
            <h2 className="section-title">
              Tailored Digital Solutions for{" "}
              <span className="text-gradient-blue">Modern Businesses</span>
            </h2>
            <p className="section-subtitle">
              Choose a website foundation and combine AI agents, cloud
              automation, cybersecurity, or analytics based on your exact goals.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setShowCompare((prev) => !prev)}
              className="btn-secondary"
            >
              <Scale className="h-4 w-4 text-cyan-400" />
              {showCompare ? "Hide Comparison" : "Compare Packages"}
            </button>
            <button
              type="button"
              onClick={() =>
                onSelectServiceForEnquiry("Custom Package / Multiple Services")
              }
              className="btn-primary"
            >
              Request Custom Quote
            </button>
          </div>
        </div>

        <div
          id="pricing"
          className="mt-8 rounded-2xl border border-cyan-400/30 bg-gradient-to-r from-[#2563EB]/15 via-[#10233D]/90 to-[#06B6D4]/15 p-5 sm:p-6"
        >
          <div className="flex items-start gap-3.5">
            <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-300">
              <Info className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-base font-semibold text-white">
                Flexible Pricing &amp; Quotation Policy
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#A9BCD4]">
                {BRAND.pricingPolicyMessage}
              </p>
              <p className="mt-2 text-xs text-cyan-200/90">
                Displayed prices are indicative starting points — never
                automatically charged. Starter Website and Full Website are
                alternative website packages. Complete indicative estimate (Full
                Website + AI Agents + Cloud + CRM + Cybersecurity + Data
                Analytics): <strong className="text-white">$5,500 USD</strong>{" "}
                prior to custom scoping.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, idx) => {
            const Icon = SERVICE_ICONS[service.id];
            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className={`glass-card-hover relative flex h-full flex-col rounded-3xl p-6 sm:p-7 ${
                  service.highlighted
                    ? "border-cyan-400/50 ring-1 ring-cyan-400/25"
                    : ""
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
                      service.highlighted
                        ? "bg-gradient-to-br from-[#2563EB] to-[#06B6D4] text-white shadow-glow-sm"
                        : "bg-[#2563EB]/20 text-cyan-300"
                    }`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  {service.badge && (
                    <span
                      className={`rounded-full px-3 py-1 text-[11px] font-semibold ${
                        service.highlighted
                          ? "bg-cyan-500/20 text-cyan-200 ring-1 ring-cyan-400/40"
                          : "bg-blue-500/15 text-blue-200 ring-1 ring-blue-400/25"
                      }`}
                    >
                      {service.badge}
                    </span>
                  )}
                </div>

                <h3 className="mt-5 font-display text-xl font-bold text-white">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A9BCD4]">
                  {service.summary}
                </p>

                <div className="mt-5 rounded-2xl border border-blue-400/15 bg-[#071426]/70 px-4 py-3.5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7A94B5]">
                    {service.pricingType === "starting"
                      ? "Indicative Starting Price"
                      : "Pricing Basis"}
                  </p>
                  <p className="mt-1 font-display text-2xl font-bold text-white">
                    {service.pricingLabel}
                  </p>
                  {service.pricingType === "custom" && (
                    <p className="mt-0.5 text-xs text-cyan-300/90">
                      Reference estimate from ${service.indicativeUsd.toLocaleString()} USD
                      in calculator
                    </p>
                  )}
                  {service.mutuallyExclusiveGroup === "website" && (
                    <p className="mt-0.5 text-xs text-[#7A94B5]">
                      Alternative website foundation package
                    </p>
                  )}
                </div>

                <ul className="mt-5 flex-1 space-y-2.5 text-sm text-[#A9BCD4]">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-5 text-xs text-[#7A94B5]">
                  <span className="font-semibold text-blue-200">Best for:</span>{" "}
                  {service.idealFor}
                </p>

                <div className="mt-6 flex flex-col gap-2.5">
                  <button
                    type="button"
                    onClick={() => onSelectServiceForEnquiry(service.title)}
                    className={
                      service.highlighted
                        ? "btn-accent w-full"
                        : "btn-primary w-full"
                    }
                  >
                    Enquire About Package
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </motion.article>
            );
          })}

          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.25 }}
            className="flex h-full flex-col justify-between rounded-3xl border border-dashed border-cyan-400/40 bg-gradient-to-br from-[#2563EB]/20 via-[#10233D]/85 to-[#06B6D4]/15 p-6 sm:p-7"
          >
            <div>
              <span className="inline-flex rounded-full bg-cyan-500/20 px-3 py-1 text-[11px] font-semibold text-cyan-200">
                Complete Solution Bundle
              </span>
              <h3 className="mt-5 font-display text-2xl font-bold text-white">
                Need a Custom Combination?
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#A9BCD4]">
                Combine Full Website Development with AI Agents, AWS Cloud, CRM
                Automation, Cybersecurity, and Data Analytics under one scoped
                agreement.
              </p>

              <div className="mt-6 space-y-2 rounded-2xl border border-blue-400/20 bg-[#071426]/75 p-4 text-sm">
                <div className="flex justify-between text-[#A9BCD4]">
                  <span>Full Website (starting)</span>
                  <span className="font-mono text-white">$2,000</span>
                </div>
                <div className="flex justify-between text-[#A9BCD4]">
                  <span>AI Agents + Cloud + CRM (est.)</span>
                  <span className="font-mono text-white">$1,500</span>
                </div>
                <div className="flex justify-between text-[#A9BCD4]">
                  <span>Cybersecurity (est.)</span>
                  <span className="font-mono text-white">$1,000</span>
                </div>
                <div className="flex justify-between text-[#A9BCD4]">
                  <span>Data Analytics (est.)</span>
                  <span className="font-mono text-white">$1,000</span>
                </div>
                <div className="flex justify-between border-t border-blue-400/20 pt-2.5 font-semibold text-cyan-300">
                  <span>Indicative Complete Total</span>
                  <span className="font-mono">$5,500 USD</span>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-2.5">
              <a href="#calculator" className="btn-secondary w-full">
                Estimate in Calculator
              </a>
              <button
                type="button"
                onClick={() =>
                  onSelectServiceForEnquiry(
                    "Complete Digital Solution (Full Website + AI + Security + Analytics)"
                  )
                }
                className="btn-primary w-full"
              >
                Start Your Project
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </motion.article>
        </div>

        {showCompare && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card mt-10 overflow-hidden rounded-3xl p-5 sm:p-7"
          >
            <div className="mb-4 flex items-center justify-between gap-4">
              <h3 className="font-display text-xl font-bold text-white">
                Package Comparison Overview
              </h3>
              <button
                type="button"
                onClick={() => setShowCompare(false)}
                className="text-xs font-semibold text-cyan-300 hover:text-cyan-200"
              >
                Close
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead>
                  <tr className="border-b border-blue-400/20 text-xs uppercase tracking-wider text-cyan-300">
                    <th className="py-3 pr-4">Feature</th>
                    <th className="py-3 px-4">Starter Website</th>
                    <th className="py-3 px-4">Full Website</th>
                    <th className="py-3 pl-4">Specialized Add-Ons</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-blue-400/10 text-[#A9BCD4]">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.feature}>
                      <td className="py-3.5 pr-4 font-semibold text-white">
                        {row.feature}
                      </td>
                      <td className="py-3.5 px-4">{row.starter}</td>
                      <td className="py-3.5 px-4 text-blue-100">{row.full}</td>
                      <td className="py-3.5 pl-4">{row.addons}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
