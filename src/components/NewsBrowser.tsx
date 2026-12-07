"use client";

import { useMemo, useState } from "react";
import NewsCard from "./NewsCard";
import type { Post } from "@/lib/site";

type Item = Omit<Post, "html">;
const PAGE = 12;

export default function NewsBrowser({ posts }: { posts: Item[] }) {
  const years = useMemo(() => [...new Set(posts.map((p) => p.year).filter((y): y is number => !!y))].sort((a, b) => b - a), [posts]);
  const [year, setYear] = useState<number | "all">("all");
  const [q, setQ] = useState("");
  const [shown, setShown] = useState(PAGE);

  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return posts.filter((p) => (year === "all" || p.year === year) && (!s || p.title.toLowerCase().includes(s) || p.excerpt.toLowerCase().includes(s)));
  }, [posts, year, q]);

  return (
    <section className="mx-auto max-w-[1240px] px-5 py-14 sm:px-6 lg:py-20">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label="Filtrar por año" className="flex flex-wrap gap-2">
          {(["all", ...years] as const).map((y) => (
            <button
              key={y}
              onClick={() => {
                setYear(y);
                setShown(PAGE);
              }}
              aria-pressed={year === y}
              className="rounded-full border border-slate-200 bg-white px-4 py-2 text-[12px] font-extrabold text-ink-soft transition hover:border-brand-700 aria-pressed:border-brand-800 aria-pressed:bg-brand-800 aria-pressed:text-white"
            >
              {y === "all" ? "Todas" : y}
            </button>
          ))}
        </div>
        <label className="relative block lg:w-72">
          <span className="sr-only">Buscar novedades</span>
          <input
            type="search"
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setShown(PAGE);
            }}
            placeholder="Buscar…"
            className="w-full rounded-full border border-slate-200 bg-white px-5 py-3 text-[13px] outline-none focus:border-brand-700"
          />
        </label>
      </div>

      <p className="mt-6 text-[12px] font-semibold text-ink-mute" aria-live="polite">
        {list.length} {list.length === 1 ? "publicación" : "publicaciones"}
      </p>
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {list.slice(0, shown).map((p) => (
          <NewsCard key={p.slug} post={{ ...p, html: "" }} />
        ))}
      </div>
      {list.length === 0 && <p className="py-16 text-center text-ink-mute">No encontramos publicaciones con ese criterio.</p>}
      {shown < list.length && (
        <div className="mt-10 text-center">
          <button onClick={() => setShown(shown + PAGE)} className="btn btn-blue">Ver más publicaciones</button>
        </div>
      )}
    </section>
  );
}
