"use client";

import { motion } from "framer-motion";
import { Cpu } from "lucide-react";
import { TECH_STACK } from "@/data/portfolio";

export default function TechStackSection() {
  return (
    <section id="tech-stack" className="relative z-10 py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="section-eyebrow">
            <Cpu className="h-3.5 w-3.5" />
            Technology Stack
          </span>
          <h2 className="section-title">
            Right-Sized Engineering{" "}
            <span className="text-gradient-blue">Without Unnecessary Bloat</span>
          </h2>
          <p className="section-subtitle">
            I select tools based on your actual business requirements, budget,
            and growth stage — never adding unnecessary cloud infrastructure.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {TECH_STACK.map((group, idx) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.04 }}
              className="glass-card-hover rounded-3xl p-6"
            >
              <h3 className="font-display text-lg font-bold text-white">
                {group.title}
              </h3>
              <p className="mt-1 text-xs text-[#7A94B5]">{group.subtitle}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-blue-400/20 bg-[#071426]/80 px-2.5 py-1 text-xs font-medium text-blue-100"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
