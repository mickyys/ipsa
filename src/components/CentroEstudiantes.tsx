import Link from "next/link";
import Icon from "./Icon";
import CtaBand from "./CtaBand";
import { SITE, posts } from "@/lib/site";

const team = [
  ["Tomás Ahumada Silva", "II° Medio A", "Vicepresidente"],
  ["Juan José Vásquez Calderón", "III° Medio A", "Secretario de actas"],
  ["Javiera Castro Quinteros", "II° Medio A", "Secretaria general"],
  ["Sofía Vega Ampuero", "III° Medio B", "Tesorera"],
  ["Agustín Vargas Cerda", "IV° Medio A", "Actividades extraprogramáticas"],
];

const news = [
  ["/images/centro-dia-mujer.jpg", "17 marzo, 2026", "Las raíces que nos sostienen", "Una jornada de unidad, reconocimiento y participación en el Día Internacional de la Mujer.", "dia-de-la-mujer"],
  ["/images/centro-cambio-mando.jpg", "25 noviembre, 2025", "Cambio de mando del Centro de Estudiantes", "La nueva directiva recibió la piocha institucional, símbolo de compromiso y continuidad.", "cambio-de-mando"],
  ["/images/centro-elecciones.jpg", "6 noviembre, 2025", "Resultados de las elecciones IPSA", "La comunidad estudiantil participó activamente en una nueva jornada democrática.", "resultados-elecciones"],
];

const tabs = [
  ["Presentación", "#presentacion"],
  ["Directiva 2026", "#directiva"],
  ["Asesores", "#asesores"],
  ["Documentos", "#documentos"],
  ["Actualidad", "#actualidad"],
];

const postHref = (key: string) => {
  const p = posts.find((x) => x.slug.includes(key));
  return p ? `/novedades/${p.slug}` : "/novedades";
};

