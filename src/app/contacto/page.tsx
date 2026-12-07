import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import Icon from "@/components/Icon";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "Contacto" };

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Contacto"
        eyebrow="Hablemos"
        lead="Si desea comunicarse con nosotros, complete el formulario o utilice los datos de contacto."
        image="/images/comunidad-ipsa.jpg"
        crumbs={[{ label: "Contacto" }]}
      />
      <section className="mx-auto grid max-w-[1240px] gap-10 px-5 py-14 sm:px-6 lg:grid-cols-[1.4fr_.9fr] lg:py-20">
        <ContactForm />
        <aside className="grid content-start gap-4">
          <div className="rounded-[24px] bg-brand-800 p-8 text-white">
            <h2 className="font-heading text-[28px] font-semibold">Información de contacto</h2>
            <ul className="mt-6 grid gap-5 text-[14px]">
              <li className="flex gap-3"><Icon name="map" className="mt-0.5 size-5 shrink-0 text-[#ffd044]" /> {SITE.address}</li>
              <li className="flex gap-3">
                <Icon name="phone" className="mt-0.5 size-5 shrink-0 text-[#ffd044]" />
                <span className="grid gap-1">{SITE.phones.map((p) => <a key={p.href} href={p.href} className="hover:underline">{p.label}</a>)}</span>
              </li>
              <li className="flex gap-3"><Icon name="mail" className="mt-0.5 size-5 shrink-0 text-[#ffd044]" /><a href={`mailto:${SITE.email}`} className="break-all hover:underline">{SITE.email}</a></li>
            </ul>
          </div>
        </aside>
      </section>
      <section className="mx-auto max-w-[1240px] px-5 pb-20 sm:px-6">
        <iframe
          title="Mapa del Instituto del Puerto"
          src="https://www.google.com/maps?q=Av.+Baquedano+851,+San+Antonio,+Chile&output=embed"
          loading="lazy"
          className="h-[380px] w-full rounded-[24px] border border-slate-200"
        />
      </section>
    </>
  );
}
