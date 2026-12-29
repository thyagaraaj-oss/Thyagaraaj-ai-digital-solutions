import { Github, Linkedin, Mail, MessageCircle, Phone, Sparkles } from "lucide-react";
import { BRAND, NAV_LINKS } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-blue-400/15 bg-[#050E1B]/90">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a href="#home" className="inline-flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#2563EB] to-[#06B6D4] shadow-glow-sm">
                <Sparkles className="h-5 w-5 text-white" />
              </span>
              <div>
                <p className="font-display text-base font-bold text-white">
                  {BRAND.fullBrand}
                </p>
                <p className="text-xs text-cyan-300">{BRAND.shortRole}</p>
              </div>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#A9BCD4]">
              {BRAND.tagline}
            </p>
            <p className="mt-3 text-xs text-[#7A94B5]">
              Remote freelance engineering services delivered worldwide from
              Chennai, India.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-[#A9BCD4]">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-cyan-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Connect
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#A9BCD4]">
              <li>
                <a
                  href={BRAND.contact.emailHref}
                  className="inline-flex items-center gap-2 hover:text-cyan-300"
                >
                  <Mail className="h-4 w-4 text-cyan-400" />
                  {BRAND.contact.email}
                </a>
              </li>
              <li>
                <a
                  href={BRAND.contact.phoneHref}
                  className="inline-flex items-center gap-2 hover:text-cyan-300"
                >
                  <Phone className="h-4 w-4 text-cyan-400" />
                  {BRAND.contact.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={BRAND.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-cyan-300"
                >
                  <MessageCircle className="h-4 w-4 text-cyan-400" />
                  WhatsApp Direct
                </a>
              </li>
            </ul>
            <div className="mt-5 flex gap-2.5">
              <a
                href={BRAND.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-blue-400/25 bg-[#10233D] text-[#A9BCD4] transition-colors hover:border-cyan-400 hover:text-white"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={BRAND.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-blue-400/25 bg-[#10233D] text-[#A9BCD4] transition-colors hover:border-cyan-400 hover:text-white"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-blue-400/15 pt-6 text-xs text-[#7A94B5]">
          <p className="leading-relaxed">
            Pricing notice: Displayed starting prices are indicative only. Final
            quotations and 50% / 30% / 20% payment milestones are confirmed
            through mutual agreement before development begins.
          </p>
          <p className="mt-2">
            © {new Date().getFullYear()} {BRAND.fullBrand}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
