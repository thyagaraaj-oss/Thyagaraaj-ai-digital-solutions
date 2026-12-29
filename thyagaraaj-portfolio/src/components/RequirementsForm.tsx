"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  CheckCircle2,
  FileUp,
  Loader2,
  MessageSquareText,
  Send,
  X,
} from "lucide-react";
import { BRAND, COUNTRIES } from "@/data/portfolio";

const SERVICE_OPTIONS = [
  "Starter Business Website",
  "Full Website Development",
  "AI Agents + Cloud + CRM",
  "Cybersecurity",
  "Data Analytics",
  "Complete Digital Solution (Full Website + AI + Security + Analytics)",
  "Custom Package / Multiple Services",
  "Book a Consultation",
];

const BUDGET_OPTIONS = [
  "Not sure yet — request custom quotation",
  "Under $1,000 USD",
  "$1,000 – $2,000 USD",
  "$2,000 – $3,500 USD",
  "$3,500 – $5,500 USD",
  "$5,500+ USD",
];

const TIMELINE_OPTIONS = [
  "Flexible / Discuss timeline",
  "Urgent (2 – 3 weeks)",
  "Standard (4 – 6 weeks)",
  "Comprehensive (6 – 10 weeks)",
  "Long-term (3+ months)",
];

const CONTACT_METHODS = ["Email", "WhatsApp", "Phone Call", "Video Consultation"];

interface RequirementsFormProps {
  prefilledService?: string;
  prefilledBudget?: string;
  prefillVersion?: number;
}

