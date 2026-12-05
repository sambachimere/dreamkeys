import Link from "next/link";
import { Suspense } from "react";

import Avatar from "@/components/views/website/blog/avatar";
import CoverImage from "@/components/views/website/blog/cover-image";
import MoreArticles from "@/components/views/website/blog/more-articles";
import { ProvenSuccess } from "@/components/views/website/proven-success";
import { type BlogPostMeta, getHeroPost } from "@/lib/blog";

function HeroPost({
  title,
  slug,
  excerpt,
  coverImage,
  author,
}: Pick<BlogPostMeta, "title" | "coverImage" | "date" | "excerpt" | "author" | "slug">) {
  return (
    <Link
      href={`/blog/${slug}`}
      className="group block rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-darkBlueDK focus-visible:ring-offset-4"
    >
      <article className="grid items-center gap-8 overflow-hidden rounded-3xl border border-stone-200/80 bg-white p-5 shadow-surface transition-[transform,box-shadow] duration-200 hover:shadow-elevated sm:p-7 lg:grid-cols-12 lg:gap-10">
        <div className="overflow-hidden rounded-2xl lg:col-span-7">
          <CoverImage image={coverImage} priority className="aspect-[16/10] w-full rounded-2xl object-cover" />
        </div>
        <div className="flex flex-col justify-center gap-6 lg:col-span-5">
          <div className="space-y-3">
            <p className="text-xs font-medium text-pinkDK">Article à la une</p>
            <h2 className="font-serif text-2xl font-medium leading-snug tracking-tight text-darkBlueDK transition-colors group-hover:text-pinkDK sm:text-3xl">
              {title}
            </h2>
            {excerpt ? <p className="text-sm leading-relaxed text-slate-600 sm:text-base">{excerpt}</p> : null}
          </div>

          <div className="flex items-center justify-between border-t border-stone-100 pt-5">
            {author ? <Avatar name={author.name} picture={author.picture} /> : <span />}
            <span className="text-sm font-semibold text-darkBlueDK underline decoration-stone-300 underline-offset-4 transition-colors group-hover:text-pinkDK group-hover:decoration-pinkDK">
              Lire l&apos;article
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}

export default async function Page() {
  const heroPost = getHeroPost();

  return (
    <div className="bg-white">
      <section className="border-b border-stone-200/80 bg-[#F7F5F2] px-5 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl space-y-12">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="font-serif text-balance text-4xl font-medium tracking-tight text-darkBlueDK sm:text-5xl">
              Conseils patrimoniaux &amp; actualités immobilières.
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-pretty text-sm leading-relaxed text-slate-600 sm:text-base">
              Guides pratiques pour propriétaires bailleurs, décryptages réglementaires et conseils pour réussir votre
              location en France.
            </p>
          </div>

          {heroPost ? (
            <HeroPost
              title={heroPost.title}
              slug={heroPost.slug}
              coverImage={heroPost.coverImage}
              excerpt={heroPost.excerpt}
              date={heroPost.date}
              author={heroPost.author}
            />
          ) : null}
        </div>
      </section>

      <section className="bg-white px-5 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl space-y-8">
          <h2 className="font-serif text-2xl font-medium tracking-tight text-darkBlueDK sm:text-3xl">
            Derniers articles
          </h2>
          {heroPost?.slug ? (
            <Suspense>
              <MoreArticles skip={heroPost.slug} limit={100} />
            </Suspense>
          ) : null}
        </div>
      </section>

      <ProvenSuccess />
    </div>
  );
}
