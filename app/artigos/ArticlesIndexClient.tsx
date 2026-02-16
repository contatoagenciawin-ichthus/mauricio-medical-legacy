// app/artigos/ArticlesIndexClient.tsx
"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Search, X, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

type AnyArticle = any;

function getDateLabel(post: AnyArticle) {
  return post?.dateLabel ?? post?.date ?? "";
}

function getCover(post: AnyArticle) {
  return post?.coverImage ?? post?.image ?? "";
}

function uniqCategories(items: AnyArticle[]) {
  const set = new Set<string>();
  for (const it of items) {
    if (it?.category) set.add(String(it.category));
  }
  return Array.from(set);
}

export default function ArticlesIndexClient({
  initialArticles,
}: {
  initialArticles: AnyArticle[];
}) {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("Todos");

  const categories = useMemo(() => {
    return ["Todos", ...uniqCategories(initialArticles)];
  }, [initialArticles]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    return initialArticles.filter((a) => {
      const matchesCategory =
        activeCategory === "Todos" || a.category === activeCategory;

      const matchesQuery =
        !q ||
        String(a.title ?? "").toLowerCase().includes(q) ||
        String(a.excerpt ?? "").toLowerCase().includes(q);

      return matchesCategory && matchesQuery;
    });
  }, [initialArticles, query, activeCategory]);

  const featured = filtered[0];
  const rest = filtered.slice(1);

  return (
    <section className="mx-auto max-w-6xl px-6 pt-12">
      {/* Search + filters */}
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="w-full md:max-w-md">
          <label className="text-sm text-[#0E2A45]/70">Buscar</label>
          <div className="mt-2 flex items-center gap-2 rounded-xl border border-[#0E2A45]/10 bg-white px-3 py-3 shadow-sm">
            <Search className="h-4 w-4 text-[#0E2A45]/55" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Título ou trecho do artigo..."
              className="w-full bg-transparent text-sm outline-none text-[#0E2A45]"
            />
            {query ? (
              <button
                onClick={() => setQuery("")}
                className="rounded-md p-1 hover:bg-[#0E2A45]/[0.04]"
                aria-label="Limpar busca"
              >
                <X className="h-4 w-4 text-[#0E2A45]/55" />
              </button>
            ) : null}
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => {
            const active = cat === activeCategory;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={[
                  "rounded-full px-4 py-2 text-xs uppercase tracking-widest transition border",
                  active
                    ? "bg-[#0E2A45] text-white border-[#0E2A45]"
                    : "bg-white text-[#0E2A45]/70 border-[#0E2A45]/10 hover:bg-[#0E2A45]/[0.03]",
                ].join(" ")}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results */}
      <div className="mt-10">
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-[#0E2A45]/10 bg-white p-10 text-center text-[#0E2A45]/70">
            Nenhum artigo encontrado com esses filtros.
          </div>
        ) : (
          <>
            {/* Featured */}
            {featured ? (
              <div className="mb-12">
                <div className="text-center font-serif text-2xl text-[#0E2A45] mb-6">
                  Em destaque
                </div>

                <Link href={`/artigos/${featured.slug}`} className="block">
                  <motion.article
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className="group overflow-hidden rounded-2xl border border-[#0E2A45]/10 bg-white shadow-sm hover:shadow-md transition-shadow"
                  >
                    {getCover(featured) ? (
                      <div className="h-[320px] w-full bg-[#0E2A45]/[0.03]">
                        <img
                          src={getCover(featured)}
                          alt={featured.title}
                          className="h-full w-full object-cover"
                          loading="lazy"
                        />
                      </div>
                    ) : null}

                    <div className="p-8 md:p-10">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs uppercase text-[#0E2A45]/55 mb-4">
                        <span className="inline-flex items-center rounded-full border border-[#0E2A45]/10 bg-[#0E2A45]/[0.03] px-3 py-1">
                          {featured.category}
                        </span>
                        <span className="text-[#0E2A45]/25">•</span>
                        <span>{getDateLabel(featured)}</span>
                      </div>

                      <h2 className="font-serif text-3xl md:text-4xl text-[#0E2A45] group-hover:opacity-90 transition">
                        {featured.title}
                      </h2>

                      <p className="mt-4 text-[#0E2A45]/70 leading-relaxed max-w-3xl">
                        {featured.excerpt}
                      </p>

                      <div className="mt-7">
                        <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#0E2A45] underline decoration-[#0E2A45]/25 underline-offset-4 group-hover:decoration-[#0E2A45]/45">
                          Ler artigo
                          <ArrowRight size={14} />
                        </span>
                      </div>
                    </div>
                  </motion.article>
                </Link>
              </div>
            ) : null}

            {/* Grid */}
            <div className="grid md:grid-cols-2 gap-8">
              {rest.map((article: AnyArticle, idx: number) => (
                <Link
                  href={`/artigos/${article.slug}`}
                  key={article.slug ?? idx}
                  className="block"
                >
                  <motion.article
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.03 }}
                    className="group overflow-hidden rounded-2xl border border-[#0E2A45]/10 bg-white shadow-sm hover:shadow-md transition-shadow h-full"
                  >
                    {getCover(article) ? (
                      <div className="h-[220px] w-full bg-[#0E2A45]/[0.03]">
                        <img
                          src={getCover(article)}
                          alt={article.title}
                          className="h-full w-full object-cover"
                          loading="lazy"
                        />
                      </div>
                    ) : null}

                    <div className="p-7">
                      <div className="flex items-center justify-between text-xs uppercase text-[#0E2A45]/55 border-b border-[#0E2A45]/10 pb-3">
                        <span>{article.category}</span>
                        <span>{getDateLabel(article)}</span>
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
          </>
        )}
      </div>

      {/* Espaço final */}
      <div className="h-16" />
    </section>
  );
}