export default function RequirementsForm({
  prefilledService,
  prefilledBudget,
  prefillVersion,
}: RequirementsFormProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [fullName, setFullName] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("United States");
  const [businessWebsite, setBusinessWebsite] = useState("");
  const [requiredService, setRequiredService] = useState(SERVICE_OPTIONS[1]);
  const [budgetUsd, setBudgetUsd] = useState(BUDGET_OPTIONS[0]);
  const [deliveryTimeline, setDeliveryTimeline] = useState(TIMELINE_OPTIONS[0]);
  const [preferredContactMethod, setPreferredContactMethod] = useState("Email");
  const [projectRequirements, setProjectRequirements] = useState("");
  const [consent, setConsent] = useState(false);
  const [attachment, setAttachment] = useState<File | null>(null);

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successInfo, setSuccessInfo] = useState<{
    referenceId: string;
    message: string;
  } | null>(null);

  useEffect(() => {
    if (prefilledService) {
      if (SERVICE_OPTIONS.includes(prefilledService)) {
        setRequiredService(prefilledService);
      } else {
        setRequiredService("Custom Package / Multiple Services");
        setProjectRequirements((prev) =>
          prev.trim()
            ? prev
            : `Interested in: ${prefilledService}\n${
                prefilledBudget ? `Estimated budget reference: ${prefilledBudget}\n\n` : "\n"
              }`
        );
      }
    }
    if (prefilledBudget) {
      setBudgetUsd((prev) => {
        if (BUDGET_OPTIONS.includes(prefilledBudget)) return prefilledBudget;
        return prev;
      });
    }
  }, [prefilledService, prefilledBudget, prefillVersion]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    if (!file) {
      setAttachment(null);
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setErrorMessage("Attachment must be 5 MB or smaller.");
      e.target.value = "";
      return;
    }
    setErrorMessage(null);
    setAttachment(file);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage(null);
    setSuccessInfo(null);

    if (!fullName.trim() || !businessName.trim() || !email.trim() || !phone.trim()) {
      setErrorMessage("Please complete all required customer information fields.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }
    if (projectRequirements.trim().length < 20) {
      setErrorMessage(
        "Please describe your project requirements in a bit more detail (at least 20 characters)."
      );
      return;
    }
    if (!consent) {
      setErrorMessage(
        "Please check the consent box so we can contact you about your enquiry."
      );
      return;
    }

    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append("fullName", fullName.trim());
      formData.append("businessName", businessName.trim());
      formData.append("email", email.trim());
      formData.append("phone", phone.trim());
      formData.append("country", country);
      formData.append("businessWebsite", businessWebsite.trim());
      formData.append("requiredService", requiredService);
      formData.append("budgetUsd", budgetUsd);
      formData.append("deliveryTimeline", deliveryTimeline);
      formData.append("preferredContactMethod", preferredContactMethod);
      formData.append("projectRequirements", projectRequirements.trim());
      formData.append("consent", String(consent));
      if (attachment) {
        formData.append("attachment", attachment);
      }

      const res = await fetch("/api/enquiries", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) {
        setErrorMessage(
          data?.error ||
            "Submission failed. Please try again or email thyagaraaj124@gmail.com directly."
        );
        return;
      }

      setSuccessInfo({
        referenceId: data.referenceId || "SUBMITTED",
        message:
          data.message ||
          "Thank you! Your project requirements have been received successfully.",
      });

      setFullName("");
      setBusinessName("");
      setEmail("");
      setPhone("");
      setBusinessWebsite("");
      setProjectRequirements("");
      setConsent(false);
      setAttachment(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
    } catch {
      setErrorMessage(
        "Network error while sending your enquiry. Please check your connection or email thyagaraaj124@gmail.com directly."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="requirements" className="relative z-10 py-20 lg:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="section-eyebrow">
            <MessageSquareText className="h-3.5 w-3.5" />
            Global Customer Enquiry
          </span>
          <h2 className="section-title">
            Tell Us What Your{" "}
            <span className="text-gradient-blue">Business Needs</span>
          </h2>
          <p className="section-subtitle mx-auto">
            Share your complete project requirements in one place. Every enquiry
            is reviewed personally and receives a customized quotation.
          </p>
        </div>

        <motion.form
          onSubmit={handleSubmit}
          noValidate
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5 }}
          className="glass-card mt-10 rounded-3xl p-6 sm:p-9"
        >
          <div>
            <h3 className="font-display text-lg font-bold text-white">
              Customer Information
            </h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="fullName" className="mb-1.5 block text-xs font-medium text-[#A9BCD4]">
                  Full Name <span className="text-cyan-400">*</span>
                </label>
                <input
                  id="fullName"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Your full name"
                  className="input-field"
                />
              </div>

              <div>
                <label htmlFor="businessName" className="mb-1.5 block text-xs font-medium text-[#A9BCD4]">
                  Business Name <span className="text-cyan-400">*</span>
                </label>
                <input
                  id="businessName"
                  type="text"
                  required
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder="Company or brand name"
                  className="input-field"
                />
              </div>

              <div>
                <label htmlFor="email" className="mb-1.5 block text-xs font-medium text-[#A9BCD4]">
                  Email Address <span className="text-cyan-400">*</span>
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="input-field"
                />
              </div>

              <div>
                <label htmlFor="phone" className="mb-1.5 block text-xs font-medium text-[#A9BCD4]">
                  Phone / WhatsApp Number <span className="text-cyan-400">*</span>
                </label>
                <input
                  id="phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+1 / +44 / +91 ..."
                  className="input-field"
                />
              </div>

              <div>
                <label htmlFor="country" className="mb-1.5 block text-xs font-medium text-[#A9BCD4]">
                  Country <span className="text-cyan-400">*</span>
                </label>
                <select
                  id="country"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="input-field"
                >
                  {COUNTRIES.map((c) => (
                    <option key={c} value={c} className="bg-[#071426] text-white">
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="businessWebsite" className="mb-1.5 block text-xs font-medium text-[#A9BCD4]">
                  Business Website <span className="text-[#7A94B5]">(optional)</span>
                </label>
                <input
                  id="businessWebsite"
                  type="url"
                  value={businessWebsite}
                  onChange={(e) => setBusinessWebsite(e.target.value)}
                  placeholder="https://yourbusiness.com"
                  className="input-field"
                />
              </div>
            </div>
          </div>

          <div className="mt-8 border-t border-blue-400/15 pt-7">
            <h3 className="font-display text-lg font-bold text-white">
              Project Information
            </h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="requiredService" className="mb-1.5 block text-xs font-medium text-[#A9BCD4]">
                  Select Required Service <span className="text-cyan-400">*</span>
                </label>
                <select
                  id="requiredService"
                  value={requiredService}
                  onChange={(e) => setRequiredService(e.target.value)}
                  className="input-field"
                >
                  {SERVICE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt} className="bg-[#071426] text-white">
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="budgetUsd" className="mb-1.5 block text-xs font-medium text-[#A9BCD4]">
                  Project Budget (USD) <span className="text-cyan-400">*</span>
                </label>
                <select
                  id="budgetUsd"
                  value={budgetUsd}
                  onChange={(e) => setBudgetUsd(e.target.value)}
                  className="input-field"
                >
                  {BUDGET_OPTIONS.map((opt) => (
                    <option key={opt} value={opt} className="bg-[#071426] text-white">
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="deliveryTimeline" className="mb-1.5 block text-xs font-medium text-[#A9BCD4]">
                  Expected Delivery Timeline <span className="text-cyan-400">*</span>
                </label>
                <select
                  id="deliveryTimeline"
                  value={deliveryTimeline}
                  onChange={(e) => setDeliveryTimeline(e.target.value)}
                  className="input-field"
                >
                  {TIMELINE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt} className="bg-[#071426] text-white">
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="preferredContactMethod" className="mb-1.5 block text-xs font-medium text-[#A9BCD4]">
                  Preferred Contact Method <span className="text-cyan-400">*</span>
                </label>
                <select
                  id="preferredContactMethod"
                  value={preferredContactMethod}
                  onChange={(e) => setPreferredContactMethod(e.target.value)}
                  className="input-field"
                >
                  {CONTACT_METHODS.map((opt) => (
                    <option key={opt} value={opt} className="bg-[#071426] text-white">
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="mt-8 border-t border-blue-400/15 pt-7">
            <label
              htmlFor="projectRequirements"
              className="mb-2 block font-display text-lg font-bold text-white"
            >
              Describe Your Project Requirements{" "}
              <span className="text-cyan-400">*</span>
            </label>
            <textarea
              id="projectRequirements"
              rows={8}
              required
              value={projectRequirements}
              onChange={(e) => setProjectRequirements(e.target.value)}
              placeholder="Tell us about your business, what you want to build, required features, AI automation needs, website pages, cloud requirements, CRM integrations, security requirements, analytics requirements, and any other expectations. Explain everything in your own words."
              className="input-field min-h-[210px] resize-y leading-relaxed"
            />
          </div>

          <div className="mt-5">
            <label className="mb-1.5 block text-xs font-medium text-[#A9BCD4]">
              Attach Reference Documents or Images{" "}
              <span className="text-[#7A94B5]">(optional • PDF, PNG, JPG, WEBP, TXT, DOCX • max 5 MB)</span>
            </label>
            <div className="flex flex-wrap items-center gap-3">
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-blue-400/25 bg-[#071426]/80 px-4 py-2.5 text-xs font-semibold text-cyan-200 transition-colors hover:border-cyan-400/60 hover:bg-[#10233D]">
                <FileUp className="h-4 w-4" />
                Choose File
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.png,.jpg,.jpeg,.webp,.txt,.docx"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>

              {attachment && (
                <span className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/30 bg-cyan-500/10 px-3 py-1.5 text-xs text-cyan-100">
                  {attachment.name} ({Math.max(1, Math.round(attachment.size / 1024))} KB)
                  <button
                    type="button"
                    aria-label="Remove attachment"
                    onClick={() => {
                      setAttachment(null);
                      if (fileInputRef.current) fileInputRef.current.value = "";
                    }}
                    className="text-cyan-300 hover:text-white"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </span>
              )}
            </div>
          </div>

          <label className="mt-6 flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-[#A9BCD4]">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-blue-400/40 bg-[#071426] text-[#2563EB] focus:ring-cyan-400"
            />
            <span>
              I agree to be contacted by {BRAND.fullBrand} regarding my project
              enquiry. Enquiries are sent securely to{" "}
              <a href={BRAND.contact.emailHref} className="text-cyan-300 hover:underline">
                {BRAND.contact.email}
              </a>
              .
            </span>
          </label>

          {errorMessage && (
            <div
              role="alert"
              className="mt-5 flex items-start gap-3 rounded-2xl border border-rose-400/40 bg-rose-500/10 p-4 text-sm text-rose-100"
            >
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-300" />
              <div>
                <p className="font-semibold">Unable to submit enquiry</p>
                <p className="mt-1 text-xs leading-relaxed text-rose-100/90">
                  {errorMessage}
                </p>
              </div>
            </div>
          )}

          {successInfo && (
            <div
              role="status"
              className="mt-5 flex items-start gap-3 rounded-2xl border border-emerald-400/40 bg-emerald-500/10 p-4 text-sm text-emerald-100"
            >
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300" />
              <div>
                <p className="font-semibold">
                  Project Requirements Submitted ({successInfo.referenceId})
                </p>
                <p className="mt-1 text-xs leading-relaxed text-emerald-100/90">
                  {successInfo.message}
                </p>
              </div>
            </div>
          )}

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-[#7A94B5]">
              Final pricing &amp; milestones are confirmed mutually before any
              payment is requested.
            </p>
            <button
              type="submit"
              disabled={submitting}
              className="btn-primary min-w-[240px] px-7 py-3.5 text-sm sm:text-base"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Sending Requirements...
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  Submit Project Requirements
                </>
              )}
            </button>
          </div>
        </motion.form>
      </div>
    </section>
  );
}
