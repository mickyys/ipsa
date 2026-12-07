import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ComingSoon from "@/components/ComingSoon";
import CtaBand from "@/components/CtaBand";

export const metadata: Metadata = { title: "Galería de imágenes" };

export default function ImageGallery() {
  return (
    <>
      <PageHero
        title="Galería de imágenes"
        eyebrow="Galería"
        lead="Momentos de la vida escolar: celebraciones, actos, ferias y encuentros de nuestra comunidad."
        image="/images/semana-colegio-ipsa.jpg"
        crumbs={[{ label: "Galería" }, { label: "Imágenes" }]}
      />
      <ComingSoon
        title="Estamos renovando nuestra galería de imágenes"
        text="Estamos preparando un nuevo álbum con los mejores momentos del Instituto del Puerto. Muy pronto podrás recorrer aquí las fotos de actos, celebraciones y actividades de nuestra comunidad."
      />
      <CtaBand />
    </>
  );
}
