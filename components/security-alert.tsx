"use client";

import { useEffect, useRef } from "react";
import { AlertTriangle, MessageCircle } from "lucide-react";
import { OFFICIAL_WHATSAPP_URL, PHONE_DISPLAY } from "@/lib/contact";

const STORAGE_KEY = "gazotto-whatsapp-security-alert-v1";

export function SecurityAlert() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(STORAGE_KEY) === "1";
    } catch {
      // The warning must still appear when storage is unavailable.
    }
    const dialog = dialogRef.current;
    if (!seen && dialog && !dialog.open) dialog.showModal();
  }, []);

  function acknowledge() {
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // Closing the dialog does not depend on browser storage.
    }
    dialogRef.current?.close();
    triggerRef.current?.focus();
  }

  return (
    <>
      <div className="border-b border-amber-300 bg-amber-50 px-4 py-3 text-center text-base font-bold text-[#713F12]">
        <button
          ref={triggerRef}
          type="button"
          onClick={() => dialogRef.current?.showModal()}
          className="inline-flex min-h-11 flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded px-2 underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#713F12]"
        >
          <AlertTriangle aria-hidden="true" className="size-5 shrink-0" />
          Atenção: nosso WhatsApp mudou. Leia o aviso de segurança.
        </button>
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby="security-alert-title"
        aria-describedby="security-alert-description"
        onCancel={(event) => {
          event.preventDefault();
          acknowledge();
        }}
        className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-xl overflow-y-auto rounded-2xl border-2 border-red-700 bg-white p-0 text-[#0E2A45] shadow-2xl backdrop:bg-black/70"
      >
        <div className="bg-red-800 px-5 py-5 text-white sm:px-8">
          <div className="flex items-center gap-3">
            <AlertTriangle aria-hidden="true" className="size-8 shrink-0" />
            <h2 id="security-alert-title" className="text-2xl font-bold leading-tight sm:text-3xl">
              Atenção: alerta de golpe!
            </h2>
          </div>
        </div>
        <div className="space-y-5 px-5 py-6 text-lg leading-relaxed sm:px-8">
          <p id="security-alert-description">
            O WhatsApp do Dr. Maurício Gazotto mudou. Golpistas estão usando o número antigo (final 5230) para se passar pelo consultório.
          </p>
          <div className="rounded-xl border-2 border-green-700 bg-green-50 px-3 py-4 text-center text-green-950">
            <p className="font-bold">Novo WhatsApp oficial</p>
            <p className="mt-1 text-2xl font-bold tabular-nums sm:text-3xl">{PHONE_DISPLAY}</p>
          </div>
          <p className="font-bold text-red-800">
            Não responda ao número antigo. Não faça PIX, transferências ou pagamentos sem confirmar pelo novo número.
          </p>
          <p>Em caso de dúvida, fale conosco pelo botão abaixo.</p>
          <div className="flex flex-col gap-3">
            <a
              href={OFFICIAL_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-14 items-center justify-center gap-2 rounded-xl bg-green-800 px-4 py-3 text-center font-bold text-white hover:bg-green-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-800"
            >
              <MessageCircle aria-hidden="true" className="size-6 shrink-0" />
              Abrir WhatsApp oficial
            </a>
            <button
              type="button"
              onClick={acknowledge}
              className="min-h-14 rounded-xl border-2 border-[#0E2A45] px-4 py-3 font-bold text-[#0E2A45] hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0E2A45]"
            >
              Entendi, continuar no site
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
