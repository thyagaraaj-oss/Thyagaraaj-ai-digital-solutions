"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Calculator, Check, Info, RefreshCw } from "lucide-react";
import { BRAND, SERVICES } from "@/data/portfolio";
import type { ServiceId } from "@/types";

interface PaymentCalculatorProps {
  onApplyEstimateToEnquiry: (serviceLabel: string, budgetLabel: string) => void;
}

const INR_RATE = Number(process.env.NEXT_PUBLIC_INR_EXCHANGE_RATE) || BRAND.indicativeInrRate;

export default function PaymentCalculator({
  onApplyEstimateToEnquiry,
}: PaymentCalculatorProps) {
  const [selectedIds, setSelectedIds] = useState<ServiceId[]>([
    "full-website",
    "ai-agents-cloud-crm",
    "cybersecurity",
    "data-analytics",
  ]);
  const [separateWebsiteProjects, setSeparateWebsiteProjects] = useState(false);
  const [customQuoteUsd, setCustomQuoteUsd] = useState<string>("");
  const [currency, setCurrency] = useState<"USD" | "INR">("USD");

  const toggleService = (id: ServiceId) => {
    setSelectedIds((prev) => {
      const exists = prev.includes(id);
      if (exists) {
        return prev.filter((item) => item !== id);
      }
      if (
        !separateWebsiteProjects &&
        (id === "starter-website" || id === "full-website")
      ) {
        const other =
          id === "starter-website" ? "full-website" : "starter-website";
        return [...prev.filter((item) => item !== other), id];
      }
      return [...prev, id];
    });
  };

  const handleSeparateToggle = (checked: boolean) => {
    setSeparateWebsiteProjects(checked);
    if (!checked) {
      setSelectedIds((prev) =>
        prev.includes("starter-website") && prev.includes("full-website")
          ? prev.filter((id) => id !== "starter-website")
          : prev
      );
    }
  };

  const selectedServices = useMemo(
    () => SERVICES.filter((s) => selectedIds.includes(s.id)),
    [selectedIds]
  );

  const parsedCustom = Number(customQuoteUsd);
  const usingCustomQuote =
    customQuoteUsd.trim() !== "" && Number.isFinite(parsedCustom) && parsedCustom > 0;

  const servicesTotalUsd = useMemo(
    () => selectedServices.reduce((sum, s) => sum + s.indicativeUsd, 0),
    [selectedServices]
  );

  const totalUsd = usingCustomQuote ? parsedCustom : servicesTotalUsd;
  const advanceUsd = Math.round(totalUsd * 0.5);
  const demoUsd = Math.round(totalUsd * 0.3);
  const finalUsd = Math.max(0, totalUsd - advanceUsd - demoUsd);

  const formatMoney = (amountUsd: number) => {
    if (currency === "INR") {
      return `₹${Math.round(amountUsd * INR_RATE).toLocaleString("en-IN")}`;
    }
    return `$${amountUsd.toLocaleString("en-US")}`;
  };

  const handleReset = () => {
    setCustomQuoteUsd("");
    setSeparateWebsiteProjects(false);
    setSelectedIds(["full-website"]);
  };

  const handleApply = () => {
    const label = usingCustomQuote
      ? "Custom Approved Quotation"
      : selectedServices.map((s) => s.shortTitle).join(" + ") ||
        "Custom Package / Multiple Services";
    const budgetText = usingCustomQuote
      ? `Custom Quotation (~$${totalUsd.toLocaleString()} USD)`
      : `Indicative Estimate: ~$${totalUsd.toLocaleString()} USD`;
    onApplyEstimateToEnquiry(label, budgetText);
  };

  return (
    <section id="calculator" className="relative z-10 py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="section-eyebrow">
              <Calculator className="h-3.5 w-3.5" />
              Interactive Payment Calculator
            </span>
            <h2 className="section-title">
              Estimate Your <span className="text-gradient-blue">50% / 30% / 20%</span>{" "}
              Milestones
            </h2>
            <p className="section-subtitle">
              Select services for an indicative starting estimate or enter a
              custom approved quotation amount to preview every milestone payment.
            </p>
          </div>

          <div className="inline-flex rounded-xl border border-blue-400/25 bg-[#10233D]/80 p-1">
            {(["USD", "INR"] as const).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setCurrency(code)}
                className={`rounded-lg px-4 py-2 text-xs font-semibold transition-all ${
                  currency === code
                    ? "bg-[#2563EB] text-white shadow-glow-sm"
                    : "text-[#A9BCD4] hover:text-white"
                }`}
              >
                {code === "USD" ? "USD ($)" : "INR (₹)"}
              </button>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="glass-card mt-10 grid gap-8 rounded-3xl p-6 sm:p-8 lg:grid-cols-12"
        >
          <div className="lg:col-span-7">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-bold text-white">
                1. Choose Indicative Services
              </h3>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-cyan-300 hover:text-cyan-200"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Reset
              </button>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {SERVICES.map((service) => {
                const isSelected = selectedIds.includes(service.id);
                return (
                  <button
                    key={service.id}
                    type="button"
                    disabled={usingCustomQuote}
                    onClick={() => toggleService(service.id)}
                    className={`flex flex-col rounded-2xl border p-4 text-left transition-all duration-200 ${
                      usingCustomQuote
                        ? "cursor-not-allowed opacity-45"
                        : isSelected
                          ? "border-cyan-400/70 bg-gradient-to-br from-[#2563EB]/25 to-[#06B6D4]/15 shadow-glow-sm"
                          : "border-blue-400/20 bg-[#071426]/65 hover:border-blue-400/45"
                    }`}
                  >
                    <div className="flex w-full items-center justify-between gap-2">
                      <span className="font-semibold text-white">
                        {service.shortTitle}
                      </span>
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                          isSelected
                            ? "border-cyan-400 bg-cyan-400 text-[#071426]"
                            : "border-blue-400/35 bg-transparent"
                        }`}
                      >
                        {isSelected && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                      </span>
                    </div>
                    <span className="mt-2 font-mono text-sm font-semibold text-cyan-300">
                      {service.pricingType === "starting"
                        ? `From ${formatMoney(service.indicativeUsd)}`
                        : `Est. ${formatMoney(service.indicativeUsd)} (Custom Quote)`}
                    </span>
                    {service.mutuallyExclusiveGroup === "website" && (
                      <span className="mt-1 text-[11px] text-[#7A94B5]">
                        Website option (mutually exclusive)
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <label className="mt-4 flex cursor-pointer items-center gap-2.5 text-xs text-[#A9BCD4]">
              <input
                type="checkbox"
                checked={separateWebsiteProjects}
                onChange={(e) => handleSeparateToggle(e.target.checked)}
                className="h-4 w-4 rounded border-blue-400/40 bg-[#071426] text-[#2563EB] focus:ring-cyan-400"
              />
              Include Starter Website and Full Website as two separate projects
            </label>

            <div className="mt-6 border-t border-blue-400/15 pt-5">
              <label
                htmlFor="custom-quote-input"
                className="block font-display text-sm font-semibold text-white"
              >
                Or Enter an Approved Custom Quotation (USD)
              </label>
              <p className="mt-1 text-xs text-[#7A94B5]">
                If you already received a customized quotation, enter it here to
                calculate exact milestone amounts.
              </p>
              <div className="mt-2.5 flex items-center gap-3">
                <input
                  id="custom-quote-input"
                  type="number"
                  min={0}
                  step={50}
                  value={customQuoteUsd}
                  onChange={(e) => setCustomQuoteUsd(e.target.value)}
                  placeholder="e.g. 4200"
                  className="input-field max-w-[220px] font-mono"
                />
                {usingCustomQuote && (
                  <button
                    type="button"
                    onClick={() => setCustomQuoteUsd("")}
                    className="text-xs font-medium text-cyan-300 hover:underline"
                  >
                    Clear custom amount
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-blue-400/20 bg-[#071426]/80 p-6 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-cyan-300">
                  {usingCustomQuote
                    ? "Custom Quotation Breakdown"
                    : "Indicative Estimate Breakdown"}
                </p>
                <span className="rounded-md bg-blue-500/20 px-2 py-0.5 font-mono text-[11px] font-semibold text-blue-200">
                  {currency}
                </span>
              </div>

              <div className="mt-4">
                <p className="text-xs text-[#7A94B5]">Estimated Total</p>
                <p className="mt-1 font-display text-4xl font-bold tracking-tight text-white">
                  {formatMoney(totalUsd)}{" "}
                  <span className="text-base font-medium text-[#A9BCD4]">
                    {currency}
                  </span>
                </p>
                {currency === "INR" && (
                  <p className="mt-1 text-[11px] text-[#7A94B5]">
                    Approximate conversion at ₹{INR_RATE} per USD. Actual bank &amp;
                    provider exchange rates apply.
                  </p>
                )}
              </div>

              <div className="mt-6 space-y-3">
                <div className="flex items-center justify-between rounded-xl border border-blue-400/15 bg-[#10233D]/70 px-4 py-3">
                  <div>
                    <p className="text-sm font-semibold text-white">
                      Advance Payment (50%)
                    </p>
                    <p className="text-[11px] text-[#A9BCD4]">
                      Before development starts
                    </p>
                  </div>
                  <span className="font-mono text-lg font-bold text-cyan-300">
                    {formatMoney(advanceUsd)}
                  </span>
                </div>

                <div className="flex items-center justify-between rounded-xl border border-blue-400/15 bg-[#10233D]/70 px-4 py-3">
                  <div>
                    <p className="text-sm font-semibold text-white">
                      Demo Approval (30%)
                    </p>
                    <p className="text-[11px] text-[#A9BCD4]">
                      After working demo review
                    </p>
                  </div>
                  <span className="font-mono text-lg font-bold text-blue-200">
                    {formatMoney(demoUsd)}
                  </span>
                </div>

                <div className="flex items-center justify-between rounded-xl border border-blue-400/15 bg-[#10233D]/70 px-4 py-3">
                  <div>
                    <p className="text-sm font-semibold text-white">
                      Final Delivery (20%)
                    </p>
                    <p className="text-[11px] text-[#A9BCD4]">
                      Before production handover
                    </p>
                  </div>
                  <span className="font-mono text-lg font-bold text-white">
                    {formatMoney(finalUsd)}
                  </span>
                </div>
              </div>

              <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-[#7A94B5]">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-400" />
                Estimates are for planning only. No payment is collected until
                final scope and customized quotation are mutually approved.
              </p>
            </div>

            <button
              type="button"
              onClick={handleApply}
              className="btn-accent mt-6 w-full"
            >
              Use This Estimate in Enquiry Form
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
