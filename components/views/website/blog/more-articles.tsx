import Link from 'next/link';

import Avatar from './avatar';
import CoverImage from './cover-image';

import { getMorePosts } from '@/lib/blog';

export default function MoreArticles({ skip, limit = 100 }: { skip: string; limit?: number }) {
  const data = getMorePosts(skip, limit);

  if (data.length === 0) {
    return null;
  }

  return (
    <div className="grid gap-y-20 md:grid-cols-2 md:gap-x-6 lg:gap-x-12">
      {data.map((post) => {
        const { title, slug, coverImage, excerpt, author } = post;
        return (
          <Link key={slug} href={`/blog/${slug}`} className="group block">
            <article>
              <CoverImage
                image={coverImage}
                priority={false}
                className="rounded-3xl shadow-2xl shadow-transparent transition-shadow duration-300 group-hover:shadow-gray-600/20"
              />

              <div className="mt-8">
                <h3 className="text-2xl font-bold text-gray-800 group-hover:underline dark:text-white">
                  {title}
                </h3>
                {excerpt && <p className="mt-4 text-gray-600 dark:text-gray-400">{excerpt}</p>}
                <div className="mt-8">{author && <Avatar name={author.name} picture={author.picture} />}</div>
              </div>
            </article>
          </Link>
        );
      })}
    </div>
  );
}
