import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ComingSoon from "@/components/ComingSoon";
import CtaBand from "@/components/CtaBand";

export const metadata: Metadata = { title: "Galería de videos" };

export default function VideoGallery() {
  return (
    <>
      <PageHero
        title="Galería de videos"
        eyebrow="Galería"
        lead="Actividades, actos y celebraciones de nuestro colegio durante el año escolar."
        image="/images/feria-costumbrista-ipsa.jpg"
        crumbs={[{ label: "Galería" }, { label: "Videos" }]}
      />
      <ComingSoon
        title="Estamos renovando nuestra galería de videos"
        text="Estamos reuniendo los registros audiovisuales de las distintas actividades del Instituto del Puerto. Muy pronto podrás verlos aquí."
        icon="video"
      />
      <CtaBand />
    </>
  );
}
