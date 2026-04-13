"use client";

import { motion } from "framer-motion";
import { FileQuestion, Cpu, GlassWater } from "lucide-react";
import { steps } from "@/data/content";

const stepIcons = [FileQuestion, Cpu, GlassWater];

export default function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="relative py-20 md:py-32 bg-gradient-to-b from-cream-dark/50 to-cream overflow-hidden"
    >
      {/* Decorative */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-300/50 to-transparent" />
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-[5%] w-64 h-64 rounded-full bg-amber-400/5 blur-3xl" />
        <div className="absolute bottom-0 right-[10%] w-80 h-80 rounded-full bg-amber-300/5 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 md:mb-20"
        >
          <span className="text-sm font-medium text-amber-600 uppercase tracking-widest">
            How It Works
          </span>
          <h2 className="mt-3 font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-brown-800 tracking-tight">
            이용 방법
          </h2>
          <p className="mt-4 text-brown-400 text-lg max-w-xl mx-auto">
            세 단계면 충분해요
          </p>
        </motion.div>

        {/* Desktop: horizontal timeline */}
        <div className="hidden md:block">
          <div className="relative">
            {/* Connection line */}
            <div className="absolute top-16 left-[16%] right-[16%] h-[2px] bg-gradient-to-r from-amber-300 via-amber-400 to-amber-300" />

            <div className="grid grid-cols-3 gap-8">
              {steps.map((step, i) => {
                const Icon = stepIcons[i];
                return (
                  <motion.div
                    key={step.number}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.5, delay: i * 0.15 }}
                    className="flex flex-col items-center text-center"
                  >
                    {/* Number badge + icon */}
                    <div className="relative mb-8">
                      <div className="w-32 h-32 rounded-full bg-white border-2 border-amber-200 flex items-center justify-center shadow-lg shadow-amber-500/10">
                        <Icon className="h-12 w-12 text-amber-500" />
                      </div>
                      <div className="absolute -top-2 -right-2 w-10 h-10 rounded-full bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center text-white font-bold text-sm shadow-md">
                        {step.number}
                      </div>
                    </div>

                    <h3 className="font-heading text-2xl font-bold text-brown-800 mb-2">
                      {step.title}
                    </h3>
                    <p className="text-brown-400 text-base">
                      {step.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Mobile: vertical steps */}
        <div className="md:hidden space-y-8">
          {steps.map((step, i) => {
            const Icon = stepIcons[i];
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex items-start gap-5"
              >
                <div className="relative flex-shrink-0">
                  <div className="w-16 h-16 rounded-full bg-white border-2 border-amber-200 flex items-center justify-center shadow-md">
                    <Icon className="h-7 w-7 text-amber-500" />
                  </div>
                  <div className="absolute -top-1 -right-1 w-7 h-7 rounded-full bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center text-white font-bold text-xs">
                    {step.number}
                  </div>
                  {i < steps.length - 1 && (
                    <div className="absolute top-full left-1/2 -translate-x-1/2 w-[2px] h-8 bg-gradient-to-b from-amber-300 to-transparent" />
                  )}
                </div>
                <div className="pt-2">
                  <h3 className="font-heading text-xl font-bold text-brown-800 mb-1">
                    {step.title}
                  </h3>
                  <p className="text-brown-400 text-sm">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
