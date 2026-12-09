// components/navbar.tsx
"use client";

import { WHATSAPP_E164 } from "@/lib/contact";
import Link from "next/link";
import { MessageCircle } from "lucide-react";

const WHATSAPP_TEXT =
  "Olá, Dr. Maurício! Vim pelo site e gostaria de falar sobre uma consulta.";
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_E164}?text=${encodeURIComponent(
  WHATSAPP_TEXT
)}`;

export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 h-20 flex items-center bg-white/80 backdrop-blur-md border-b border-[#0E2A45]/10">
      <div className="mx-auto max-w-6xl px-6 flex justify-between items-center w-full">
        {/* Logo / Nome */}
        <Link href="/" className="font-serif text-xl tracking-wide text-[#0E2A45]">
          Dr. Maurício <span className="opacity-80 italic">Gazotto</span>
        </Link>

        {/* Links */}
        <div className="hidden md:flex items-center gap-8 text-xs font-semibold uppercase tracking-[0.22em] text-[#0E2A45]/65">
          <Link href="/sobre" className="hover:text-[#0E2A45] transition-colors">
            Sobre
          </Link>
          <Link href="/artigos" className="hover:text-[#0E2A45] transition-colors">
            Artigos
          </Link>
          <Link href="/livro" className="hover:text-[#0E2A45] transition-colors">
            Livro
          </Link>
          <Link href="/contato" className="hover:text-[#0E2A45] transition-colors">
            Contato
          </Link>
        </div>

        {/* CTA discreto */}
        <a
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Falar no WhatsApp"
          className="flex items-center gap-2 px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-widest border border-[#0E2A45]/20 text-[#0E2A45] hover:bg-[#0E2A45] hover:text-white transition-all duration-300"
        >
          <MessageCircle size={16} />
          <span className="hidden sm:inline">WhatsApp</span>
        </a>
      </div>
    </nav>
  );
}
