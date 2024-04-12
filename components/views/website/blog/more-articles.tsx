import Link from 'next/link';

import Avatar from './avatar';
import CoverImage from './cover-image';
import DateComponent from './date-component';

import { sanityFetch } from '@/sanity/lib/fetch';
import { MoreStoriesQueryResponse, moreStoriesQuery } from '@/sanity/lib/queries';

export default async function MoreArticles(params: { skip: string; limit: number }) {
  const data = await sanityFetch<MoreStoriesQueryResponse>({
    query: moreStoriesQuery,
    params,
  });

  return (
    <>
      <div className="grid gap-y-20 md:grid-cols-2 md:gap-x-6 lg:gap-x-12">
        {data?.map((post) => {
          const { _id, title, slug, coverImage, excerpt, author } = post;
          return (
            <Link href={`/blog/${slug}`} className="group block">
              <article key={_id}>
                <CoverImage
                  image={coverImage}
                  priority={false}
                  className="rounded-3xl shadow-2xl shadow-transparent transition-shadow duration-300 group-hover:shadow-gray-600/20"
                />

                <div className="mt-8">
                  <h3 className="text-2xl font-bold text-gray-800 dark:text-white">
                    <Link href={`/posts/${slug}`} className="hover:underline">
                      {title}
                    </Link>
                  </h3>
                  {/* <div className="mb-4 text-lg">
                <DateComponent dateString={post.date} />
              </div> */}
                  {excerpt && <p className="mt-4 text-gray-600 dark:text-gray-400">{excerpt}</p>}
                  <div className="mt-8">{author && <Avatar name={author.name} picture={author.picture} />}</div>
                </div>
              </article>
            </Link>
          );
        })}
      </div>
    </>
  );
}
