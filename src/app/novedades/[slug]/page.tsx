import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import Prose from "@/components/Prose";
import DocumentList from "@/components/DocumentList";
import NewsCard from "@/components/NewsCard";
import CtaBand from "@/components/CtaBand";
import Icon from "@/components/Icon";
import { formatDate, posts } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => posts.map((p) => ({ slug: p.slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: post.cover ? { images: [post.cover] } : undefined,
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const i = posts.findIndex((p) => p.slug === slug);
  if (i < 0) notFound();
  const post = posts[i];
  const more = posts.filter((_, k) => k !== i && posts[k].cover).slice(Math.max(0, i - 1), Math.max(0, i - 1) + 3);

  return (
    <>
      <PageHero
        title={post.title}
        eyebrow={formatDate(post.date)}
        image="/images/semana-colegio-ipsa.jpg"
        crumbs={[{ label: "Novedades", href: "/novedades" }, { label: post.title.length > 50 ? post.title.slice(0, 48) + "…" : post.title }]}
      />
      <div className="mx-auto max-w-[900px] px-5 py-14 sm:px-6 lg:py-20">
        <article className="rounded-[24px] border border-slate-200 bg-white p-6 sm:p-10">
          <Prose html={post.html} />
        </article>
        <DocumentList docs={post.documents} />
        <Link href="/novedades" className="mt-10 inline-flex items-center gap-2 text-[12px] font-extrabold text-brand-700">
          <Icon name="arrow" className="size-4 rotate-180" /> Volver a novedades
        </Link>
      </div>
      {more.length > 0 && (
        <section className="border-t border-slate-200 bg-white py-16">
          <div className="mx-auto max-w-[1240px] px-5 sm:px-6">
            <h2 className="section-title mb-8">Más novedades</h2>
            <div className="grid gap-6 lg:grid-cols-3">
              {more.map((p) => <NewsCard key={p.slug} post={p} />)}
            </div>
          </div>
        </section>
      )}
      <CtaBand />
    </>
  );
}
