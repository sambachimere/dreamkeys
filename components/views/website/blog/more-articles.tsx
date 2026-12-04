import Link from "next/link";

import Avatar from "./avatar";
import CoverImage from "./cover-image";
import { getMorePosts } from "@/lib/blog";

export default function MoreArticles({ skip, limit = 100 }: { skip: string; limit?: number }) {
  const data = getMorePosts(skip, limit);

  if (data.length === 0) {
    return null;
  }

  return (
    <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2">
      {data.map((post) => {
        const { title, slug, coverImage, excerpt, author } = post;
        return (
          <Link
            key={slug}
            href={`/blog/${slug}`}
            className="group block rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-darkBlueDK focus-visible:ring-offset-4"
          >
            <article className="flex h-full flex-col justify-between gap-5">
              <div>
                <div className="overflow-hidden rounded-2xl bg-stone-100">
                  <CoverImage
                    image={coverImage}
                    priority={false}
                    className="aspect-[16/10] w-full rounded-2xl object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="mt-5 space-y-2.5">
                  <h3 className="font-serif text-xl font-medium leading-snug tracking-tight text-darkBlueDK transition-colors group-hover:text-pinkDK sm:text-2xl">
                    {title}
                  </h3>
                  {excerpt ? <p className="text-sm leading-relaxed text-slate-600">{excerpt}</p> : null}
                </div>
              </div>

              <div className="pt-1">{author ? <Avatar name={author.name} picture={author.picture} /> : null}</div>
            </article>
          </Link>
        );
      })}
    </div>
  );
}
