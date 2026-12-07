import Link from "next/link";
import Icon from "./Icon";
import { formatDate, type Post } from "@/lib/site";

export default function NewsCard({ post }: { post: Post }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-[22px] border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-xl">
      <Link href={`/novedades/${post.slug}`} tabIndex={-1} aria-hidden="true" className="block h-[210px] overflow-hidden bg-brand-50">
        {post.cover ? (
          <img src={post.cover} alt="" loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]" />
        ) : (
          <div className="flex h-full items-center justify-center bg-[linear-gradient(135deg,#07398d,#0a4693)]">
            <img src="/images/logo-ipsa.png" alt="" className="h-20 w-auto opacity-90" />
          </div>
        )}
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-[9px] font-extrabold uppercase tracking-[.13em] text-crimson">{formatDate(post.date)}</p>
        <h3 className="mt-3 font-heading text-[23px] font-semibold leading-[1.15] text-title">
          <Link href={`/novedades/${post.slug}`} className="hover:text-brand-700">{post.title}</Link>
        </h3>
        <p className="mt-3 line-clamp-3 flex-1 text-[13px] leading-6 text-ink-mute">{post.excerpt}</p>
        <Link href={`/novedades/${post.slug}`} className="mt-5 inline-flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[.1em] text-brand-700">
          Leer más <Icon name="arrow" className="size-4" />
        </Link>
      </div>
    </article>
  );
}
