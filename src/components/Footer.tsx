import Link from "next/link";
import Icon from "./Icon";
import SocialLinks from "./SocialLinks";
import { SITE, nav } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-brand-900 text-white">
      <div className="mx-auto grid max-w-[1240px] gap-12 px-5 py-16 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.3fr_.8fr_.9fr]">
        <div>
          <div className="flex items-center gap-4">
            <div className="rounded-xl bg-white p-2">
              <img src="/images/logo-ipsa.png" alt="" className="h-16 w-auto" />
            </div>
            <div>
              <p className="font-heading text-xl font-semibold">{SITE.name}</p>
              <p className="mt-1 text-[10px] font-bold uppercase tracking-[.15em] text-blue-200">{SITE.tagline}</p>
            </div>
          </div>
          <p className="mt-6 max-w-md text-[13px] leading-6 text-blue-100/75">
            Una comunidad educativa al servicio de niños, niñas y jóvenes, inspirada en el legado de San José de Calasanz.
          </p>
          <SocialLinks showHandle className="mt-6 flex-wrap" />
          <p className="mt-5 max-w-md border-l-2 border-gold pl-4 text-[12px] italic leading-6 text-blue-100/70">
            “El rol educativo es tan importante, que requiere educadores dotados de inmenso amor, paciencia y otros valores”. S.J.C.
          </p>
        </div>
        <div>
          <h3 className="text-[11px] font-extrabold uppercase tracking-[.16em] text-[#ffd044]">Explora</h3>
          <div className="mt-5 grid gap-3 text-[13px] font-semibold text-blue-100/80">
            {nav
              .filter((n) => n.children.length && n.label !== "Galería")
              .map((n) => (
                <Link key={n.label} href={n.children[0].href} className="hover:text-white">
                  {n.label}
                </Link>
              ))}
            <Link href="/novedades" className="hover:text-white">Novedades</Link>
            <Link href="/galeria-imagen" className="hover:text-white">Galería</Link>
            <Link href="/contacto" className="hover:text-white">Contacto</Link>
          </div>
        </div>
        <div>
          <h3 className="text-[11px] font-extrabold uppercase tracking-[.16em] text-[#ffd044]">Contacto</h3>
          <div className="mt-5 grid gap-4 text-[12px] leading-5 text-blue-100/80">
            <p className="flex gap-3">
              <Icon name="map" className="size-4 shrink-0 text-[#ffd044]" />
              <span>Av. Baquedano 851<br />San Antonio, Chile</span>
            </p>
            <div className="flex gap-3">
              <Icon name="phone" className="size-4 shrink-0 text-[#ffd044]" />
              <div className="grid gap-1">
                {SITE.phones.map((p) => (
                  <a key={p.href} href={p.href} className="hover:text-white">{p.label}</a>
                ))}
              </div>
            </div>
            <a href={`mailto:${SITE.email}`} className="flex gap-3 hover:text-white">
              <Icon name="mail" className="size-4 shrink-0 text-[#ffd044]" /> {SITE.email}
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1240px] flex-wrap justify-between gap-2 px-5 py-5 text-[11px] text-blue-200/70 sm:px-6">
          <p>© {new Date().getFullYear()} Fundación Educacional Colegio Instituto del Puerto.</p>
          <p>Escuelas Pías · San Antonio, Chile</p>
        </div>
      </div>
    </footer>
  );
}
