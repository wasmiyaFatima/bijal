"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Lang } from "@/lib/copy";

/* Sends a form to /api/form (Resend) and shows the result in place. The fields are passed in as children. */

const msg: Record<Lang, { sending: string; ok: Record<"contact" | "newsletter", string>; error: string; email: string }> = {
  en: {
    sending: "Sending…",
    ok: { contact: "Thank you. Your message has reached the BIJAL secretariat, and we will reply by email.", newsletter: "Thank you. You are on the list for BIJAL news." },
    error: "Sorry, the message could not be sent. Please try again in a moment, or reach us on WhatsApp.",
    email: "Please enter a valid email address.",
  },
  fr: {
    sending: "Envoi…",
    ok: { contact: "Merci. Votre message est bien parvenu au secrétariat de BIJAL ; nous vous répondrons par e-mail.", newsletter: "Merci. Vous recevrez les actualités de BIJAL." },
    error: "Désolé, le message n’a pas pu être envoyé. Réessayez dans un instant ou écrivez-nous sur WhatsApp.",
    email: "Veuillez saisir une adresse e-mail valide.",
  },
  ja: {
    sending: "送信中…",
    ok: { contact: "ありがとうございます。メッセージはBIJAL事務局に届きました。メールにてご返信いたします。", newsletter: "ありがとうございます。BIJALニュースの配信リストに登録されました。" },
    error: "申し訳ありません。送信できませんでした。しばらくしてから再度お試しいただくか、WhatsAppでご連絡ください。",
    email: "有効なメールアドレスを入力してください。",
  },
};

export function SiteForm({ kind, lang, className, children }: { kind: "contact" | "newsletter"; lang: Lang; className: string; children: ReactNode }) {
  const [state, setState] = useState<"idle" | "sending" | "ok" | "error" | "email">("idle");
  const started = useRef(0);
  useEffect(() => { started.current = Date.now(); }, []);
  const M = msg[lang];

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state === "sending") return;
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setState("sending");
    try {
      const res = await fetch("/api/form/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, kind, lang, t: started.current }),
      });
      const out = await res.json().catch(() => ({}));
      if (res.ok && out.ok) { form.reset(); setState("ok"); }
      else setState(out.error === "invalid_email" ? "email" : "error");
    } catch {
      setState("error");
    }
  }

  return (
    <form className={className} onSubmit={onSubmit} aria-busy={state === "sending"}>
      {children}
      {/* left empty by people; bots fill it */}
      <div className="hp" aria-hidden="true">
        <label htmlFor={`${kind}-website`}>Website</label>
        <input id={`${kind}-website`} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <p className={`form__status${state === "ok" ? " is-ok" : state === "error" || state === "email" ? " is-error" : ""}`} role="status" aria-live="polite">
        {state === "sending" ? M.sending : state === "ok" ? M.ok[kind] : state === "error" ? M.error : state === "email" ? M.email : ""}
      </p>
    </form>
  );
}
