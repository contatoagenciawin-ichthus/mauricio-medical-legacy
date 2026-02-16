// app/sobre/page.tsx
import Link from "next/link";

export const dynamic = "force-static";

export default function SobrePage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-[#0E2A45] text-white">
        <div className="mx-auto max-w-5xl px-6 pt-28 pb-16">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-white/85">
            <span className="font-medium">Sobre</span>
            <span className="text-white/45">•</span>
            <span className="text-white/75">trajetória e filosofia</span>
          </div>

          <h1 className="mt-6 font-serif text-4xl sm:text-5xl lg:text-6xl leading-tight text-balance">
            Um médico que ainda gosta de aprender — e de escrever.
          </h1>

          <p className="mt-5 max-w-2xl text-white/75 leading-relaxed">
            Mais de quatro décadas de prática clínica na mesma cidade, com o
            compromisso de manter a medicina humana, atual e responsável.
          </p>
        </div>
      </header>

      <section className="mx-auto max-w-5xl px-6 py-16">
        <div className="grid gap-10 lg:grid-cols-3">
          {/* Coluna principal */}
          <div className="lg:col-span-2">
            <div className="prose prose-lg max-w-none
              prose-headings:font-serif prose-headings:text-[#0E2A45]
              prose-p:text-[#0E2A45]/80 prose-p:leading-relaxed
              prose-strong:text-[#0E2A45]
              prose-a:text-[#0E2A45] prose-a:underline prose-a:decoration-[#0E2A45]/25 prose-a:underline-offset-4
            ">
              <h2>Por que este site existe</h2>
              <p>
                Este é um espaço autoral. Aqui, eu reúno textos sobre saúde,
                envelhecimento, prevenção e temas que aparecem no consultório —
                além de observações do cotidiano que, às vezes, dizem mais do que
                um manual.
              </p>
              <p>
                Não é um site “de propaganda”. Depois de muitos anos de medicina,
                a reputação se sustenta por confiança e por trabalho. O que eu
                gostaria, agora, é ter um lugar calmo para organizar ideias,
                registrar aprendizados e manter a conversa com quem se interessa
                por medicina feita com bom senso.
              </p>

              <h2>Uma filosofia simples</h2>
              <ul>
                <li>
                  <strong>Escuta antes de resposta:</strong> a história importa.
                </li>
                <li>
                  <strong>Evidência sem modismo:</strong> tendência não é
                  sinônimo de verdade clínica.
                </li>
                <li>
                  <strong>Cuidado possível:</strong> o melhor plano é o que a
                  pessoa consegue viver.
                </li>
              </ul>

              <h2>Trajetória</h2>
              <p>
                São mais de 45 anos de prática na mesma região, com passagem por
                posições de liderança e gestão em saúde. Mas o núcleo da vida
                médica continua sendo o mesmo: consulta, acompanhamento e
                responsabilidade.
              </p>

              <blockquote>
                “A medicina melhora quando a gente troca a pressa pela clareza —
                e o barulho pela presença.”
              </blockquote>

              <p>
                Se você quiser, comece pelos{" "}
                <Link href="/artigos">artigos</Link>. Eles são o melhor retrato do
                que eu penso e do que eu considero importante.
              </p>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6">
            <div className="rounded-2xl border border-[#0E2A45]/10 bg-white p-7 shadow-sm">
              <h3 className="font-serif text-xl text-[#0E2A45]">
                Leitura sugerida
              </h3>
              <p className="mt-3 text-sm text-[#0E2A45]/70 leading-relaxed">
                Prefira textos curtos e constantes. Um bom artigo por semana
                vale mais do que maratonas.
              </p>
              <Link
                href="/artigos"
                className="mt-4 inline-flex text-sm font-semibold text-[#0E2A45] underline decoration-[#0E2A45]/25 underline-offset-4 hover:decoration-[#0E2A45]/45"
              >
                Ir para artigos
              </Link>
            </div>

            <div className="rounded-2xl border border-[#0E2A45]/10 bg-[#0E2A45]/[0.03] p-7">
              <h3 className="font-serif text-xl text-[#0E2A45]">Contato</h3>
              <p className="mt-3 text-sm text-[#0E2A45]/70 leading-relaxed">
                Para informações de consulta, horários e orientações gerais,
                acesse a página de contato.
              </p>
              <Link
                href="/contato"
                className="mt-4 inline-flex text-sm font-semibold text-[#0E2A45] underline decoration-[#0E2A45]/25 underline-offset-4 hover:decoration-[#0E2A45]/45"
              >
                Ver contato
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
