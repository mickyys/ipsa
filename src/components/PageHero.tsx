import Link from "next/link";
import Icon from "./Icon";

export type Crumb = { label: string; href?: string };

export default function PageHero({
  title,
  eyebrow,
  lead,
  image,
  crumbs,
  children,
}: {
  title: string;
  eyebrow?: string;
  lead?: string;
  image: string;
  crumbs: Crumb[];
  children?: React.ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-[#062e67]">
      <img src={image} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(4,30,67,.97)_0%,rgba(5,46,101,.88)_48%,rgba(5,46,101,.5)_100%)]" />
      <div className="mx-auto max-w-[1240px] px-5 py-14 sm:px-6 lg:py-20">
        <nav aria-label="Migas de pan" className="flex flex-wrap items-center gap-2 text-[11px] font-bold text-blue-200/85">
          <Link href="/" className="hover:text-white">Inicio</Link>
          {crumbs.map((c, i) => (
            <span key={c.label} className="flex items-center gap-2">
              <Icon name="chevron" className="size-3.5" />
              {c.href && i < crumbs.length - 1 ? (
                <Link href={c.href} className="hover:text-white">{c.label}</Link>
              ) : (
                <span className="text-[#ffd044]">{c.label}</span>
              )}
            </span>
          ))}
        </nav>
        <div className="mt-10 max-w-[820px] text-white">
          {eyebrow && <p className="mb-4 text-[11px] font-extrabold uppercase tracking-[.2em] text-[#ffd044]">{eyebrow}</p>}
          <h1 className="font-heading text-[40px] font-semibold leading-[1.02] tracking-[-.03em] sm:text-[56px] lg:text-[64px]">{title}</h1>
          {lead && <p className="mt-5 max-w-[650px] text-[16px] leading-7 text-blue-50/80 sm:text-[18px]">{lead}</p>}
          {children}
        </div>
      </div>
    </section>
  );
}
