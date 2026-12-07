"use client";

import { useState } from "react";
import { SITE } from "@/lib/site";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = `${f.get("mensaje")}\n\n—\n${f.get("nombre")}\n${f.get("email")}\n${f.get("telefono") || ""}`;
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent("Contacto desde el sitio web")}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  const field = "mt-2 w-full rounded-2xl border border-slate-200 bg-white px-5 py-3.5 text-[14px] outline-none transition focus:border-brand-700 focus:ring-4 focus:ring-brand-700/10";
  return (
    <form onSubmit={onSubmit} className="grid gap-5 rounded-[24px] border border-slate-200 bg-white p-6 sm:p-9">
      <label className="text-[12px] font-extrabold">
        Nombre completo
        <input name="nombre" required autoComplete="name" className={field} />
      </label>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-[12px] font-extrabold">
          Correo electrónico
          <input name="email" type="email" required autoComplete="email" className={field} />
        </label>
        <label className="text-[12px] font-extrabold">
          Teléfono (opcional)
          <input name="telefono" type="tel" autoComplete="tel" className={field} />
        </label>
      </div>
      <label className="text-[12px] font-extrabold">
        Mensaje
        <textarea name="mensaje" required rows={6} className={field} />
      </label>
      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" className="btn btn-blue">Enviar mensaje</button>
        {sent && (
          <p role="status" className="text-[12px] text-ink-mute">
            Se abrió tu programa de correo. Si no ocurrió, escribe a <a className="font-bold text-brand-700" href={`mailto:${SITE.email}`}>{SITE.email}</a>.
          </p>
        )}
      </div>
    </form>
  );
}
