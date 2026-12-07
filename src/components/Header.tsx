"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Icon from "./Icon";
import SocialLinks from "./SocialLinks";
import { SITE, nav } from "@/lib/site";

const items = [
  ...nav.filter((n) => n.children.length),
  { label: "Novedades", children: [] as { label: string; href: string }[], href: "/novedades" },
];

function hrefOf(item: (typeof items)[number]) {
  return "href" in item && item.href ? item.href : item.children[0]?.href ?? "/";
}

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isActive = (item: (typeof items)[number]) =>
    item.children.length
      ? item.children.some((c) => pathname.startsWith(c.href.split("/").slice(0, 2).join("/")))
      : pathname.startsWith(hrefOf(item));

  return (
    <>
      <div className="hidden bg-[#083d83] text-white lg:block">
        <div className="mx-auto flex h-10 max-w-[1240px] items-center justify-between px-6 text-[12px] font-semibold">
          <div className="flex gap-6">
            <a className="flex items-center gap-2 hover:text-[#ffc928]" href={SITE.phones[1].href}>
              <Icon name="phone" className="size-3.5" /> {SITE.phones[1].label}
            </a>
            <a className="flex items-center gap-2 hover:text-[#ffc928]" href={`mailto:${SITE.email}`}>
              <Icon name="mail" className="size-3.5" /> {SITE.email}
            </a>
          </div>
          <div className="flex items-center gap-6">
            <span>Av. Baquedano 851 · San Antonio</span>
            <Link href="/contacto" className="hover:text-[#ffc928]">Contacto</Link>
            <SocialLinks compact className="gap-5" />
            <a
              className="flex items-center gap-1.5 text-[#ffd044] hover:underline"
              href={SITE.intranet}
              target="_blank"
              rel="noopener noreferrer"
            >
              Acceso comunidad <Icon name="external" className="size-3.5" />
            </a>
          </div>
        </div>
      </div>
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-[82px] max-w-[1240px] items-center justify-between gap-6 px-5 sm:px-6 2xl:max-w-[1440px]">
          <Link href="/" className="flex shrink-0 items-center gap-3.5">
            <img src="/images/logo-ipsa.png" alt="Escudo Instituto del Puerto" className="h-[60px] w-auto" />
            <div className="hidden whitespace-nowrap border-l border-slate-200 pl-3.5 2xl:block">
              <p className="font-heading text-[20px] font-semibold leading-none text-[#07398d]">Instituto del Puerto</p>
              <p className="mt-1 text-[10px] font-extrabold uppercase tracking-[.18em] text-crimson">{SITE.tagline}</p>
            </div>
          </Link>

          <nav aria-label="Principal" className="hidden items-center gap-6 whitespace-nowrap text-[13px] font-bold text-[#263852] xl:flex">
            {items.map((item) => (
              <div key={item.label} className="group relative">
                <Link href={hrefOf(item)} className="nav-link flex items-center gap-1" aria-current={isActive(item)}>
                  {item.label}
                  {item.children.length > 0 && <Icon name="down" className="size-3.5 opacity-60" />}
                </Link>
                {item.children.length > 0 && (
                  <div className="invisible absolute left-1/2 top-full z-50 w-64 -translate-x-1/2 translate-y-1 rounded-2xl border border-slate-200 bg-white p-2 opacity-0 shadow-xl transition group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                    {item.children.map((c) => (
                      <Link
                        key={c.href}
                        href={c.href}
                        className="block rounded-xl px-4 py-2.5 text-[13px] font-semibold text-[#263852] hover:bg-brand-50 hover:text-brand-700"
                      >
                        {c.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2.5">
            <Link href="/reglamentos/88-admision" className="btn btn-blue hidden lg:inline-flex">
              Admisión
            </Link>
            <button
              onClick={() => setOpen(!open)}
              className="flex size-11 items-center justify-center rounded-full bg-brand-100 text-brand-700 xl:hidden"
              aria-label={open ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={open}
            >
              <Icon name={open ? "close" : "menu"} />
            </button>
          </div>
        </div>

        {open && (
          <nav aria-label="Móvil" className="absolute inset-x-0 top-full max-h-[calc(100dvh-82px)] overflow-y-auto border-t bg-white p-5 shadow-xl xl:hidden">
            <div className="grid gap-1 text-sm font-bold">
              {items.map((item) =>
                item.children.length ? (
                  <div key={item.label}>
                    <button
                      className="flex w-full items-center justify-between rounded-xl px-4 py-3 text-left hover:bg-brand-50"
                      onClick={() => setExpanded(expanded === item.label ? null : item.label)}
                      aria-expanded={expanded === item.label}
                    >
                      {item.label}
                      <Icon name="down" className={`size-4 transition ${expanded === item.label ? "rotate-180" : ""}`} />
                    </button>
                    {expanded === item.label && (
                      <div className="mb-2 ml-4 grid border-l-2 border-gold pl-2">
                        {item.children.map((c) => (
                          <Link key={c.href} href={c.href} className="rounded-lg px-3 py-2.5 text-[13px] font-semibold text-ink-soft hover:bg-brand-50">
                            {c.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link key={item.label} href={hrefOf(item)} className="rounded-xl px-4 py-3 hover:bg-brand-50">
                    {item.label}
                  </Link>
                ),
              )}
              <Link href="/contacto" className="rounded-xl px-4 py-3 hover:bg-brand-50">
                Contacto
              </Link>
              <SocialLinks compact className="mt-3 flex-wrap gap-x-6 gap-y-2 px-4 text-[13px] font-semibold text-brand-700" />
              <div className="mt-3 grid gap-2">
                <Link href="/reglamentos/88-admision" className="btn btn-blue justify-center">
                  Admisión
                </Link>
                <a href={SITE.intranet} target="_blank" rel="noopener noreferrer" className="btn justify-center border border-slate-200 text-brand-700">
                  Acceso comunidad
                </a>
              </div>
            </div>
          </nav>
        )}
      </header>
    </>
  );
}
