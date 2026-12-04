import type { Metadata, ResolvingMetadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft, ArrowRight, Calendar } from "lucide-react";
import { format } from "date-fns";
import { fr } from "date-fns/locale";

import Avatar from "@/components/views/website/blog/avatar";
import CoverImage from "@/components/views/website/blog/cover-image";
import MdxContent from "@/components/views/website/blog/mdx-content";
import MoreArticles from "@/components/views/website/blog/more-articles";
import { Button } from "@/components/ui/button";
import { getAllPostSlugs, getPostBySlug } from "@/lib/blog";

type Props = {
  params: { slug: string };
};

export function generateStaticParams() {
  return getAllPostSlugs();
}

export async function generateMetadata({ params }: Props, parent: ResolvingMetadata): Promise<Metadata> {
  const post = getPostBySlug(params.slug);
  const previousImages = (await parent).openGraph?.images || [];
  const ogImage = post?.coverImage?.src
    ? {
        url: post.coverImage.src,
        alt: post.coverImage.alt || post.title,
      }
    : null;

  return {
    authors: post?.author?.name ? [{ name: post.author.name }] : [],
    title: post?.title ? `${post.title} | Le Journal DreamKeys` : "Le Journal DreamKeys",
    description: post?.excerpt || undefined,
    openGraph: {
      images: ogImage ? [ogImage, ...previousImages] : previousImages,
    },
  } satisfies Metadata;
}

export default async function Page({ params }: Props) {
  const post = getPostBySlug(params.slug);

  if (!post) {
    return notFound();
  }

  const formattedDate = post.date ? format(new Date(post.date), "d MMMM yyyy", { locale: fr }) : null;

  return (
    <article className="bg-white">
      <header className="border-b border-stone-200/80 bg-[#F7F5F2] px-5 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="mx-auto max-w-4xl space-y-6">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-slate-500 transition-colors hover:text-darkBlueDK"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Retour au Journal</span>
          </Link>

          <h1 className="font-serif text-balance text-3xl font-medium leading-[1.15] tracking-tight text-darkBlueDK sm:text-5xl">
            {post.title}
          </h1>

          {post.excerpt ? (
            <p className="max-w-3xl text-pretty text-base leading-relaxed text-slate-600 sm:text-lg">{post.excerpt}</p>
          ) : null}

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-2">
            {post.author ? <Avatar name={post.author.name} picture={post.author.picture} /> : null}
            {formattedDate ? (
              <time
                dateTime={post.date}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500"
              >
                <Calendar className="h-4 w-4 text-slate-400" aria-hidden="true" />
                <span>Publié le {formattedDate}</span>
              </time>
            ) : null}
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-4xl px-5 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="overflow-hidden rounded-3xl bg-stone-100">
          <CoverImage image={post.coverImage} priority className="aspect-[16/9] w-full rounded-3xl object-cover" />
        </div>

        <div className="mx-auto mt-12 max-w-3xl text-base leading-relaxed text-slate-700 [&_h2]:mt-10 [&_h2]:font-serif [&_h2]:text-2xl [&_h2]:font-medium [&_h2]:tracking-tight [&_h2]:text-darkBlueDK [&_p]:mt-4">
          {post.content ? <MdxContent className="space-y-4" source={post.content} /> : null}
        </div>

        {/* Editorial CTA replacing dead newsletter POST form and English share links */}
        <div className="mx-auto mt-14 max-w-3xl rounded-3xl bg-darkBlueDK p-8 text-white sm:p-10">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div className="space-y-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-pinkDK">Passer à l&apos;action</p>
              <h2 className="font-serif text-2xl font-medium tracking-tight text-white">
                Prêt à louer ou confier votre logement ?
              </h2>
              <p className="text-sm text-stone-300">
                Explorez nos biens vérifiés avec visite virtuelle 360° ou estimez vos revenus locatifs en ligne.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <Button
                asChild
                className="h-10 rounded-full bg-pinkDK px-5 text-sm font-semibold text-white hover:bg-pinkDK/90"
              >
                <Link href="/appartements" className="inline-flex items-center gap-1.5">
                  <span>Voir les logements</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="h-10 rounded-full border-white/25 bg-transparent px-5 text-sm font-semibold text-white hover:bg-white/10 hover:text-white"
              >
                <Link href="/gestion-locative">Gestion locative</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>

      <section className="border-t border-stone-200/80 bg-[#F7F5F2] px-5 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-6xl space-y-8">
          <h2 className="font-serif text-2xl font-medium tracking-tight text-darkBlueDK sm:text-3xl">
            Poursuivre la lecture
          </h2>
          <Suspense>
            <MoreArticles skip={post.slug} limit={2} />
          </Suspense>
        </div>
      </section>
    </article>
  );
}
