import type { Metadata, ResolvingMetadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';

import Avatar from '@/components/views/website/blog/avatar';
import CoverImage from '@/components/views/website/blog/cover-image';
import MdxContent from '@/components/views/website/blog/mdx-content';

import { getAllPostSlugs, getMorePosts, getPostBySlug } from '@/lib/blog';
import { truncateSentence } from '@/lib/utils';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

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
    title: post?.title,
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

  return (
    <div className="pt-header md:pt-32">
      <div className="overflow-x-hidden border-b border-gray-100 dark:border-gray-800">
        <div className="mx-auto px-4 sm:px-12 xl:max-w-6xl xl:px-0">
          <div className="z-10">
            <h1 className="relative text-center text-4xl font-bold text-gray-900 dark:text-white sm:text-5xl md:text-6xl xl:mx-auto xl:w-4/5">
              {post.title}
            </h1>
            <div className="mt-12 flex flex-wrap items-center justify-center gap-6 sm:mt-16 lg:mt-20">
              {post.author && <Avatar name={post.author.name} picture={post.author.picture} />}
            </div>
          </div>
          <div className="-mx-4 mt-12 sm:-mx-12 sm:mt-16 md:mx-0 md:mt-20">
            <CoverImage image={post.coverImage} priority className="rounded-none md:rounded-3xl" />
            <div className="flex items-center justify-center gap-4 py-6">
              <span className="font-medium text-gray-500 dark:text-gray-400">Share on :</span>
              <a
                href="#"
                className="dark:hover:text-primaryLight flex h-10 w-10 text-gray-600 hover:text-primary dark:text-gray-400"
              >
                <svg
                  aria-label="twitter"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="currentColor"
                  className="m-auto w-5"
                  viewBox="0 0 16 16"
                >
                  <path d="M5.026 15c6.038 0 9.341-5.003 9.341-9.334 0-.14 0-.282-.006-.422A6.685 6.685 0 0 0 16 3.542a6.658 6.658 0 0 1-1.889.518 3.301 3.301 0 0 0 1.447-1.817 6.533 6.533 0 0 1-2.087.793A3.286 3.286 0 0 0 7.875 6.03a9.325 9.325 0 0 1-6.767-3.429 3.289 3.289 0 0 0 1.018 4.382A3.323 3.323 0 0 1 .64 6.575v.045a3.288 3.288 0 0 0 2.632 3.218 3.203 3.203 0 0 1-.865.115 3.23 3.23 0 0 1-.614-.057 3.283 3.283 0 0 0 3.067 2.277A6.588 6.588 0 0 1 .78 13.58a6.32 6.32 0 0 1-.78-.045A9.344 9.344 0 0 0 5.026 15z" />
                </svg>
              </a>
              <a
                href="#"
                aria-label="instagram"
                className="dark:hover:text-primaryLight flex h-10 w-10 text-gray-600 hover:text-primary dark:text-gray-400"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" className="w-5" viewBox="0 0 16 16">
                  <path d="M8 0C5.829 0 5.556.01 4.703.048 3.85.088 3.269.222 2.76.42a3.917 3.917 0 0 0-1.417.923A3.927 3.927 0 0 0 .42 2.76C.222 3.268.087 3.85.048 4.7.01 5.555 0 5.827 0 8.001c0 2.172.01 2.444.048 3.297.04.852.174 1.433.372 1.942.205.526.478.972.923 1.417.444.445.89.719 1.416.923.51.198 1.09.333 1.942.372C5.555 15.99 5.827 16 8 16s2.444-.01 3.298-.048c.851-.04 1.434-.174 1.943-.372a3.916 3.916 0 0 0 1.416-.923c.445-.445.718-.891.923-1.417.197-.509.332-1.09.372-1.942C15.99 10.445 16 10.173 16 8s-.01-2.445-.048-3.299c-.04-.851-.175-1.433-.372-1.941a3.926 3.926 0 0 0-.923-1.417A3.911 3.911 0 0 0 13.24.42c-.51-.198-1.092-.333-1.943-.372C10.443.01 10.172 0 7.998 0h.003zm-.717 1.442h.718c2.136 0 2.389.007 3.232.046.78.035 1.204.166 1.486.275.373.145.64.319.92.599.28.28.453.546.598.92.11.281.24.705.275 1.485.039.843.047 1.096.047 3.231s-.008 2.389-.047 3.232c-.035.78-.166 1.203-.275 1.485a2.47 2.47 0 0 1-.599.919c-.28.28-.546.453-.92.598-.28.11-.704.24-1.485.276-.843.038-1.096.047-3.232.047s-2.39-.009-3.233-.047c-.78-.036-1.203-.166-1.485-.276a2.478 2.478 0 0 1-.92-.598 2.48 2.48 0 0 1-.6-.92c-.109-.281-.24-.705-.275-1.485-.038-.843-.046-1.096-.046-3.233 0-2.136.008-2.388.046-3.231.036-.78.166-1.204.276-1.486.145-.373.319-.64.599-.92.28-.28.546-.453.92-.598.282-.11.705-.24 1.485-.276.738-.034 1.024-.044 2.515-.045v.002zm4.988 1.328a.96.96 0 1 0 0 1.92.96.96 0 0 0 0-1.92zm-4.27 1.122a4.109 4.109 0 1 0 0 8.217 4.109 4.109 0 0 0 0-8.217zm0 1.441a2.667 2.667 0 1 1 0 5.334 2.667 2.667 0 0 1 0-5.334z" />
                </svg>
              </a>
              <a
                href="#"
                aria-label="facebook"
                className="dark:hover:text-primaryLight flex h-10 w-10 text-gray-600 hover:text-primary dark:text-gray-400"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" className="w-5" viewBox="0 0 16 16">
                  <path d="M16 8.049c0-4.446-3.582-8.05-8-8.05C3.58 0-.002 3.603-.002 8.05c0 4.017 2.926 7.347 6.75 7.951v-5.625h-2.03V8.05H6.75V6.275c0-2.017 1.195-3.131 3.022-3.131.876 0 1.791.157 1.791.157v1.98h-1.009c-.993 0-1.303.621-1.303 1.258v1.51h2.218l-.354 2.326H9.25V16c3.824-.604 6.75-3.934 6.75-7.951z" />
                </svg>
              </a>
            </div>
          </div>
          <div className="-mx-4 border-y border-gray-100 dark:border-gray-800 sm:-mx-12 lg:mx-0">
            <div className="mx-auto max-w-3xl space-y-12 px-4 py-12 text-gray-600 dark:text-gray-400 sm:px-12 xl:px-0">
              {post.content && <MdxContent className="space-y-5" source={post.content} />}

              {/* <div className="space-y-4">
                <p>
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Rem ducimus corporis dolores dolorem voluptas
                  expedita, nulla explicabo qui aliquid facilis quam, facere voluptatem accusantium minus recusandae,
                  exercitationem ipsam alias impedit.
                </p>
                <p>
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Rem ducimus corporis dolores dolorem voluptas
                  expedita, nulla explicabo qui aliquid facilis quam, facere voluptatem accusantium minus recusandae,
                  exercitationem ipsam alias impedit.
                </p>
              </div>
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-800 dark:text-white md:text-3xl">
                  Consectetur adipisicing elit. Rem ducimus corporis
                </h2>
                <div className="space-y-4">
                  <p>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Rem ducimus corporis dolores dolorem
                    voluptas expedita, nulla explicabo qui aliquid facilis quam, facere voluptatem accusantium minus
                    recusandae, exercitationem ipsam alias impedit.
                  </p>
                  <p>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Rem ducimus corporis dolores dolorem
                    voluptas expedita, nulla explicabo qui aliquid facilis quam, facere voluptatem accusantium minus
                    recusandae, exercitationem ipsam alias impedit.
                  </p>
                  <p>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Provident accusantium placeat distinctio
                    ratione reprehenderit quam quasi quia, dolores facilis quod cumque tempore? Dolorem nisi, aperiam
                    harum nam repellendus deleniti odio.
                  </p>
                </div>
              </div>
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-800 dark:text-white md:text-3xl">Rem ducimus corporis</h2>
                <div className="space-y-4">
                  <p>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Rem ducimus corporis dolores dolorem
                    voluptas expedita, nulla explicabo qui aliquid facilis quam, facere voluptatem accusantium minus
                    recusandae, exercitationem ipsam alias impedit.
                  </p>
                  <p>
                    Lorem ipsum dolor sit amet{' '}
                    <a href="#" className="dark:text-primaryLight font-medium text-primary underline">
                      Rem ducimus corporis
                    </a>{' '}
                    dolores dolorem voluptas expedita, nulla explicabo qui aliquid facilis quam, facere voluptatem
                    accusantium minus recusandae, exercitationem ipsam alias impedit.
                  </p>
                  <p>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Provident accusantium placeat distinctio
                    ratione reprehenderit quam quasi quia, dolores facilis quod cumque tempore? Dolorem nisi, aperiam
                    harum nam repellendus deleniti odio.
                  </p>
                </div>
                <img
                  className="rounded-3xl"
                  src="./../images/blog/blog-cover.webp"
                  alt="blog cover"
                  width="1556"
                  height="778"
                />
              </div>
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-800 dark:text-white md:text-3xl">Our New Design System</h2>
                <div className="space-y-4">
                  <p>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Rem ducimus corporis dolores dolorem
                    voluptas expedita, nulla explicabo qui aliquid facilis quam, facere voluptatem accusantium minus
                    recusandae, exercitationem ipsam alias impedit.
                  </p>
                  <p>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Rem ducimus corporis dolores dolorem
                    voluptas expedita, nulla explicabo qui aliquid facilis quam, facere voluptatem accusantium minus
                    recusandae, exercitationem ipsam alias impedit.
                  </p>
                  <p>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Provident accusantium placeat distinctio
                    ratione reprehenderit quam quasi quia, dolores facilis quod cumque tempore? Dolorem nisi, aperiam
                    harum nam repellendus deleniti odio.
                  </p>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 sm:items-center">
                  <img
                    className="rounded-3xl"
                    src="./../images/blog/cover.webp"
                    alt="blog cover"
                    width="1000"
                    height="678"
                  />
                  <p>
                    Similique, voluptate fugit esse quidem cum voluptatibus quibusdam facere corrupti! Lorem ipsum dolor
                    sit amet consectetur, adipisicing elit. Cupiditate recusandae repellendus aliquid distinctio illo et
                    fuga. Nesciunt nobis consequuntur id a dignissimos molestias modi, error, cumque aliquid possimus
                    recusandae quisquam.
                  </p>
                </div>
              </div>
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-800 dark:text-white md:text-3xl">Conclusion</h2>
                <div className="space-y-4">
                  <p>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Rem ducimus corporis dolores dolorem
                    voluptas expedita, nulla explicabo qui aliquid facilis quam, facere voluptatem accusantium minus
                    recusandae, exercitationem ipsam alias impedit.
                  </p>
                  <p>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Provident accusantium placeat distinctio
                    ratione reprehenderit quam quasi quia, dolores facilis quod cumque tempore? Dolorem nisi, aperiam
                    harum nam repellendus deleniti odio.
                  </p>
                </div>
              </div> */}
            </div>
          </div>
          <div className="border-b border-gray-100 py-20 dark:border-gray-800">
            <h3 className="text-center text-2xl font-semibold text-gray-800 dark:text-white">
              Ne ratez pas un article
            </h3>
            <form
              action=""
              method="post"
              className="relative z-10 mx-auto mt-8 flex items-center gap-4 dark:text-white sm:w-4/5 md:w-3/5 lg:w-2/5"
            >
              <div className="relative flex w-full items-center sm:w-4/5">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="1.5"
                  stroke="currentColor"
                  className="absolute left-4 h-5 w-5 text-gray-500 dark:text-gray-300"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                  ></path>
                </svg>
                <input
                  name="email"
                  aria-label="your email"
                  type="email"
                  placeholder="Your email to get all updates"
                  className="w-full rounded-full border border-gray-200 bg-white py-2.5 pl-12 pr-5 text-sm placeholder-gray-500 shadow shadow-gray-600/10 invalid:border-red-500 dark:border-gray-700 dark:bg-gray-900 dark:placeholder-gray-200 dark:shadow-blue-900/20"
                />
              </div>
              <button
                type="submit"
                aria-label="send"
                name="subscribe"
                className="dark:before:bg-primaryLight relative flex h-11 w-16 items-center justify-center px-6 before:absolute before:inset-0 before:rounded-full before:bg-primary before:transition-transform before:duration-300 active:duration-75 active:before:scale-95 sm:w-max"
              >
                <span className="relative hidden text-base font-semibold leading-3 text-white dark:text-gray-900 sm:block">
                  Subscribe
                </span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="relative mx-auto h-6 w-6 text-white dark:text-gray-900 sm:hidden"
                >
                  <path d="M3.478 2.405a.75.75 0 00-.926.94l2.432 7.905H13.5a.75.75 0 010 1.5H4.984l-2.432 7.905a.75.75 0 00.926.94 60.519 60.519 0 0018.445-8.986.75.75 0 000-1.218A60.517 60.517 0 003.478 2.405z" />
                </svg>
              </button>
            </form>
          </div>

          <div className="mx-auto py-20 lg:w-3/5">
            <h3 className="text-center text-2xl font-semibold text-gray-800 dark:text-white">Prochain article</h3>
            <div className="mt-8">
              <Suspense>
                <MoreArticles skip={post.slug} limit={1} />
              </Suspense>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MoreArticles({ skip, limit = 1 }: { skip: string; limit?: number }) {
  const data = getMorePosts(skip, limit);

  return (
    <>
      {data.map((post) => {
        const { title, slug, coverImage, excerpt, author } = post;
        return (
          <Link key={slug} href={`/blog/${slug}`} className="group block">
            <article className="rounded-3xl border border-gray-100 bg-white p-6 shadow-2xl shadow-gray-600/10 dark:border-gray-700 dark:bg-gray-800 dark:shadow-none sm:grid sm:grid-cols-3 sm:gap-8 sm:p-8">
              <CoverImage
                image={coverImage}
                priority={false}
                className="h-56 w-full rounded-lg object-cover object-top transition duration-500 group-hover:scale-105 sm:col-span-1 sm:h-full"
              />

              <div className="sm:col-span-2 sm:p-2 sm:pl-0">
                <time
                  className="mb-2 mt-4 inline-block font-medium text-gray-400 dark:text-gray-500 sm:mt-0"
                  dateTime={post.date}
                >
                  {format(new Date(post.date), 'PPP', { locale: fr })}
                </time>
                <h3 className="text-2xl font-bold text-gray-800 dark:text-white">{truncateSentence(title, 65)}</h3>
                {excerpt && <p className="my-6 text-gray-600 dark:text-gray-300">{truncateSentence(excerpt, 90)}</p>}
                <div className="mt-8">{author && <Avatar name={author.name} picture={author.picture} />}</div>
              </div>
            </article>
          </Link>
        );
      })}
    </>
  );
}
