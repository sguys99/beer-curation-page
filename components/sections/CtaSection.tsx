"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Check, Beer } from "lucide-react";

export default function CtaSection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("올바른 이메일 주소를 입력해주세요");
      return;
    }

    setSubmitted(true);
  };

  return (
    <section
      id="cta"
      className="relative py-20 md:py-32 overflow-hidden"
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-300/50 to-transparent" />

      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-amber-50 via-cream to-amber-100/50" />
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-[20%] w-64 h-64 rounded-full bg-amber-400/8 blur-3xl" />
        <div className="absolute bottom-1/4 right-[15%] w-80 h-80 rounded-full bg-amber-300/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-3xl px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <Beer className="mx-auto h-12 w-12 text-amber-500 mb-6" />
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-brown-800 tracking-tight">
            곧 찾아올 맥주 큐레이션 서비스
          </h2>
          <p className="mt-4 text-brown-400 text-lg max-w-lg mx-auto">
            먼저 만나보세요. 정식 출시 시 가장 먼저 알려드릴게요.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-10"
        >
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center gap-4"
              >
                <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
                  <Check className="h-8 w-8 text-green-600" />
                </div>
                <p className="text-lg font-medium text-brown-800">
                  등록이 완료되었어요!
                </p>
                <p className="text-brown-400">
                  정식 출시 시 가장 먼저 알려드릴게요.
                </p>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={handleSubmit}
                className="flex flex-col sm:flex-row items-stretch gap-3 max-w-lg mx-auto"
              >
                <div className="flex-1 relative">
                  <input
                    type="email"
                    placeholder="이메일 주소를 입력하세요"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setError("");
                    }}
                    className="w-full h-12 px-5 rounded-xl bg-white border-2 border-amber-200 text-brown-800 placeholder:text-brown-400/50 focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 transition-all"
                  />
                  {error && (
                    <motion.p
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="absolute -bottom-6 left-1 text-sm text-red-500"
                    >
                      {error}
                    </motion.p>
                  )}
                </div>
                <button
                  type="submit"
                  className="h-12 px-6 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-white font-medium flex items-center justify-center gap-2 shadow-lg shadow-amber-500/25 hover:shadow-amber-500/40 hover:scale-[1.02] transition-all flex-shrink-0"
                >
                  <Send className="h-4 w-4" />
                  알림 받기
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
