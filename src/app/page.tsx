import Link from "next/link";
import HeroSlider from "@/components/HeroSlider";
import NewsCard from "@/components/NewsCard";
import CtaBand from "@/components/CtaBand";
import Icon from "@/components/Icon";
import { banners, posts } from "@/lib/site";

const quick = [
  ["cap", "Admisión y matrícula", "Sistema de Admisión Escolar y calendario vigente.", "/reglamentos/88-admision"],
  ["book", "Proyecto Educativo", "Nuestra identidad escolapia y propuesta formativa.", "/nosotros/72-pei"],
  ["file", "Reglamentos", "RIE, protocolos, planes y documentos oficiales.", "/reglamentos/4-reglamento-interno-escolar-rie-"],
  ["calendar", "Novedades", "Comunicados, calendarios y vida escolar.", "/novedades"],
];

const links = [
  ["Demre", "http://www.demre.cl"],
  ["Educar Chile", "http://www.educarchile.cl"],
  ["Mineduc", "http://www.mineduc.cl"],
  ["Padres Escolapios", "https://www.escolapios.cl"],
  ["Biblioteca Escolar", "http://www.bibliotecaescolar.cl"],
  ["Aprendo Libre", "http://www.aprendolibre.cl"],
  ["Puntaje Nacional", "http://www.puntajenacional.cl"],
  ["Aprendo en Línea", "http://www.aprendoenlinea.mineduc.cl"],
  ["Biblioteca Digital Escolar", "http://bdescolar.mineduc.cl"],
];

