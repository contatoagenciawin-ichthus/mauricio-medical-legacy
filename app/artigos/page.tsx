// app/artigos/page.tsx
import { articles } from "@/data/articles";
import ArticlesIndexClient from "./ArticlesIndexClient";

export const dynamic = "force-static";

function sortArticles(a: any, b: any) {
  const da = Date.parse(a?.dateISO ?? "");
  const db = Date.parse(b?.dateISO ?? "");
  if (!Number.isNaN(da) && !Number.isNaN(db)) return db - da;
  if (typeof a?.id === "number" && typeof b?.id === "number") return b.id - a.id;
  return 0;
}

export default function ArticlesPage() {
  const sorted = [...articles].sort(sortArticles);

  return (
    <main className="min-h-screen bg-white pb-24">
      <header className="bg-[#0E2A45] text-white">
        <div className="mx-auto max-w-6xl px-6 pt-28 pb-16">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-white/85">
            <span className="font-medium">Artigos</span>
            <span className="text-white/45">•</span>
            <span className="text-white/75">medicina, vida e cotidiano</span>
          </div>

          <h1 className="mt-6 font-serif text-4xl sm:text-5xl lg:text-6xl leading-tight text-balance">
            Um espaço de escrita, curadoria e reflexão clínica.
          </h1>

          <p className="mt-5 max-w-2xl text-white/75 leading-relaxed">
            Textos sobre temas médicos atuais, envelhecimento, prevenção e
            pequenas observações do dia a dia — com calma e responsabilidade.
          </p>
        </div>
      </header>

      <ArticlesIndexClient initialArticles={sorted} />
    </main>
  );
}
