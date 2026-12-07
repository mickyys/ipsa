import Icon from "./Icon";
import type { Doc } from "@/lib/site";

export default function DocumentList({ docs, title = "Documentos" }: { docs: Doc[]; title?: string }) {
  if (!docs.length) return null;
  return (
    <section aria-labelledby="docs" className="mt-12 rounded-[24px] bg-brand-800 p-7 text-white sm:p-9">
      <p className="text-[10px] font-extrabold uppercase tracking-[.17em] text-[#ffd044]">Descargas</p>
      <h2 id="docs" className="mt-2 font-heading text-[30px] font-semibold">{title}</h2>
      <ul className="mt-6 grid gap-3">
        {docs.map((d) => (
          <li key={d.href}>
            <a href={d.href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 rounded-2xl bg-white/10 px-5 py-4 transition hover:bg-white/20">
              <Icon name="file" className="size-5 shrink-0 text-[#ffd044]" />
              <span className="flex-1 text-[14px] font-semibold">{d.title}</span>
              <span className="rounded-full bg-gold px-2.5 py-1 text-[10px] font-extrabold text-ink">{d.type}</span>
              <Icon name="download" className="size-4 shrink-0" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
