"use client";

import { motion } from "framer-motion";
import {
  Download,
  Github,
  GraduationCap,
  Linkedin,
  MapPin,
  Sparkles,
  UserCheck,
} from "lucide-react";
import { BRAND } from "@/data/portfolio";

const HIGHLIGHTS = [
  "Full-stack web development with Next.js, React, TypeScript & FastAPI",
  "AI assistants, RAG pipelines, and LangGraph multi-agent workflows",
  "Practical AWS cloud deployment (S3, RDS, Lambda, CloudWatch)",
  "CRM automation, API protection, RBAC security & Power BI analytics",
];

export default function AboutSection() {
  const handleDownloadResume = () => {
    const resumeText = [
      "THYAGARAAJ D.S.",
      "AI Engineer & Full-Stack Developer",
      "Brand: Thyagaraaj | AI & Digital Solutions",
      `Email: ${BRAND.contact.email}`,
      `Phone / WhatsApp: ${BRAND.contact.phoneDisplay}`,
      `GitHub: ${BRAND.contact.github}`,
      `LinkedIn: ${BRAND.contact.linkedin}`,
      "",
      "EDUCATION",
      BRAND.education,
      "",
      "SUMMARY",
      BRAND.about,
      "",
      "CORE CAPABILITIES",
      "- Frontend: Next.js, React, TypeScript, Tailwind CSS, Framer Motion",
      "- Backend: Python, FastAPI, PostgreSQL, REST APIs",
      "- AI & Agents: OpenAI API, Gemini API, LangChain, LangGraph, RAG, Multi-Agent Architecture",
      "- Cloud: AWS S3, AWS RDS, AWS Lambda, CloudWatch, Vercel",
      "- CRM & Automation: CRM API Integrations, Lead Management, Automated Follow-Ups",
      "- Security: Authentication, Authorization, RBAC, API Protection",
      "- Analytics: Python, Pandas, SQL, Power BI, Automated Reporting",
      "",
      "SELECTED PORTFOLIO PROJECTS (Prototypes & Concept Architectures)",
      "- Healthcare AI Multi-Agent Platform",
      "- AI Customer Support Assistant",
      "- Banking Fraud Detection",
      "- AI Diet & Nutrition Assistant",
      "- Hybrid Deep Learning Healthcare Monitoring",
      "- Business CRM Automation Platform",
    ].join("\n");

    const blob = new Blob([resumeText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Thyagaraaj-DS-Resume.txt";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <section id="about" className="relative z-10 py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="glass-card grid gap-8 rounded-3xl p-6 sm:p-10 lg:grid-cols-12 lg:items-center"
        >
          <div className="flex flex-col items-start rounded-3xl border border-blue-400/20 bg-[#071426]/75 p-6 lg:col-span-4">
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-[#2563EB] to-[#06B6D4] font-display text-2xl font-bold text-white shadow-glow-md">
              TD
            </div>
            <h3 className="mt-5 font-display text-2xl font-bold text-white">
              {BRAND.owner}
            </h3>
            <p className="mt-1 text-sm font-medium text-cyan-300">
              {BRAND.shortRole}
            </p>

            <div className="mt-5 space-y-3 text-xs text-[#A9BCD4]">
              <div className="flex items-start gap-2.5">
                <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                <span>{BRAND.education}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                <span>Chennai, India • Available remotely worldwide</span>
              </div>
            </div>

            <div className="mt-6 flex w-full flex-col gap-2.5">
              <button
                type="button"
                onClick={handleDownloadResume}
                className="btn-primary w-full"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </button>
              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={BRAND.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary px-3 py-2.5 text-xs"
                >
                  <Github className="h-3.5 w-3.5" />
                  GitHub
                </a>
                <a
                  href={BRAND.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary px-3 py-2.5 text-xs"
                >
                  <Linkedin className="h-3.5 w-3.5" />
                  LinkedIn
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <span className="section-eyebrow">
              <UserCheck className="h-3.5 w-3.5" />
              About Me
            </span>
            <h2 className="section-title">
              Engineering Practical{" "}
              <span className="text-gradient-blue">AI &amp; Web Solutions</span>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#A9BCD4] sm:text-lg">
              {BRAND.about}
            </p>

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {HIGHLIGHTS.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3 rounded-2xl border border-blue-400/15 bg-[#071426]/65 p-4 text-sm text-blue-100"
                >
                  <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
