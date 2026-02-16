// components/footer.tsx
"use client";

import { Instagram, Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const SITE_NAME = "Dr. Maurício Gazotto";
const TAGLINE = "Medicina • Experiência • Humanidade";

const CONTACT_EMAIL = "contato@gazottogastro.com.br"; // ajuste se necessário
const PHONE_DISPLAY = "(19) 99863-5230";
const WHATSAPP_E164 = "5519998635230";
const WHATSAPP_TEXT =
  "Olá, Dr. Maurício! Vim pelo site e gostaria de falar sobre uma consulta.";

const INSTAGRAM_URL = "https://www.instagram.com/gazottogastro/";

const ADDRESS = "Rua Vital Brasil, 339";
const CITY = "Americana, São Paulo";
const ZIP = "13465-600";

const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_E164}?text=${encodeURIComponent(
  WHATSAPP_TEXT
)}`;

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-[#0E2A45] text-white py-16">
      {/* fundo sutil */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-black/0 via-black/0 to-black/25" />
        <div className="absolute inset-0 opacity-20 bg-noise mix-blend-overlay" />
        <div className="absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_30%,rgba(255,255,255,0.10),transparent_60%)]" />
      </div>

      <div className="mx-auto max-w-6xl px-6 relative z-10">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* COLUNA 1 */}
          <div className="space-y-6">
            <div className="relative w-56 h-16">
              <Image
                src="/images/logo.png"
                alt={`Logo ${SITE_NAME}`}
                fill
                className="object-contain object-left"
              />
            </div>

            <div>
              <p className="font-serif text-xl text-white">{SITE_NAME}</p>
              <p className="text-sm text-white/70 font-light">{TAGLINE}</p>
            </div>

            <p className="text-white/70 leading-relaxed max-w-sm font-light">
              Espaço autoral de reflexão clínica, prevenção e observações do
              cotidiano médico — com mais de quatro décadas de prática na mesma cidade.
            </p>

            <div className="flex gap-3 pt-2">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 hover:border-white/20 transition-all duration-300 group"
                aria-label="Instagram"
              >
                <Instagram size={20} className="group-hover:scale-110 transition-transform" />
              </a>
            </div>
          </div>

          {/* COLUNA 2: CONTATO */}
          <div className="space-y-6">
            <h4 className="font-serif text-lg text-white mb-6 flex items-center gap-2">
              Contato
              <span className="h-px w-8 bg-white/20 inline-block" />
            </h4>

            <div className="space-y-5 text-white/80 text-sm">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 hover:text-white transition-colors group"
              >
                <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-white/10 group-hover:border-white/20 transition-all">
                  <Phone size={16} />
                </div>
                <div>
                  <p className="text-xs text-white/50 uppercase tracking-widest">
                    WhatsApp / Telefone
                  </p>
                  <p className="font-medium text-base">{PHONE_DISPLAY}</p>
                </div>
              </a>

              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="flex items-center gap-3 hover:text-white transition-colors group"
              >
                <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-white/10 group-hover:border-white/20 transition-all">
                  <Mail size={16} />
                </div>
                <div>
                  <p className="text-xs text-white/50 uppercase tracking-widest">
                    E-mail
                  </p>
                  <p className="font-medium break-all">{CONTACT_EMAIL}</p>
                </div>
              </a>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center shrink-0 mt-1">
                  <MapPin size={16} />
                </div>
                <div>
                  <p className="text-xs text-white/50 uppercase tracking-widest mb-1">
                    Endereço
                  </p>
                  <p className="leading-relaxed font-medium">
                    {ADDRESS}
                    <br />
                    {CITY}
                    <br />
                    CEP {ZIP}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* COLUNA 3: NAVEGAÇÃO */}
          <div className="space-y-6">
            <h4 className="font-serif text-lg text-white mb-6 flex items-center gap-2">
              Navegação
              <span className="h-px w-8 bg-white/20 inline-block" />
            </h4>

            <ul className="space-y-3 text-white/70 text-sm">
              {[
                { label: "Início", href: "/" },
                { label: "Sobre", href: "/sobre" },
                { label: "Artigos", href: "/artigos" },
                { label: "Livro", href: "/livro" },
                { label: "Contato", href: "/contato" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="flex items-center gap-2 hover:text-white transition-colors"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-white/50" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            <p className="pt-4 text-xs text-white/50 leading-relaxed">
              Conteúdos informativos e autorais. Não substituem avaliação médica individual.
            </p>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/50 font-light">
          <p>© {currentYear} {SITE_NAME}. Todos os direitos reservados.</p>
          <p className="text-white/40">{TAGLINE}</p>
        </div>
      </div>
    </footer>
  );
}
