// components/articles-section.tsx
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen } from "lucide-react";
import { articles } from "@/data/articles";

function safeSortByDateDesc(a: any, b: any) {
  // Preferir date ISO (YYYY-MM-DD). Se não der, cair no id.
  const da = typeof a?.dateISO === "string" ? Date.parse(a.dateISO) : NaN;
  const db = typeof b?.dateISO === "string" ? Date.parse(b.dateISO) : NaN;

  if (!Number.isNaN(da) && !Number.isNaN(db)) return db - da;
  if (typeof a?.id === "number" && typeof b?.id === "number") return b.id - a.id;
  return 0;
}

export function ArticlesSection() {
  const sorted = [...articles].sort(safeSortByDateDesc);

  const featured = sorted[0];
  const recent = sorted.slice(0, 4);

  return (
    <section
      id="artigos"
      className="py-24 bg-white relative border-t border-[#0E2A45]/10 scroll-mt-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-[#0E2A45]/70 font-medium tracking-widest text-xs uppercase">
              <BookOpen size={16} />
              <span>Artigos</span>
            </div>

            <h2 className="font-serif text-4xl text-[#0E2A45] leading-tight">
              Leituras sobre{" "}
              <span className="italic">medicina</span>,{" "}
              <span className="italic">vida</span> e{" "}
              <span className="italic">cotidiano</span>.
            </h2>
          </div>

          <Link
            href="/artigos"
            className="text-sm text-[#0E2A45]/60 hover:text-[#0E2A45] transition"
          >
            Ver todos os artigos →
          </Link>
        </div>

        {/* Featured */}
        {featured ? (
          <div className="mb-14">
            <div className="text-center font-serif text-2xl text-[#0E2A45] mb-6">
              Artigo em Destaque
            </div>

            <Link href={`/artigos/${featured.slug}`} className="block">
              <motion.article
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="group overflow-hidden rounded-2xl border border-[#0E2A45]/10 bg-white shadow-sm hover:shadow-md transition-shadow"
              >
                {/* Imagem opcional (se existir no data) */}
                {featured.coverImage ? (
                  <div className="relative w-full h-[320px] md:h-[360px] bg-[#0E2A45]/[0.03]">
                    <img
                      src={featured.coverImage}
                      alt={featured.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                ) : null}

                <div className="p-8 md:p-10">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs uppercase text-[#0E2A45]/55 mb-4">
                    <span className="inline-flex items-center rounded-full border border-[#0E2A45]/10 bg-[#0E2A45]/[0.03] px-3 py-1">
                      {featured.category}
                    </span>
                    <span className="text-[#0E2A45]/35">•</span>
                    <span>{featured.dateLabel}</span>
                  </div>

                  <h3 className="font-serif text-3xl md:text-4xl text-[#0E2A45] group-hover:opacity-90 transition">
                    {featured.title}
                  </h3>

                  <p className="mt-4 text-[#0E2A45]/70 leading-relaxed max-w-3xl">
                    {featured.excerpt}
                  </p>

                  <div className="mt-7">
                    <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#0E2A45] underline decoration-[#0E2A45]/25 underline-offset-4 group-hover:decoration-[#0E2A45]/45">
                      Ler artigo completo
                      <ArrowRight size={14} />
                    </span>
                  </div>
                </div>
              </motion.article>
            </Link>
          </div>
        ) : null}

        {/* Recent grid */}
        <div className="mt-2">
          <div className="text-center font-serif text-2xl text-[#0E2A45] mb-8">
            Artigos Recentes
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {recent.map((article, index) => (
              <Link
                href={`/artigos/${article.slug}`}
                key={article.slug ?? article.id ?? index}
                className="block h-full"
              >
                <motion.article
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="group h-full overflow-hidden rounded-2xl border border-[#0E2A45]/10 bg-white shadow-sm hover:shadow-md transition-shadow"
                >
                  {article.coverImage ? (
                    <div className="relative w-full h-[220px] bg-[#0E2A45]/[0.03]">
                      <img
                        src={article.coverImage}
                        alt={article.title}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>
                  ) : null}

                  <div className="p-7">
                    <div className="flex items-center justify-between text-xs text-[#0E2A45]/55 uppercase border-b border-[#0E2A45]/10 pb-3">
                      <span>{article.category}</span>
                      <span>{article.dateLabel}</span>
                    </div>

                    <h3 className="mt-4 font-serif text-2xl text-[#0E2A45] group-hover:opacity-90 transition">
                      {article.title}
                    </h3>

                    <p className="mt-3 text-[#0E2A45]/70 text-sm leading-relaxed line-clamp-3">
                      {article.excerpt}
                    </p>

                    <div className="pt-5">
                      <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#0E2A45] underline decoration-[#0E2A45]/25 underline-offset-4 group-hover:decoration-[#0E2A45]/45">
                        Ler artigo
                        <ArrowRight size={14} />
                      </span>
                    </div>
                  </div>
                </motion.article>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}