export default function Home() {
  const featured = posts.filter((p) => p.cover).slice(0, 6);
  const heroImages = banners.filter((b) => b.endsWith(".jpg")).slice(0, 6);
  const latest = posts[0];

  return (
    <>
      <section className="relative isolate overflow-hidden bg-[#062e67]">
        <HeroSlider images={heroImages} />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(4,30,67,.95)_0%,rgba(5,46,101,.8)_50%,rgba(5,46,101,.35)_100%)]" />
        <div className="mx-auto grid max-w-[1240px] items-end gap-10 px-5 py-20 sm:px-6 lg:grid-cols-[1fr_380px] lg:py-32">
          <div className="max-w-[760px] text-white">
            <p className="mb-4 text-[11px] font-extrabold uppercase tracking-[.2em] text-[#ffd044]">Escolapios · San Antonio</p>
            <h1 className="font-heading text-[52px] font-semibold leading-[.98] tracking-[-.035em] sm:text-[68px] lg:text-[84px]">
              Educar con amor,<span className="block">formar con sentido</span>
            </h1>
            <p className="mt-6 max-w-[620px] text-[16px] leading-7 text-blue-50/85 sm:text-[18px]">
              Fundación Educacional Colegio Instituto del Puerto: una comunidad al servicio de la provincia de San Antonio, inspirada en San José de Calasanz.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/reglamentos/88-admision" className="btn btn-gold">Proceso de admisión <Icon name="arrow" className="size-4" /></Link>
              <Link href="/nosotros/71-nuestra-historia" className="btn btn-ghost">Conoce nuestra historia</Link>
            </div>
          </div>
          {latest && (
            <Link href={`/novedades/${latest.slug}`} className="group hidden rounded-[24px] bg-white p-6 shadow-2xl lg:block">
              <p className="text-[9px] font-extrabold uppercase tracking-[.16em] text-crimson">Último comunicado</p>
              <h2 className="mt-3 font-heading text-[26px] font-semibold leading-[1.1] text-title group-hover:text-brand-700">{latest.title}</h2>
              <span className="mt-5 inline-flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[.1em] text-brand-700">
                Leer más <Icon name="arrow" className="size-4" />
              </span>
            </Link>
          )}
        </div>
      </section>

      <section className="relative z-10 mx-auto -mt-10 max-w-[1240px] px-5 sm:px-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {quick.map(([icon, title, text, href]) => (
            <Link key={title} href={href} className="group rounded-[22px] border border-slate-200 bg-white p-6 shadow-lg shadow-brand-900/5 transition hover:-translate-y-1 hover:shadow-xl">
              <span className="flex size-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-700 transition group-hover:bg-gold group-hover:text-ink">
                <Icon name={icon} />
              </span>
              <h2 className="mt-4 text-[15px] font-extrabold">{title}</h2>
              <p className="mt-1.5 text-[12px] leading-5 text-ink-mute">{text}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1240px] px-5 py-20 sm:px-6 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-[.9fr_1.1fr] lg:gap-20">
          <div className="relative">
            <div className="overflow-hidden rounded-[28px]">
              <img src="/images/comunidad-ipsa.jpg" alt="Comunidad del Instituto del Puerto" className="aspect-[4/3] w-full object-cover" />
            </div>
            <div className="absolute -bottom-6 right-4 rounded-2xl bg-gold px-6 py-5 shadow-xl">
              <strong className="font-heading text-[32px] leading-none">+95</strong>
              <span className="mt-1 block text-[9px] font-extrabold uppercase tracking-[.15em] text-[#795600]">Años de historia</span>
            </div>
          </div>
          <div>
            <p className="eyebrow">Bienvenidos</p>
            <h2 className="section-title">Una comunidad que educa al servicio de San Antonio</h2>
            <p className="mt-7 text-[16px] leading-8 text-ink-soft">
              Damos una afectuosa bienvenida al colegio Instituto del Puerto y agradecemos su tiempo y motivación por querer saber algo más de esta institución que está al servicio de la provincia de San Antonio.
            </p>
            <p className="mt-4 text-[15px] leading-7 text-ink-mute">
              El objetivo de este portal es entregarles información útil y actual sobre el acontecer del IPSA, además de que puedan saber quiénes somos, qué hacemos y cómo lo hacemos.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/nosotros/1-mision-y-vision" className="btn btn-blue">Misión y visión</Link>
              <Link href="/directivos/2-equipo-directivo" className="btn border border-slate-300 text-brand-700">Equipo directivo</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white py-14">
        <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-center gap-x-14 gap-y-8 px-5 sm:px-6">
          <img src="/userfiles/images/logo_SNCAE_azul.webp" alt="SNCAE" className="h-20 w-auto" loading="lazy" />
          <img src="/userfiles/images/images/LOGO%20MCAL%202526%20ESP.webp" alt="Reconocimiento MCAL" className="h-16 w-auto" loading="lazy" />
          <a href="https://www.sistemadeadmisionescolar.cl/" target="_blank" rel="noopener noreferrer">
            <img src="/userfiles/images/images/Logo%20admisi%C3%B3n%20Escolar.webp" alt="Sistema de Admisión Escolar" className="h-16 w-auto" loading="lazy" />
          </a>
        </div>
      </section>

      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-6">
          <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">Actualidad</p>
              <h2 className="section-title">Novedades del colegio</h2>
            </div>
            <Link href="/novedades" className="inline-flex items-center gap-2 text-[12px] font-extrabold text-brand-700">
              Ver todas <Icon name="arrow" className="size-4" />
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((p) => <NewsCard key={p.slug} post={p} />)}
          </div>
        </div>
      </section>

      <section className="bg-brand-50 py-20">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-6">
          <p className="eyebrow">Recursos</p>
          <h2 className="section-title">Sitios de interés</h2>
          <ul className="mt-8 flex flex-wrap gap-3">
            {links.map(([label, href]) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 text-[13px] font-bold text-brand-700 transition hover:border-brand-700 hover:shadow-md">
                  {label} <Icon name="external" className="size-3.5" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand eyebrow="¿Quieres conocernos?" title="Conversemos sobre tu familia y nuestro proyecto" label="Contáctanos" />
    </>
  );
}
