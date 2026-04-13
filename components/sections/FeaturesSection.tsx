"use client";

import { motion } from "framer-motion";
import { ClipboardList, Sparkles, BookOpen, Star } from "lucide-react";
import { features } from "@/data/content";

const iconMap = {
  ClipboardList,
  Sparkles,
  BookOpen,
  Star,
} as const;

export default function FeaturesSection() {
  return (
    <section id="features" className="relative py-20 md:py-32 overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-300/50 to-transparent" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 md:mb-20"
        >
          <span className="text-sm font-medium text-amber-600 uppercase tracking-widest">
            Features
          </span>
          <h2 className="mt-3 font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-brown-800 tracking-tight">
            이런 걸 할 수 있어요
          </h2>
          <p className="mt-4 text-brown-400 text-lg max-w-xl mx-auto">
            당신만을 위한 맥주 큐레이션 경험
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {features.map((feature, i) => {
            const Icon = iconMap[feature.icon];
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <div className="group relative h-full p-8 rounded-2xl bg-white/70 backdrop-blur-sm border border-amber-200/40 hover:border-amber-300/60 hover:shadow-xl hover:shadow-amber-500/5 transition-all duration-300 hover:-translate-y-1">
                  {/* Icon */}
                  <div className="mb-5 inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br from-amber-100 to-amber-200/60 text-amber-600 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="h-7 w-7" />
                  </div>

                  <h3 className="font-heading text-xl font-bold text-brown-800 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-brown-400 text-sm leading-relaxed">
                    {feature.description}
                  </p>

                  {/* Decorative corner */}
                  <div className="absolute top-0 right-0 w-20 h-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute top-3 right-3 w-8 h-8 border-t-2 border-r-2 border-amber-300/40 rounded-tr-xl" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
