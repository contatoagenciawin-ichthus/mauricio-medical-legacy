// app/artigos/[slug]/page.tsx
import Link from "next/link";
import { ArrowLeft, Calendar, Clock, MessageCircle } from "lucide-react";

import { articles, getArticleBySlug } from "@/data/articles";
import { WHATSAPP_E164 } from "@/lib/contact";

// ✅ estático (bom pra Vercel)
export const dynamic = "force-static";
export const dynamicParams = false;

export async function generateStaticParams() {
  return articles.map((post) => ({ slug: post.slug }));
}

// ✅ Next 15/16 pode tipar params como Promise
type Props = {
  params: Promise<{ slug: string }>;
};

export default async function ArticlePage({ params }: Props) {
  // ✅ OBRIGATÓRIO: await params
  const { slug } = await params;

  const post = getArticleBySlug(slug);

  if (!post) {
    return (
      <main className="min-h-screen bg-white">
        <div className="mx-auto max-w-3xl px-6 pt-32 pb-16">
          <Link
            href="/artigos"
            className="inline-flex items-center gap-2 text-[#0E2A45]/70 hover:text-[#0E2A45] transition-colors text-sm font-bold uppercase tracking-widest group"
          >
            <ArrowLeft
              size={16}
              className="group-hover:-translate-x-1 transition-transform"
            />
            Voltar para artigos
          </Link>

          <div className="mt-10 p-10 bg-white border border-[#0E2A45]/10 rounded-3xl shadow-sm">
            <h1 className="font-serif text-3xl md:text-4xl text-[#0E2A45] leading-tight">
              Artigo indisponível
            </h1>
            <p className="mt-4 text-[#0E2A45]/70 leading-relaxed">
              Este artigo não foi encontrado. Volte para a lista de artigos.
            </p>
          </div>
        </div>
      </main>
    );
  }

  const whatsappUrl =
    `https://wa.me/${WHATSAPP_E164}?text=` +
    encodeURIComponent(`Li o artigo "${post.title}" e gostaria de falar sobre uma consulta.`);

  // ✅ CSS local só para artigos
  const articleJustifyStyle = `
    .article-content p,
    .article-content li { text-align: justify !important; }
  `;

  return (
    <article className="min-h-screen bg-white pb-24">
      <div className="mx-auto max-w-3xl px-6 pt-32 pb-8">
        <Link
          href="/artigos"
          className="inline-flex items-center gap-2 text-[#0E2A45]/70 hover:text-[#0E2A45] transition-colors text-sm font-bold uppercase tracking-widest group"
        >
          <ArrowLeft
            size={16}
            className="group-hover:-translate-x-1 transition-transform"
          />
          Voltar para artigos
        </Link>
      </div>

      <div className="mx-auto max-w-3xl px-6">
        <header className="mb-12 text-center space-y-6 border-b border-[#0E2A45]/10 pb-12">
          <div className="flex items-center justify-center gap-4 text-xs font-bold tracking-widest uppercase text-[#0E2A45]/70">
            <span className="bg-[#0E2A45]/[0.03] border border-[#0E2A45]/10 px-3 py-1 rounded-full">
              {post.category}
            </span>
            <span className="flex items-center gap-1 text-[#0E2A45]/50">
              <Clock size={12} /> {post.readTime}
            </span>
          </div>

          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-[#0E2A45] leading-[1.1] text-balance">
            {post.title}
          </h1>

          <div className="flex items-center justify-center gap-2 text-[#0E2A45]/55 text-sm font-medium">
            <Calendar size={14} />
            <span>Publicado em {post.dateLabel}</span>
          </div>
        </header>

        <style>{articleJustifyStyle}</style>

        <div
          className="article-content prose prose-lg prose-headings:font-serif prose-headings:text-[#0E2A45] prose-p:text-[#0E2A45]/80 prose-p:leading-relaxed prose-a:text-[#0E2A45] hover:prose-a:opacity-80 prose-strong:text-[#0E2A45] mx-auto"
          dangerouslySetInnerHTML={{ __html: post.contentHtml || "" }}
        />

        <div className="mt-16 p-8 md:p-12 bg-[#0E2A45] rounded-3xl text-center relative overflow-hidden">
          <div className="relative z-10 space-y-6">
            <h3 className="font-serif text-3xl text-white">
              Quer falar sobre esse tema?
            </h3>

            <p className="text-white/80 font-light text-lg max-w-lg mx-auto">
              Se fizer sentido, me chame no WhatsApp para agendamento e orientações.
            </p>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white text-[#0E2A45] px-8 py-4 rounded-xl font-bold hover:opacity-95 transition shadow-lg"
            >
              <MessageCircle size={20} />
              WhatsApp
            </a>
          </div>

          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-[90px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-[90px] translate-y-1/2 -translate-x-1/2 pointer-events-none" />
        </div>
      </div>
    </article>
  );
}