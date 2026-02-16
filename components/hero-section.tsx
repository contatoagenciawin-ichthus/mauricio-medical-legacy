// components/hero-section.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#0E2A45] text-white">
      {/* brilho sutil (editorial, sem “marketing”) */}
      <div className="absolute inset-0 pointer-events-none opacity-30">
        <div className="absolute -top-40 right-[-10%] w-[520px] h-[520px] rounded-full blur-3xl bg-white/10" />
        <div className="absolute bottom-[-260px] left-[-8%] w-[680px] h-[680px] rounded-full blur-3xl bg-white/5" />
      </div>

      <div className="max-w-6xl mx-auto px-6 lg:px-10 relative py-24 lg:py-28">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* texto */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-white/85">
              <span className="font-medium">Dr. Maurício Gazotto</span>
              <span className="text-white/45">•</span>
              <span className="text-white/75">45 anos de prática clínica</span>
            </div>

            <h1 className="font-serif tracking-tight leading-tight text-balance">
              <span className="block text-4xl sm:text-5xl lg:text-6xl">
                Medicina, Experiência
              </span>
              <span className="block text-4xl sm:text-5xl lg:text-6xl">
                e Humanidade
              </span>
            </h1>

            <p className="text-base sm:text-lg text-white/75 max-w-xl leading-relaxed">
              Reflexões sobre saúde, envelhecimento e o valor do olhar médico —
              entre a evidência, o cotidiano e o cuidado real.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.99 }}>
                <Link
                  href="/sobre"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-white text-[#0E2A45] px-6 py-3 font-semibold shadow-sm hover:bg-white/95 transition"
                >
                  Conheça o autor
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>

              <motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.99 }}>
                <Link
                  href="/artigos"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/20 bg-transparent px-6 py-3 font-semibold text-white/90 hover:bg-white/5 transition"
                >
                  Ler artigos
                </Link>
              </motion.div>

              <motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.99 }}>
                <Link
                  href="/contato"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/5 px-6 py-3 font-medium text-white/80 hover:bg-white/8 transition"
                >
                  Contato
                </Link>
              </motion.div>
            </div>

            <div className="pt-6 text-sm text-white/60">
              <span className="inline-block border-l border-white/20 pl-4">
                “45 anos de medicina, e ainda aprendendo com cada pessoa.”
              </span>
            </div>
          </motion.div>

          {/* imagem opcional (bem discreta, editorial) */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="relative hidden lg:flex justify-end"
          >
            <div className="relative w-[420px] h-[520px]">
              <div className="absolute inset-0 rounded-2xl border border-white/10 bg-white/5" />
              <Image
                src="/images/mauricio/mauricio-hero.jpg"
                alt="Dr. Maurício Gazotto"
                fill
                priority
                className="object-cover rounded-2xl opacity-90"
              />
              <div className="absolute inset-0 rounded-2xl ring-1 ring-white/10" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