export default function CentroEstudiantes() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-[#062e67]">
        <img src="/images/centro-hero.jpeg" alt="Comunidad estudiantil reunida en el patio central" className="absolute inset-0 -z-20 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(4,30,67,.97)_0%,rgba(5,46,101,.88)_48%,rgba(5,46,101,.45)_100%)]" />
        <div className="mx-auto max-w-[1240px] px-5 py-16 sm:px-6 lg:py-24">
          <nav aria-label="Migas de pan" className="flex items-center gap-2 text-[11px] font-bold text-blue-200/85">
            <Link href="/" className="hover:text-white">Inicio</Link>
            <Icon name="chevron" className="size-3.5" />
            <Link href="/centros/5-centro-de-estudiantes" className="hover:text-white">Centros</Link>
            <Icon name="chevron" className="size-3.5" />
            <span className="text-[#ffd044]">Centro de Estudiantes</span>
          </nav>
          <div className="mt-12 grid items-end gap-8 lg:grid-cols-[1fr_auto]">
            <div className="max-w-[760px] text-white">
              <p className="mb-4 text-[11px] font-extrabold uppercase tracking-[.2em] text-[#ffd044]">Representación estudiantil</p>
              <h1 className="font-heading text-[52px] font-semibold leading-[.98] tracking-[-.035em] sm:text-[68px] lg:text-[78px]">
                Centro de<span className="block">Estudiantes</span>
              </h1>
              <p className="mt-6 max-w-[650px] text-[16px] leading-7 text-blue-50/80 sm:text-[18px]">
                La voz de los estudiantes y un espacio de participación, liderazgo y vida democrática.
              </p>
            </div>
            <div className="hidden rounded-[24px] bg-white p-4 shadow-2xl lg:block">
              <img src="/images/centro-insignia.png" alt="Insignia Centro de Estudiantes" className="size-32 object-contain" />
            </div>
          </div>
        </div>
      </section>

      <div className="sticky top-[82px] z-40 border-b border-slate-200 bg-white">
        <nav aria-label="En esta página" className="mx-auto flex max-w-[1240px] gap-7 overflow-x-auto px-5 sm:px-6">
          {tabs.map(([label, href], i) => (
            <a key={label} href={href} className={`shrink-0 border-b-2 py-4 text-[12px] font-extrabold hover:text-brand-700 ${i === 0 ? "border-gold-deep text-brand-700" : "border-transparent text-ink-mute"}`}>
              {label}
            </a>
          ))}
        </nav>
      </div>

      <section id="presentacion" className="mx-auto max-w-[1240px] scroll-mt-36 px-5 py-20 sm:px-6 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-[.9fr_1.1fr] lg:gap-20">
          <div className="relative">
            <div className="overflow-hidden rounded-[28px]">
              <img src="/images/centro-equipo.jpg" alt="Integrantes del Centro de Estudiantes 2026" className="aspect-[4/3] w-full object-cover" />
            </div>
            <div className="absolute -bottom-6 right-4 rounded-2xl bg-gold px-6 py-5 shadow-xl">
              <strong className="font-heading text-[32px] leading-none">2026</strong>
              <span className="mt-1 block text-[9px] font-extrabold uppercase tracking-[.15em] text-[#795600]">Directiva vigente</span>
            </div>
          </div>
          <div>
            <p className="eyebrow">Quiénes somos</p>
            <h2 className="section-title">Liderazgo que nace de los estudiantes</h2>
            <p className="mt-7 text-[16px] leading-8 text-ink-soft">
              Somos un grupo de estudiantes que lidera actividades y representa las inquietudes de sus compañeros y compañeras, siempre en sintonía con los propósitos del Instituto del Puerto.
            </p>
            <p className="mt-4 text-[15px] leading-7 text-ink-mute">
              Trabajamos desde una propuesta creativa y responsable para cultivar el pensamiento reflexivo, el juicio crítico y la voluntad de acción.
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {[
                ["voice", "Representar", "La voz estudiantil"],
                ["vote", "Participar", "Vida democrática"],
                ["users", "Construir", "En comunidad"],
              ].map(([icon, title, text]) => (
                <div key={title} className="rounded-2xl bg-brand-50 p-4">
                  <Icon name={icon} className="size-5 text-brand-700" />
                  <strong className="mt-3 block text-[12px]">{title}</strong>
                  <span className="mt-1 block text-[11px] text-ink-mute">{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="directiva" className="scroll-mt-36 bg-brand-50 py-20 lg:py-24">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-6">
          <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">Representantes</p>
              <h2 className="section-title">Directiva estudiantil 2026</h2>
            </div>
            <p className="max-w-sm text-[13px] leading-6 text-ink-mute">Un equipo elegido para representar, escuchar y acompañar a la comunidad estudiantil.</p>
          </div>
          <div className="grid gap-5 lg:grid-cols-[1.05fr_1.95fr]">
            <article className="relative min-h-[430px] overflow-hidden rounded-[26px] bg-brand-800">
              <img src="/images/florencia-lotito.jpeg" alt="Florencia Lotito Carvacho" className="absolute inset-0 h-full w-full object-cover object-top" />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-950 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-7 text-white">
                <span className="rounded-full bg-gold px-3 py-1.5 text-[9px] font-extrabold uppercase tracking-[.14em] text-[#473400]">Presidenta</span>
                <h3 className="mt-4 font-heading text-[30px] font-semibold leading-none">Florencia Lotito Carvacho</h3>
                <p className="mt-2 text-[11px] font-bold uppercase tracking-[.12em] text-blue-200">IV° Medio B</p>
              </div>
            </article>
            <div className="grid gap-3 sm:grid-cols-2">
              {team.map(([name, course, role]) => (
                <article key={name} className="flex min-h-[126px] items-center gap-4 rounded-[20px] border border-slate-200 bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-lg">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-brand-700 font-heading text-xl text-white">
                    {name.split(" ").slice(0, 2).map((w) => w[0]).join("")}
                  </div>
                  <div>
                    <p className="text-[9px] font-extrabold uppercase tracking-[.14em] text-brand-700">{role}</p>
                    <h3 className="mt-1 text-[14px] font-extrabold">{name}</h3>
                    <p className="mt-1 text-[11px] text-ink-mute">{course}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="asesores" className="mx-auto max-w-[1240px] scroll-mt-36 px-5 py-20 sm:px-6 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[.65fr_1.35fr] lg:items-center">
          <div>
            <p className="eyebrow">Acompañamiento</p>
            <h2 className="section-title">Asesores del Centro de Estudiantes</h2>
            <p className="mt-5 text-[14px] leading-7 text-ink-mute">Docentes que orientan el trabajo de la directiva y acompañan sus iniciativas durante el año.</p>
            <a href={`mailto:${SITE.studentCenterEmail}`} className="mt-7 inline-flex items-center gap-2 text-[12px] font-extrabold text-brand-700">
              <Icon name="mail" className="size-4" /> Escríbenos
            </a>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {[
              ["José Ríos Marambio", "/images/jose-rios.jpg"],
              ["Claudia Ortega Castro", "/images/claudia-ortega.jpg"],
            ].map(([name, image]) => (
              <article key={name} className="flex items-center gap-5 rounded-[22px] border border-slate-200 bg-white p-4 shadow-sm">
                <img src={image} alt={name} className="size-24 rounded-2xl object-cover object-top" />
                <div>
                  <p className="text-[9px] font-extrabold uppercase tracking-[.14em] text-crimson">Docente asesor</p>
                  <h3 className="mt-2 font-heading text-[23px] font-semibold leading-6 text-title">{name}</h3>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="documentos" className="scroll-mt-36 px-5 pb-20 sm:px-6 lg:pb-24">
        <div className="relative mx-auto max-w-[1240px] overflow-hidden rounded-[28px] bg-brand-800 px-7 py-10 text-white sm:px-12 lg:flex lg:items-center lg:justify-between">
          <div className="absolute -right-16 -top-32 size-80 rounded-full border-[54px] border-white/5" />
          <div className="relative max-w-2xl">
            <p className="text-[10px] font-extrabold uppercase tracking-[.17em] text-[#ffd044]">Documento oficial</p>
            <h2 className="mt-3 font-heading text-[34px] font-semibold sm:text-[42px]">Estatuto del Centro de Estudiantes</h2>
            <p className="mt-3 text-[13px] leading-6 text-blue-100/75">Conoce los principios, responsabilidades y mecanismos de participación que guían nuestra organización.</p>
          </div>
          <a href="/userfiles/files/Estatuto%20del%20Centro%20de%20Alumnos%20(1).pdf" target="_blank" rel="noopener noreferrer" className="btn btn-gold relative mt-7 lg:mt-0">
            <Icon name="download" className="size-[18px]" /> Descargar estatuto
          </a>
        </div>
      </section>

      <section id="actualidad" className="scroll-mt-36 border-t border-slate-200 bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-6">
          <div className="mb-10">
            <p className="eyebrow">Participación en acción</p>
            <h2 className="section-title">Actualidad estudiantil</h2>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {news.map(([image, date, title, text, key]) => (
              <article key={title} className="group overflow-hidden rounded-[22px] border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-xl">
                <div className="h-[210px] overflow-hidden bg-slate-100">
                  <img src={image} alt="" loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]" />
                </div>
                <div className="p-6">
                  <p className="text-[9px] font-extrabold uppercase tracking-[.13em] text-crimson">{date}</p>
                  <h3 className="mt-3 font-heading text-[24px] font-semibold leading-[1.15] text-title">{title}</h3>
                  <p className="mt-3 text-[13px] leading-6 text-ink-mute">{text}</p>
                  <Link href={postHref(key)} className="mt-5 inline-flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[.1em] text-brand-700">
                    Leer noticia <Icon name="arrow" className="size-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand eyebrow="¿Tienes una idea?" title="Tu opinión también construye comunidad" label="Contactar a la directiva" href={`mailto:${SITE.studentCenterEmail}`} />
    </>
  );
}
