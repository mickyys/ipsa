import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import NewsBrowser from "@/components/NewsBrowser";
import { posts } from "@/lib/site";

export const metadata: Metadata = { title: "Novedades" };

export default function NewsPage() {
  return (
    <>
      <PageHero
        title="Novedades"
        eyebrow="Actualidad IPSA"
        lead="Comunicados, celebraciones, calendarios de matrícula y toda la vida de nuestra comunidad."
        image="/images/semana-colegio-ipsa.jpg"
        crumbs={[{ label: "Novedades" }]}
      />
      <NewsBrowser posts={posts.map(({ html: _h, ...rest }) => rest)} />
      <CtaBand />
    </>
  );
}
