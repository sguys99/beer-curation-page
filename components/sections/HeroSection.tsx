"use client";

import { motion } from "framer-motion";
import { ChevronDown, Beer, GlassWater } from "lucide-react";
import { siteConfig } from "@/data/content";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden grain-overlay">
      {/* Decorative background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-[10%] w-72 h-72 rounded-full bg-amber-400/10 blur-3xl" />
        <div className="absolute bottom-20 right-[10%] w-96 h-96 rounded-full bg-amber-500/8 blur-3xl" />
        <div className="absolute top-1/3 right-[20%] w-48 h-48 rounded-full bg-amber-200/15 blur-2xl" />
      </div>

      {/* Floating beer icons */}
      <motion.div
        className="absolute top-32 left-[15%] text-amber-400/20"
        animate={{ y: [0, -12, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        <Beer className="h-16 w-16 md:h-24 md:w-24" />
      </motion.div>
      <motion.div
        className="absolute bottom-32 right-[12%] text-amber-500/15"
        animate={{ y: [0, 10, 0], rotate: [0, -8, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      >
        <GlassWater className="h-14 w-14 md:h-20 md:w-20" />
      </motion.div>
      <motion.div
        className="absolute top-[60%] left-[8%] text-amber-300/10"
        animate={{ y: [0, -8, 0], rotate: [0, 10, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      >
        <Beer className="h-12 w-12 md:h-16 md:w-16" />
      </motion.div>

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center pt-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="inline-block mb-6 px-4 py-1.5 rounded-full bg-amber-100 text-amber-700 text-sm font-medium border border-amber-200">
            Coming Soon
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
          className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-brown-800 leading-[1.1] tracking-tight"
        >
          Beer
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-amber-700">
            Curation
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          className="mt-8 text-lg sm:text-xl md:text-2xl text-brown-600 max-w-2xl mx-auto leading-relaxed font-light"
        >
          {siteConfig.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#features"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-white font-medium shadow-lg shadow-amber-500/25 hover:shadow-amber-500/40 hover:scale-[1.02] transition-all"
          >
            자세히 보기
          </a>
          <a
            href="#cta"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl border-2 border-amber-300 text-amber-700 font-medium hover:bg-amber-50 transition-all"
          >
            사전 등록하기
          </a>
        </motion.div>

        {/* Main illustration area */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
          className="mt-16 relative"
        >
          <div className="mx-auto max-w-lg aspect-[4/3] rounded-3xl bg-gradient-to-br from-amber-100/60 to-amber-50/40 border border-amber-200/50 backdrop-blur-sm flex items-center justify-center overflow-hidden">
            {/* Beer illustration composition */}
            <div className="relative flex items-end gap-3 sm:gap-5">
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0 }}
                className="flex flex-col items-center"
              >
                <div className="w-10 sm:w-14 h-20 sm:h-28 rounded-t-lg bg-gradient-to-b from-amber-300 to-amber-500 relative overflow-hidden">
                  <div className="absolute top-0 inset-x-0 h-4 sm:h-6 bg-white/30 rounded-t-lg" />
                </div>
                <div className="w-8 sm:w-11 h-2 bg-amber-600 rounded-b-sm" />
              </motion.div>
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
                className="flex flex-col items-center"
              >
                <div className="w-12 sm:w-16 h-24 sm:h-32 rounded-t-xl bg-gradient-to-b from-yellow-300 to-amber-400 relative overflow-hidden">
                  <div className="absolute top-0 inset-x-0 h-5 sm:h-8 bg-white/40 rounded-t-xl" />
                </div>
                <div className="w-10 sm:w-13 h-2 bg-amber-500 rounded-b-sm" />
              </motion.div>
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
                className="flex flex-col items-center"
              >
                <div className="w-11 sm:w-14 h-26 sm:h-36 rounded-t-2xl bg-gradient-to-b from-amber-800 to-brown-800 relative overflow-hidden">
                  <div className="absolute top-0 inset-x-0 h-4 sm:h-6 bg-amber-200/30 rounded-t-2xl" />
                </div>
                <div className="w-9 sm:w-12 h-2 bg-brown-800 rounded-b-sm" />
              </motion.div>
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.9 }}
                className="flex flex-col items-center"
              >
                <div className="w-10 sm:w-14 h-22 sm:h-30 rounded-t-lg bg-gradient-to-b from-orange-300 to-orange-500 relative overflow-hidden">
                  <div className="absolute top-0 inset-x-0 h-5 sm:h-7 bg-white/30 rounded-t-lg" />
                </div>
                <div className="w-8 sm:w-11 h-2 bg-orange-600 rounded-b-sm" />
              </motion.div>
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
                className="flex flex-col items-center"
              >
                <div className="w-9 sm:w-12 h-20 sm:h-28 rounded-t-lg bg-gradient-to-b from-yellow-200 to-yellow-400 relative overflow-hidden">
                  <div className="absolute top-0 inset-x-0 h-4 sm:h-6 bg-white/40 rounded-t-lg" />
                </div>
                <div className="w-7 sm:w-10 h-2 bg-yellow-500 rounded-b-sm" />
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#features"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-amber-500/60 hover:text-amber-500 transition-colors"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <ChevronDown className="h-8 w-8" />
      </motion.a>
    </section>
  );
}
