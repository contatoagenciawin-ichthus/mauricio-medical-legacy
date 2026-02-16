// components/manifesto-parallax.tsx
"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

type Props = {
  eyebrow?: string; // rótulo pequeno (ex: "Nota do Consultório")
  quote?: string;
  author?: string;
};

export function ManifestoParallax({
  eyebrow = "Nota do Consultório",
  quote = "A boa medicina é um encontro humano — apoiado na evidência, sustentado pela escuta e confirmado no cuidado.",
  author = "Dr. Maurício Gazotto",
}: Props) {
  const ref = useRef<HTMLElement | null>(null);

  // Parallax discreto: fundo move pouco, texto fica estável
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);

  return (
    <section
      ref={ref as any}
      className="relative isolate overflow-hidden"
      aria-label="Nota do Consultório"
    >
      {/* Fundo navy + textura leve */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 -z-10 bg-[#0E2A45]"
      >
        {/* gradiente sutil */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/0 via-black/0 to-black/25" />
        {/* noise opcional (se existir no globals) */}
        <div className="absolute inset-0 opacity-25 mix-blend-overlay bg-noise" />
        {/* vinheta */}
        <div className="absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_40%,rgba(255,255,255,0.10),transparent_60%)]" />
      </motion.div>

      <div className="mx-auto max-w-7xl px-6 lg:px-12 py-24 sm:py-28 lg:py-32">
        <div className="max-w-4xl">
          <p className="text-white/70 text-xs tracking-[0.22em] uppercase mb-6">
            {eyebrow}
          </p>

          <h2 className="font-serif text-balance text-3xl sm:text-4xl lg:text-5xl leading-tight text-white">
            “{quote}”
          </h2>

          <div className="mt-10 h-px w-24 bg-white/20" />

          <p className="mt-6 text-white/70 text-sm">
            {author}
          </p>
        </div>
      </div>
    </section>
  );
}
