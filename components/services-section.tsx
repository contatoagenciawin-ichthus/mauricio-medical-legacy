// components/services-section.tsx
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { BookOpen, Microscope, Activity, Leaf, Brain, ShieldPlus } from "lucide-react";

type CuratedItem = {
  icon: any;
  title: string;
  category: string;
  desc: string;
  href?: string; // opcional: link para /artigos?categoria=... ou um artigo específico
};

const curated: CuratedItem[] = [
  {
    icon: Microscope,
    title: "Microbiota e inflamação crônica",
    category: "Tendências clínicas",
    desc: "O que a ciência tem mostrado — e onde ainda existe exagero. Um tema que pede curiosidade e prudência.",
    href: "/artigos",
  },
  {
    icon: Activity,
    title: "Prevenção que funciona (de verdade)",
    category: "Vida real",
    desc: "Menos promessas e mais consistência: sono, movimento possível, alimentação e acompanhamento quando necessário.",
    href: "/artigos",
  },
  {
    icon: Brain,
    title: "Saúde mental e corpo: a fronteira borrada",
    category: "Integração",
    desc: "Ansiedade, dor, fadiga e intestino: quando o sintoma é físico, mas a história é inteira.",
    href: "/artigos",
  },
  {
    icon: ShieldPlus,
    title: "Exames: quando pedir, quando evitar",
    category: "Bom senso médico",
    desc: "Tecnologia é ferramenta. O desafio é saber o momento certo — e não transformar saúde em check-list infinito.",
    href: "/artigos",
  },
  {
    icon: Leaf,
    title: "Envelhecer sem medicalizar a vida",
    category: "Medicina & tempo",
    desc: "Envelhecer não é doença. O cuidado inteligente respeita limites, metas e prioridades reais.",
    href: "/artigos",
  },
  {
    icon: BookOpen,
    title: "Leituras, notas e observações do consultório",
    category: "Caderno",
    desc: "Textos curtos sobre cotidiano, escolhas e aquilo que a prática clínica ensina com o passar dos anos.",
    href: "/artigos",
  },
];

export function ServicesSection() {
  return (
    <section
      id="destaques"
      className="relative py-24 bg-white border-t border-[#0E2A45]/10 scroll-mt-24"
    >
      {/* textura sutil */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-220px] right-[-18%] w-[620px] h-[620px] rounded-full bg-[#0E2A45]/[0.05] blur-3xl" />
        <div className="absolute bottom-[-260px] left-[-16%] w-[720px] h-[720px] rounded-full bg-[#0E2A45]/[0.03] blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="text-center mb-14 space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 rounded-full border border-[#0E2A45]/10 bg-[#0E2A45]/[0.03] px-4 py-2 text-sm text-[#0E2A45]/80"
          >
            <span className="font-medium">Destaques</span>
            <span className="text-[#0E2A45]/35">•</span>
            <span className="text-[#0E2A45]/70">medicina moderna, sem ruído</span>
          </motion.div>

          <h2 className="font-serif text-4xl lg:text-5xl text-[#0E2A45] text-balance">
            Temas em foco
          </h2>

          <p className="mx-auto max-w-2xl text-base sm:text-lg text-[#0E2A45]/70 leading-relaxed">
            Uma curadoria do que vale atenção — entre evidência, prática clínica e vida cotidiana.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {curated.map((item, index) => {
            const Card = (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="group h-full rounded-2xl border border-[#0E2A45]/10 bg-white p-8 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="mb-5 flex items-center justify-center">
                  <div className="h-12 w-12 rounded-xl border border-[#0E2A45]/10 bg-[#0E2A45]/[0.03] flex items-center justify-center">
                    <item.icon className="h-6 w-6 text-[#0E2A45]" />
                  </div>
                </div>

                <div className="text-center">
                  <div className="text-xs uppercase tracking-widest text-[#0E2A45]/60">
                    {item.category}
                  </div>

                  <h3 className="mt-3 font-serif text-2xl text-[#0E2A45] text-balance">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#0E2A45]/70 text-pretty">
                    {item.desc}
                  </p>

                  {item.href ? (
                    <div className="mt-5 text-sm font-semibold text-[#0E2A45] underline decoration-[#0E2A45]/25 underline-offset-4 group-hover:decoration-[#0E2A45]/45">
                      Ler mais
                    </div>
                  ) : null}
                </div>
              </motion.div>
            );

            return item.href ? (
              <Link key={item.title} href={item.href} className="block h-full">
                {Card}
              </Link>
            ) : (
              <div key={item.title} className="h-full">
                {Card}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
