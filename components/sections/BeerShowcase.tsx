"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { beerStyles } from "@/data/content";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function BeerShowcase() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const amount = 300;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -amount : amount,
      behavior: "smooth",
    });
  };

  return (
    <section id="showcase" className="relative py-20 md:py-32 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-300/50 to-transparent" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <span className="text-sm font-medium text-amber-600 uppercase tracking-widest">
            Beer Styles
          </span>
          <h2 className="mt-3 font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-brown-800 tracking-tight">
            다양한 맥주의 세계
          </h2>
          <p className="mt-4 text-brown-400 text-lg max-w-xl mx-auto">
            당신이 사랑할 맥주 스타일을 만나보세요
          </p>
        </motion.div>

        {/* Carousel controls */}
        <div className="flex items-center justify-end gap-2 mb-6">
          <button
            onClick={() => scroll("left")}
            className="p-2 rounded-full border border-amber-200 text-amber-600 hover:bg-amber-50 transition-colors"
            aria-label="이전"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={() => scroll("right")}
            className="p-2 rounded-full border border-amber-200 text-amber-600 hover:bg-amber-50 transition-colors"
            aria-label="다음"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Carousel */}
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {beerStyles.map((beer, i) => (
            <motion.div
              key={beer.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="flex-shrink-0 snap-center w-[260px] sm:w-[280px]"
            >
              <div
                className="group relative h-full rounded-2xl border border-amber-200/40 overflow-hidden hover:shadow-xl hover:shadow-amber-500/10 transition-all duration-300 hover:-translate-y-1"
                style={{ backgroundColor: beer.bgColor }}
              >
                {/* Beer glass illustration */}
                <div className="relative h-48 flex items-center justify-center overflow-hidden">
                  <div className="absolute inset-0 opacity-10">
                    <div
                      className="absolute inset-0"
                      style={{
                        background: `radial-gradient(circle at 50% 80%, ${beer.color}40, transparent 70%)`,
                      }}
                    />
                  </div>
                  <motion.div
                    className="relative"
                    whileHover={{ scale: 1.05, rotate: 2 }}
                    transition={{ duration: 0.3 }}
                  >
                    {/* Stylized beer glass */}
                    <div className="flex flex-col items-center">
                      <div
                        className="w-16 h-24 rounded-t-xl relative overflow-hidden"
                        style={{
                          background: `linear-gradient(to bottom, ${beer.color}90, ${beer.color})`,
                        }}
                      >
                        <div className="absolute top-0 inset-x-0 h-6 bg-white/30 rounded-t-xl" />
                        {/* Bubbles */}
                        <div className="absolute bottom-3 left-3 w-2 h-2 rounded-full bg-white/20" />
                        <div className="absolute bottom-6 right-4 w-1.5 h-1.5 rounded-full bg-white/15" />
                        <div className="absolute bottom-4 left-6 w-1 h-1 rounded-full bg-white/20" />
                      </div>
                      <div
                        className="w-14 h-1.5 rounded-b-sm"
                        style={{ backgroundColor: beer.color }}
                      />
                    </div>
                  </motion.div>
                </div>

                {/* Text */}
                <div className="p-6 pt-2">
                  <h3
                    className="font-heading text-2xl font-bold mb-2"
                    style={{ color: beer.color }}
                  >
                    {beer.name}
                  </h3>
                  <p className="text-brown-600 text-sm leading-relaxed">
                    {beer.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
