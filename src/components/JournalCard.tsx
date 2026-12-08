import Link from "next/link";
import { formatDate, type Post } from "@/data/content";
import { Photo } from "./Photo";

export function JournalCard({ post, large = false }: { post: Post; large?: boolean }) {
  return (
    <article className="group">
      <Link href={`/journal/${post.slug}`} className="block">
        <Photo
          src={post.image.src}
          alt={post.image.alt}
          sizes={large ? "(min-width: 1024px) 60vw, 100vw" : "(min-width: 1024px) 33vw, 100vw"}
          className={`${large ? "aspect-[16/10]" : "aspect-[4/3]"} transition-opacity duration-300 group-hover:opacity-90`}
        />
        <p className="mt-6 text-xs uppercase tracking-eyebrow text-clay-dark">
          {post.category} <span className="mx-2 text-ink-soft">·</span>
          <span className="normal-case tracking-normal text-ink-soft">{post.readTime}</span>
        </p>
        <h3 className={`heading mt-3 transition-colors group-hover:text-clay-dark ${large ? "text-4xl sm:text-5xl" : "text-2xl sm:text-3xl"}`}>{post.title}</h3>
        <p className="mt-3 max-w-xl text-ink-soft">{post.excerpt}</p>
        <p className="mt-4 text-sm text-ink-soft">{formatDate(post.date)}</p>
      </Link>
    </article>
  );
}
