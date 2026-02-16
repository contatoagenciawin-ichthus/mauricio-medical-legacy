// components/about-section.tsx
"use client";

import { motion } from "framer-motion";
import { BookOpen, Stethoscope, UserRound } from "lucide-react";

export function AboutSection() {
  return (
    <section
      id="sobre"
      className="relative overflow-hidden bg-white py-24 scroll-mt-24"
    >
      {/* textura sutil (editorial) */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 left-[-10%] w-[520px] h-[520px] rounded-full bg-[#0E2A45]/[0.06] blur-3xl" />
        <div className="absolute -bottom-56 right-[-12%] w-[680px] h-[680px] rounded-full bg-[#0E2A45]/[0.04] blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-6">
        {/* Cabeçalho */}
        <div className="text-center mb-16 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 rounded-full border border-[#0E2A45]/10 bg-[#0E2A45]/[0.03] px-4 py-2 text-sm text-[#0E2A45]/80"
          >
            <BookOpen className="w-4 h-4" />
            <span className="font-medium">Sobre</span>
            <span className="text-[#0E2A45]/35">•</span>
            <span className="text-[#0E2A45]/70">Filosofia de cuidado</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-3xl md:text-4xl lg:text-5xl text-[#0E2A45] leading-snug text-balance"
          >
            Uma prática guiada por razão clínica, <br />
            humanidade e experiência.
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mx-auto max-w-3xl space-y-5 text-base sm:text-lg text-[#0E2A45]/70 leading-relaxed"
          >
            <p>
              Depois de quatro décadas e meia exercendo medicina na mesma cidade,
              aprendi que o essencial raramente é “ruidoso”. O que muda desfechos,
              quase sempre, é uma combinação simples: atenção, método e presença.
            </p>
            <p>
              Este site existe como um espaço de escrita — reflexões sobre saúde,
              envelhecimento e cotidiano — e também como uma curadoria do que a
              medicina tem produzido de mais relevante. Sem pressa. Sem alarde.
            </p>
          </motion.div>

          <motion.blockquote
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="mx-auto mt-8 max-w-3xl rounded-2xl border border-[#0E2A45]/10 bg-[#0E2A45]/[0.03] p-8"
          >
            <p className="font-serif text-xl md:text-2xl text-[#0E2A45] italic leading-relaxed text-balance">
              “A boa medicina é, antes de tudo, um encontro humano — apoiado na
              evidência, sustentado pela escuta e confirmado no cuidado.”
            </p>
            <footer className="mt-4 text-sm text-[#0E2A45]/60">
              — Dr. Maurício Gazotto
            </footer>
          </motion.blockquote>
        </div>

        {/* 3 pilares */}
        <div className="grid gap-6 md:grid-cols-3 border-t border-[#0E2A45]/10 pt-14">
          {[
            {
              icon: Stethoscope,
              title: "Ciência & Observação Clínica",
              desc: "Raciocínio clínico, dados e experiência prática — com humildade para revisar hipóteses.",
            },
            {
              icon: UserRound,
              title: "Escuta & Relação Médica",
              desc: "O diagnóstico começa na conversa e se aprofunda quando a pessoa é levada a sério.",
            },
            {
              icon: BookOpen,
              title: "Reflexão & Responsabilidade",
              desc: "Pensar a medicina também é pensar a vida: escolhas, tempo, limites e cuidado possível.",
            },
          ].map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.05 * index }}
              className="rounded-2xl border border-[#0E2A45]/10 bg-white p-8 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="mb-5 flex items-center justify-center">
                <div className="h-12 w-12 rounded-xl border border-[#0E2A45]/10 bg-[#0E2A45]/[0.03] flex items-center justify-center">
                  <item.icon className="h-6 w-6 text-[#0E2A45]" />
                </div>
              </div>
              <h3 className="text-center font-serif text-xl font-semibold text-[#0E2A45]">
                {item.title}
              </h3>
              <p className="mt-3 text-center text-[#0E2A45]/70 leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
