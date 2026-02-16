// components/cta-section.tsx
"use client";

import { motion } from "framer-motion";
import { Mail, ArrowRight, MessageCircle } from "lucide-react";

type Props = {
  title?: string;
  subtitle?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;

  // opcional: whatsapp (se quiser manter)
  whatsappNumberE164?: string; // ex: "5511999999999"
  whatsappText?: string;
};

export function CtaSection({
  title = "Quer continuar a conversa?",
  subtitle = "Se você quiser comentar um tema, sugerir um assunto ou compartilhar uma boa pergunta, me escreva. Eu leio com atenção.",
  primaryLabel = "Escrever",
  primaryHref = "/contato",
  secondaryLabel = "Ver artigos",
  secondaryHref = "/artigos",
  whatsappNumberE164,
  whatsappText = "Olá, Dr. Maurício! Vim pelo site e gostaria de comentar um artigo.",
}: Props) {
  const whatsappLink =
    whatsappNumberE164
      ? `https://wa.me/${whatsappNumberE164}?text=${encodeURIComponent(whatsappText)}`
      : null;

  return (
    <section className="relative overflow-hidden">
      {/* fundo navy com textura sutil */}
      <div className="absolute inset-0 bg-[#0E2A45]" />
      <div className="absolute inset-0 opacity-20 bg-noise mix-blend-overlay" />
      <div className="absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_30%,rgba(255,255,255,0.12),transparent_60%)]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-12 py-20 sm:py-24">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <p className="text-white/70 text-xs uppercase tracking-[0.22em] mb-4">
            Contato
          </p>

          <h2 className="font-serif text-white text-3xl sm:text-4xl lg:text-5xl leading-tight text-balance">
            {title}
          </h2>

          <p className="mt-5 text-white/75 text-base sm:text-lg leading-relaxed">
            {subtitle}
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              href={primaryHref}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-4 text-[#0E2A45] font-semibold shadow-lg hover:shadow-xl transition"
            >
              <Mail className="w-5 h-5" />
              {primaryLabel}
              <ArrowRight className="w-5 h-5 opacity-70" />
            </motion.a>

            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              href={secondaryHref}
              className="inline-flex items-center justify-center rounded-xl border border-white/30 px-6 py-4 text-white font-semibold hover:bg-white/10 transition"
            >
              {secondaryLabel}
            </motion.a>

            {whatsappLink ? (
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-4 text-white/90 font-semibold hover:bg-white/10 transition"
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp
              </motion.a>
            ) : null}
          </div>

          <p className="mt-6 text-white/55 text-sm">
            Este site é informativo e autoral. Não substitui avaliação médica individual.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
