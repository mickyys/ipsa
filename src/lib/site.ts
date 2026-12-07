import navData from "@/content/nav.json";
import pagesData from "@/content/pages.json";
import postsData from "@/content/posts.json";
import bannersData from "@/content/banners.json";

export const SITE = {
  name: "Instituto del Puerto",
  tagline: "Escolapios · San Antonio",
  url: "https://institutodelpuerto.cl",
  address: "Av. Baquedano 851, San Antonio, Chile",
  phones: [
    { label: "+56 9 9437 1814", href: "tel:+56994371814" },
    { label: "(35) 228 3039", href: "tel:+56352283039" },
    { label: "(35) 228 3032", href: "tel:+56352283032" },
  ],
  email: "direccionipsa@escolapios.cl",
  studentCenterEmail: "centroalumnosipsa@escolapios.cl",
  intranet: "https://institutodelpuerto-sanantonio.educamos.com/",
  social: [
    { label: "Instagram del Instituto del Puerto", short: "@institutodelpuerto", href: "https://www.instagram.com/institutodelpuerto/", icon: "instagram" },
    { label: "Instagram de la Biblioteca IPSA", short: "@bibliotecaipsa", href: "https://www.instagram.com/bibliotecaipsa/", icon: "instagram" },
  ],
};

export type Doc = { title: string; href: string; type: string };
export type Page = {
  section: string;
  slug: string;
  id: number;
  title: string;
  error: boolean;
  html: string;
  documents: Doc[];
};
export type Post = {
  slug: string;
  title: string;
  date: string | null;
  year: number | null;
  cover: string | null;
  excerpt: string;
  html: string;
  documents: Doc[];
};
export type NavItem = { label: string; children: { label: string; href: string }[] };

export const nav = navData as NavItem[];
export const pages = pagesData as Page[];
export const posts = postsData as Post[];
export const banners = bannersData as string[];

export const SECTION_LABELS: Record<string, string> = {
  nosotros: "Nosotros",
  directivos: "Directivos",
  departamentos: "Departamentos",
  reglamentos: "Reglamentos y documentos",
  centros: "Centros",
  seccion: "Sección",
};

export const SECTION_HERO: Record<string, string> = {
  nosotros: "/images/comunidad-ipsa.jpg",
  directivos: "/images/semana-colegio-ipsa.jpg",
  departamentos: "/images/banda-ipsa.jpg",
  reglamentos: "/images/licenciatura-ipsa.jpg",
  centros: "/images/centro-hero.jpeg",
  seccion: "/images/feria-costumbrista-ipsa.jpg",
};

export const SECTION_EYEBROW: Record<string, string> = {
  nosotros: "Nuestra comunidad",
  directivos: "Equipo de gestión",
  departamentos: "Vida académica",
  reglamentos: "Información oficial",
  centros: "Participación",
  seccion: "Instituto del Puerto",
};

export function getPage(section: string, slug: string) {
  return pages.find((p) => p.section === section && p.slug === slug);
}

export function siblings(section: string) {
  const order = nav.flatMap((n) => n.children.map((c) => c.href)).filter((h) => h.startsWith(`/${section}/`));
  const rank = (slug: string) => {
    const i = order.indexOf(`/${section}/${slug}`);
    return i < 0 ? 999 : i;
  };
  return pages
    .filter((p) => p.section === section)
    .sort((a, b) => rank(a.slug) - rank(b.slug) || a.id - b.id)
    .map((p) => ({ label: p.title, href: `/${p.section}/${p.slug}`, slug: p.slug }));
}

const MONTHS = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
export function formatDate(iso: string | null) {
  if (!iso) return "";
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS[m - 1]}, ${y}`;
}

