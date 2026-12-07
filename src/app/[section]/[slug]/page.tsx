import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import Prose from "@/components/Prose";
import DocumentList from "@/components/DocumentList";
import CtaBand from "@/components/CtaBand";
import CentroEstudiantes from "@/components/CentroEstudiantes";
import Icon from "@/components/Icon";
import { SECTION_EYEBROW, SECTION_HERO, SECTION_LABELS, SITE, getPage, pages, siblings } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return pages.map((p) => ({ section: p.section, slug: p.slug }));
}

type Props = { params: Promise<{ section: string; slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { section, slug } = await params;
  const page = getPage(section, slug);
  return { title: page?.title ?? "Instituto del Puerto" };
}

export default async function InnerPage({ params }: Props) {
  const { section, slug } = await params;
  const page = getPage(section, slug);
  if (!page) notFound();

  if (section === "centros" && slug.startsWith("5-")) return <CentroEstudiantes />;

  const sectionLabel = SECTION_LABELS[section];
  const side = section === "seccion" ? [] : siblings(section);
  const firstHref = side[0]?.href;

  return (
    <>
      <PageHero
        title={page.title}
        eyebrow={SECTION_EYEBROW[section]}
        image={SECTION_HERO[section]}
        crumbs={[{ label: sectionLabel, href: firstHref }, { label: page.title }]}
      />
      <div className="mx-auto grid max-w-[1240px] gap-12 px-5 py-14 sm:px-6 lg:grid-cols-[280px_1fr] lg:py-20">
        {side.length > 0 && (
          <aside className="order-2 lg:order-1">
            <nav aria-label={sectionLabel} className="rounded-[22px] border border-slate-200 bg-white p-3 lg:sticky lg:top-28">
              <p className="px-3 pb-2 pt-3 text-[10px] font-extrabold uppercase tracking-[.16em] text-brand-700">{sectionLabel}</p>
              <ul className="grid gap-0.5">
                {side.map((s) => (
                  <li key={s.slug}>
                    <Link
                      href={s.href}
                      aria-current={s.slug === slug ? "page" : undefined}
                      className="block rounded-xl px-3 py-2.5 text-[13px] font-semibold text-ink-soft hover:bg-brand-50 hover:text-brand-700 aria-[current=page]:bg-brand-800 aria-[current=page]:text-white"
                    >
                      {s.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>
        )}
        <article className={`order-1 min-w-0 lg:order-2 ${side.length ? "" : "lg:col-span-2 lg:mx-auto lg:max-w-[860px]"}`}>
          {page.error || !page.html.trim() ? (
            <div className="rounded-[24px] border border-slate-200 bg-white p-8 sm:p-12">
              <p className="eyebrow">Contenido en actualización</p>
              <h2 className="section-title">Estamos preparando esta página</h2>
              <p className="mt-5 max-w-xl text-[15px] leading-7 text-ink-mute">
                La información de «{page.title}» aún no está disponible en el sitio. Si la necesitas, contáctanos y te la haremos llegar.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href="/contacto" className="btn btn-blue">Contactar <Icon name="arrow" className="size-4" /></Link>
                <a href={`mailto:${SITE.email}`} className="btn border border-slate-300 text-brand-700">{SITE.email}</a>
              </div>
            </div>
          ) : (
            <>
              <div className="rounded-[24px] border border-slate-200 bg-white p-6 sm:p-10">
                <Prose html={page.html} />
              </div>
              <DocumentList docs={page.documents} />
            </>
          )}
        </article>
      </div>
      <CtaBand />
    </>
  );
}
