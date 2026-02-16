// app/contato/page.tsx
import Link from "next/link";
import { Instagram, MapPin, Phone } from "lucide-react";

export const dynamic = "force-static";

const INSTAGRAM_URL = "https://www.instagram.com/gazottogastro/";
const PHONE_DISPLAY = "(19) 99863-5230";
const WHATSAPP_E164 = "5519998635230";
const WHATSAPP_TEXT =
  "Olá, Dr. Maurício! Vim pelo site e gostaria de falar sobre uma consulta.";
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_E164}?text=${encodeURIComponent(
  WHATSAPP_TEXT
)}`;

const ADDRESS_LINE = "Rua Vital Brasil, 339";
const CITY = "Americana, São Paulo";
const ZIP = "13465-600";

export default function ContatoPage() {
  return (
    <main className="min-h-screen bg-white pb-24">
      {/* Header */}
      <header className="bg-[#0E2A45] text-white">
        <div className="mx-auto max-w-5xl px-6 pt-28 pb-16">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-white/85">
            <span className="font-medium">Contato</span>
            <span className="text-white/45">•</span>
            <span className="text-white/75">informações e endereço</span>
          </div>

          <h1 className="mt-6 font-serif text-4xl sm:text-5xl lg:text-6xl leading-tight text-balance">
            Como falar comigo
          </h1>

          <p className="mt-5 max-w-2xl text-white/75 leading-relaxed">
            Para agendamento, informações de consulta e orientações gerais,
            utilize os canais abaixo.
          </p>
        </div>
      </header>

      <section className="mx-auto max-w-5xl px-6 py-16">
        <div className="grid gap-8 md:grid-cols-2">
          {/* WhatsApp / Telefone */}
          <div className="rounded-2xl border border-[#0E2A45]/10 bg-white p-8 shadow-sm">
            <div className="flex items-start gap-4">
              <div className="h-12 w-12 rounded-xl border border-[#0E2A45]/10 bg-[#0E2A45]/[0.03] flex items-center justify-center">
                <Phone className="h-6 w-6 text-[#0E2A45]" />
              </div>
              <div>
                <h2 className="font-serif text-2xl text-[#0E2A45]">
                  WhatsApp / Telefone
                </h2>
                <p className="mt-2 text-[#0E2A45]/70 leading-relaxed">
                  {PHONE_DISPLAY}
                </p>

                <div className="mt-5 flex flex-col sm:flex-row gap-3">
                  <a
                    href={WHATSAPP_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-lg bg-[#0E2A45] px-6 py-3 text-white font-semibold hover:opacity-95 transition"
                  >
                    Abrir WhatsApp
                  </a>
                  <Link
                    href="/artigos"
                    className="inline-flex items-center justify-center rounded-lg border border-[#0E2A45]/15 px-6 py-3 text-[#0E2A45] font-semibold hover:bg-[#0E2A45]/[0.03] transition"
                  >
                    Ler artigos
                  </Link>
                </div>

                <p className="mt-4 text-xs text-[#0E2A45]/55 leading-relaxed">
                  Para emergências, procure um serviço de urgência.
                </p>
              </div>
            </div>
          </div>

          {/* Instagram */}
          <div className="rounded-2xl border border-[#0E2A45]/10 bg-white p-8 shadow-sm">
            <div className="flex items-start gap-4">
              <div className="h-12 w-12 rounded-xl border border-[#0E2A45]/10 bg-[#0E2A45]/[0.03] flex items-center justify-center">
                <Instagram className="h-6 w-6 text-[#0E2A45]" />
              </div>
              <div>
                <h2 className="font-serif text-2xl text-[#0E2A45]">Instagram</h2>
                <p className="mt-2 text-[#0E2A45]/70 leading-relaxed">
                  Conteúdos e atualizações: @gazottogastro
                </p>

                <div className="mt-5">
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-lg border border-[#0E2A45]/15 px-6 py-3 text-[#0E2A45] font-semibold hover:bg-[#0E2A45]/[0.03] transition"
                  >
                    Abrir Instagram
                  </a>
                </div>

                <p className="mt-4 text-xs text-[#0E2A45]/55 leading-relaxed">
                  Mensagens podem demorar. Para agendamento, prefira o WhatsApp.
                </p>
              </div>
            </div>
          </div>

          {/* Endereço */}
          <div className="rounded-2xl border border-[#0E2A45]/10 bg-[#0E2A45]/[0.03] p-8 md:col-span-2">
            <div className="flex items-start gap-4">
              <div className="h-12 w-12 rounded-xl border border-[#0E2A45]/10 bg-white flex items-center justify-center">
                <MapPin className="h-6 w-6 text-[#0E2A45]" />
              </div>
              <div className="w-full">
                <h2 className="font-serif text-2xl text-[#0E2A45]">Endereço</h2>
                <p className="mt-2 text-[#0E2A45]/75 leading-relaxed">
                  {ADDRESS_LINE}
                  <br />
                  {CITY}
                  <br />
                  CEP {ZIP}
                </p>

                <p className="mt-4 text-sm text-[#0E2A45]/65">
                  Dica: se preferir, peça o local exato pelo WhatsApp.
                </p>
              </div>
            </div>
          </div>
        </div>

        <p className="mt-10 text-sm text-[#0E2A45]/55">
          Este site é informativo e autoral. Não substitui avaliação médica individual.
        </p>
      </section>
    </main>
  );
}
