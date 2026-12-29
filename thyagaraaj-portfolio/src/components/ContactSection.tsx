"use client";

import { motion } from "framer-motion";
import {
  Calendar,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { BRAND } from "@/data/portfolio";

interface ContactSectionProps {
  onBookConsultation: () => void;
}

export default function ContactSection({
  onBookConsultation,
}: ContactSectionProps) {
  const contactCards = [
    {
      icon: Phone,
      label: "Phone / Call",
      value: BRAND.contact.phoneDisplay,
      href: BRAND.contact.phoneHref,
      action: "Call Now",
      external: false,
    },
    {
      icon: MessageCircle,
      label: "WhatsApp Chat",
      value: BRAND.contact.phoneDisplay,
      href: BRAND.contact.whatsappHref,
      action: "Chat on WhatsApp",
      external: true,
    },
    {
      icon: Mail,
      label: "Email",
      value: BRAND.contact.email,
      href: BRAND.contact.emailHref,
      action: "Send Email",
      external: false,
    },
    {
      icon: Github,
      label: "GitHub",
      value: "github.com/thyagaraaj-oss",
      href: BRAND.contact.github,
      action: "Open GitHub",
      external: true,
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "in/thyaga-raaj-458b89340",
      href: BRAND.contact.linkedin,
      action: "Connect on LinkedIn",
      external: true,
    },
  ];

  return (
    <section id="contact" className="relative z-10 py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="section-eyebrow">
              <Send className="h-3.5 w-3.5" />
              Direct Contact
            </span>
            <h2 className="section-title">
              Ready to Start Your{" "}
              <span className="text-gradient-blue">Next Project?</span>
            </h2>
            <p className="section-subtitle">
              Reach out directly via phone, WhatsApp, email, or LinkedIn — or
              book a project consultation to discuss scope and timelines.
            </p>
          </div>

          <button
            type="button"
            onClick={onBookConsultation}
            className="btn-accent shrink-0 px-7 py-3.5 text-sm sm:text-base"
          >
            <Calendar className="h-4 w-4" />
            Book a Consultation
          </button>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {contactCards.map(({ icon: Icon, label, value, href, action, external }, idx) => (
            <motion.a
              key={label}
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="glass-card-hover group flex flex-col justify-between rounded-3xl p-5"
            >
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#2563EB]/20 text-cyan-300 transition-colors group-hover:bg-[#2563EB]/35 group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </div>
                <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-[#7A94B5]">
                  {label}
                </p>
                <p className="mt-1 break-all text-sm font-semibold text-white">
                  {value}
                </p>
              </div>
              <span className="mt-4 text-xs font-semibold text-cyan-300 group-hover:text-cyan-200">
                {action} →
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
