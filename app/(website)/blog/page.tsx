import Link from 'next/link';
import { Suspense } from 'react';

import Avatar from '@/components/views/website/blog/avatar';
import CoverImage from '@/components/views/website/blog/cover-image';
import MoreArticles from '@/components/views/website/blog/more-articles';

import { sanityFetch } from '@/sanity/lib/fetch';
import { HeroQueryResponse, Post, SettingsQueryResponse, heroQuery, settingsQuery } from '@/sanity/lib/queries';

import { ProvenSuccess } from '@/components/views/website/proven-success';

function HeroPost({
  title,
  slug,
  excerpt,
  coverImage,
  date,
  author,
}: Pick<Post, 'title' | 'coverImage' | 'date' | 'excerpt' | 'author' | 'slug'>) {
  return (
    <Link href={`/blog/${slug}`}>
      <article className="block rounded-[3.875rem] px-4 sm:border sm:border-gray-200 sm:bg-gray-100 sm:p-12 dark:sm:border-gray-800 sm:dark:bg-gray-800/50 md:py-12">
        <CoverImage image={coverImage} priority />
        <div className="mt-8">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white md:text-3xl">{title}</h2>
          {excerpt && <p className="mt-4 text-gray-700 dark:text-gray-300">{excerpt}</p>}
          <div className="mt-8">{author && <Avatar name={author.name} picture={author.picture} />}</div>
        </div>
      </article>
    </Link>
  );
}

export default async function Page() {
  const [settings, heroPost] = await Promise.all([
    sanityFetch<SettingsQueryResponse>({
      query: settingsQuery,
    }),
    sanityFetch<HeroQueryResponse>({ query: heroQuery }),
  ]);

  // console.log('hero post: ', heroPost);

  return (
    <div className="pt-header md:pt-20">
      <section className="overflow-x-hidden">
        <div className="mx-auto px-4 sm:px-12 xl:max-w-6xl xl:px-0">
          <div className="z-10">
            <h1 className="relative text-center text-4xl font-bold text-gray-900 dark:text-white sm:text-5xl md:text-6xl">
              Nos derniers contenus
            </h1>
            <p className="mx-auto mt-6 text-center text-gray-700 dark:text-gray-400 md:w-2/3 lg:w-1/2">
              Toutes vos histoires immobilières : Conseils d'experts et actualités !
            </p>
            <form
              action=""
              method="post"
              className="relative z-10 mx-auto mt-10 flex items-center gap-4 dark:text-white sm:w-4/5 md:w-3/5 lg:w-2/5"
            >
              <div className="relative flex w-full items-center sm:w-4/5">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="1.5"
                  stroke="currentColor"
                  className="absolute left-4 h-5 w-5 text-gray-500 dark:text-gray-400"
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
        </div>
      </section>

      <section className="pt-8 lg:pt-16">
        <div className="mx-auto px-4 sm:px-12 xl:max-w-6xl xl:px-0">
          <div className="-mx-4 sm:mx-0">
            <div className="flex flex-wrap lg:flex-nowrap">
              {/* <div className="mb-8 w-full sm:py-4 lg:w-1/4 lg:py-12">
                <div className="flex flex-wrap justify-center gap-6 p-4 sm:justify-between sm:px-12 lg:block lg:space-y-6 lg:px-0">
                  <a href="#" className="flex snap-center items-center gap-4">
                    <div className="flex h-12 w-12 rounded-xl border bg-gray-100 dark:border-gray-700 dark:bg-gray-800">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke-width="1.5"
                        stroke="currentColor"
                        className="m-auto h-6 w-6 text-gray-600 dark:text-gray-400"
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          d="M6.75 7.5l3 2.25-3 2.25m4.5 0h3m-9 8.25h13.5A2.25 2.25 0 0021 18V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v12a2.25 2.25 0 002.25 2.25z"
                        />
                      </svg>
                    </div>
                    <div>
                      <h2 className="text-base font-medium text-gray-800 dark:text-white">Engeneering</h2>
                      <span className="-mt-1 block w-max text-sm text-gray-500 dark:text-gray-400">3 articles</span>
                    </div>
                  </a>
                  <a href="#" className="flex snap-center items-center gap-4">
                    <div className="flex h-12 w-12 rounded-xl border border-primary/20 bg-white shadow-md shadow-primary/10 dark:border-gray-700 dark:bg-gray-800">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="m-auto h-6 w-6 text-primary dark:text-blue-300"
                      >
                        <path
                          className="text-primaryLight"
                          fill-rule="evenodd"
                          d="M7.5 5.25a3 3 0 013-3h3a3 3 0 013 3v.205c.933.085 1.857.197 2.774.334 1.454.218 2.476 1.483 2.476 2.917v3.033c0 1.211-.734 2.352-1.936 2.752A24.726 24.726 0 0112 15.75c-2.73 0-5.357-.442-7.814-1.259-1.202-.4-1.936-1.541-1.936-2.752V8.706c0-1.434 1.022-2.7 2.476-2.917A48.814 48.814 0 017.5 5.455V5.25zm7.5 0v.09a49.488 49.488 0 00-6 0v-.09a1.5 1.5 0 011.5-1.5h3a1.5 1.5 0 011.5 1.5zm-3 8.25a.75.75 0 100-1.5.75.75 0 000 1.5z"
                          clip-rule="evenodd"
                        />
                        <path d="M3 18.4v-2.796a4.3 4.3 0 00.713.31A26.226 26.226 0 0012 17.25c2.892 0 5.68-.468 8.287-1.335.252-.084.49-.189.713-.311V18.4c0 1.452-1.047 2.728-2.523 2.923-2.12.282-4.282.427-6.477.427a49.19 49.19 0 01-6.477-.427C4.047 21.128 3 19.852 3 18.4z" />
                      </svg>
                    </div>
                    <div>
                      <h2 className="dark:text-primaryLight text-base font-medium text-primary">Company</h2>
                      <span className="-mt-1 block w-max text-sm text-gray-500 dark:text-gray-400">13 articles</span>
                    </div>
                  </a>
                  <a href="#" className="flex snap-center items-center gap-4">
                    <div className="flex h-12 w-12 rounded-xl border bg-gray-100 dark:border-gray-700 dark:bg-gray-800">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="m-auto h-6 w-6 text-purple-600"
                      >
                        <path
                          className="text-purple-300"
                          d="M7.5 3.375c0-1.036.84-1.875 1.875-1.875h.375a3.75 3.75 0 013.75 3.75v1.875C13.5 8.161 14.34 9 15.375 9h1.875A3.75 3.75 0 0121 12.75v3.375C21 17.16 20.16 18 19.125 18h-9.75A1.875 1.875 0 017.5 16.125V3.375z"
                        />
                        <path d="M15 5.25a5.23 5.23 0 00-1.279-3.434 9.768 9.768 0 016.963 6.963A5.23 5.23 0 0017.25 7.5h-1.875A.375.375 0 0115 7.125V5.25zM4.875 6H6v10.125A3.375 3.375 0 009.375 19.5H16.5v1.125c0 1.035-.84 1.875-1.875 1.875h-9.75A1.875 1.875 0 013 20.625V7.875C3 6.839 3.84 6 4.875 6z" />
                      </svg>
                    </div>
                    <div>
                      <h2 className="text-base font-medium text-gray-800 dark:text-white">Product</h2>
                      <span className="-mt-1 block w-max text-sm text-gray-500 dark:text-gray-400">8 articles</span>
                    </div>
                  </a>
                  <a href="#" className="flex snap-center items-center gap-4">
                    <div className="flex h-12 w-12 rounded-xl border bg-gray-100 dark:border-gray-700 dark:bg-gray-800">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="m-auto h-6 w-6 text-yellow-700"
                      >
                        <path
                          className="text-yellow-500"
                          d="M12 .75a8.25 8.25 0 00-4.135 15.39c.686.398 1.115 1.008 1.134 1.623a.75.75 0 00.577.706c.352.083.71.148 1.074.195.323.041.6-.218.6-.544v-4.661a6.714 6.714 0 01-.937-.171.75.75 0 11.374-1.453 5.261 5.261 0 002.626 0 .75.75 0 11.374 1.452 6.712 6.712 0 01-.937.172v4.66c0 .327.277.586.6.545.364-.047.722-.112 1.074-.195a.75.75 0 00.577-.706c.02-.615.448-1.225 1.134-1.623A8.25 8.25 0 0012 .75z"
                        />
                        <path
                          fill-rule="evenodd"
                          d="M9.013 19.9a.75.75 0 01.877-.597 11.319 11.319 0 004.22 0 .75.75 0 11.28 1.473 12.819 12.819 0 01-4.78 0 .75.75 0 01-.597-.876zM9.754 22.344a.75.75 0 01.824-.668 13.682 13.682 0 002.844 0 .75.75 0 11.156 1.492 15.156 15.156 0 01-3.156 0 .75.75 0 01-.668-.824z"
                          clip-rule="evenodd"
                        />
                      </svg>
                    </div>
                    <div>
                      <h2 className="text-base font-medium text-gray-800 dark:text-white">Tutorials</h2>
                      <span className="-mt-1 block w-max text-sm text-gray-500 dark:text-gray-400">8 articles</span>
                    </div>
                  </a>
                </div>
              </div> */}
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
          </div>
        </div>
      </section>

      <section className="mb-10 mt-32 md:mb-20">
        <div className="mx-auto px-4 sm:px-12 xl:max-w-6xl xl:px-0">
          {heroPost?._id && (
            <aside>
              <Suspense>
                <MoreArticles skip={heroPost._id} limit={100} />
              </Suspense>
            </aside>
          )}
          {/* <div className="grid gap-y-20 md:grid-cols-2 md:gap-x-6 lg:gap-x-12">
            <div>
              <a href="/blog/article-title" className="group block">
                <img
                  className="rounded-3xl shadow-2xl shadow-transparent transition-shadow duration-300 group-hover:shadow-gray-600/20"
                  src="./../images/blog/blog-cover.webp"
                  alt="abstract background"
                  loading="lazy"
                  width="1556"
                  height="778"
                />
                <div className="mt-8">
                  <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
                    Quam culpa, quia recusandae quos facere exercitationem.
                  </h2>
                  <p className="mt-4 text-gray-600 dark:text-gray-400">
                    Eaque, culpa expedita repellat minima adipisci voluptate alias nesciunt consequatur officia magni a
                    architecto nisi tenetur sapiente dolore, porro deserunt perferendis accusantium!
                  </p>

                  <div className="mt-8 flex items-center gap-4">
                    <img
                      className="h-10 w-10 rounded-full"
                      src="./../images/avatars/avatar-2.webp"
                      alt="user avatar"
                      width="200"
                      height="200"
                      loading="lazy"
                    />
                    <div>
                      <h3 className="leading-0 text-lg font-medium text-gray-700 dark:text-white">Randy Doe</h3>
                      <p className="leading-0 -mt-0.5 text-sm text-gray-500 dark:text-gray-400">Backend dev</p>
                    </div>
                  </div>
                </div>
              </a>
            </div>
            <div>
              <a href="/blog/article-title" className="group block">
                <img
                  className="rounded-3xl shadow-2xl shadow-transparent transition-shadow duration-300 group-hover:shadow-gray-600/20"
                  src="./../images/blog/blog-cover2.webp"
                  alt="abstract background"
                  loading="lazy"
                  width="1556"
                  height="778"
                />
                <div className="mt-8">
                  <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
                    Quam culpa, quia recusandae quos facere exercitationem.
                  </h2>
                  <p className="mt-4 text-gray-600 dark:text-gray-400">
                    Eaque, culpa expedita repellat minima adipisci voluptate alias nesciunt consequatur officia magni a
                    architecto nisi tenetur sapiente dolore, porro deserunt perferendis accusantium!
                  </p>
                  <div className="mt-8 flex items-center gap-4">
                    <img
                      className="h-10 w-10 rounded-full"
                      src="./../images/avatars/avatar-2.webp"
                      alt="user avatar"
                      width="200"
                      height="200"
                      loading="lazy"
                    />
                    <div>
                      <h3 className="leading-0 text-lg font-medium text-gray-700 dark:text-white">Randy Doe</h3>
                      <p className="leading-0 -mt-0.5 text-sm text-gray-500 dark:text-gray-400">Backend dev</p>
                    </div>
                  </div>
                </div>
              </a>
            </div>
            <div>
              <a href="/blog/article-title" className="group block">
                <img
                  className="rounded-3xl shadow-2xl shadow-transparent transition-shadow duration-300 group-hover:shadow-gray-600/20"
                  src="./../images/blog/blog-cover.webp"
                  alt="abstract background"
                  loading="lazy"
                  width="1556"
                  height="778"
                />
                <div className="mt-8">
                  <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
                    Quam culpa, quia recusandae quos facere exercitationem.
                  </h2>
                  <p className="mt-4 text-gray-600 dark:text-gray-400">
                    Eaque, culpa expedita repellat minima adipisci voluptate alias nesciunt consequatur officia magni a
                    architecto nisi tenetur sapiente dolore, porro deserunt perferendis accusantium!
                  </p>

                  <div className="mt-8 flex items-center gap-4">
                    <img
                      className="h-10 w-10 rounded-full"
                      src="./../images/avatars/avatar-2.webp"
                      alt="user avatar"
                      width="200"
                      height="200"
                      loading="lazy"
                    />
                    <div>
                      <h3 className="leading-0 text-lg font-medium text-gray-700 dark:text-white">Randy Doe</h3>
                      <p className="leading-0 -mt-0.5 text-sm text-gray-500 dark:text-gray-400">Backend dev</p>
                    </div>
                  </div>
                </div>
              </a>
            </div>
            <div>
              <a href="/blog/article-title" className="group block">
                <img
                  className="rounded-3xl shadow-2xl shadow-transparent transition-shadow duration-300 group-hover:shadow-gray-600/20"
                  src="./../images/blog/blog-cover2.webp"
                  alt="abstract background"
                  loading="lazy"
                  width="1556"
                  height="778"
                />
                <div className="mt-8">
                  <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
                    Quam culpa, quia recusandae quos facere exercitationem.
                  </h2>
                  <p className="mt-4 text-gray-600 dark:text-gray-400">
                    Eaque, culpa expedita repellat minima adipisci voluptate alias nesciunt consequatur officia magni a
                    architecto nisi tenetur sapiente dolore, porro deserunt perferendis accusantium!
                  </p>
                  <div className="mt-8 flex items-center gap-4">
                    <img
                      className="h-10 w-10 rounded-full"
                      src="./../images/avatars/avatar-2.webp"
                      alt="user avatar"
                      width="200"
                      height="200"
                      loading="lazy"
                    />
                    <div>
                      <h3 className="leading-0 text-lg font-medium text-gray-700 dark:text-white">Randy Doe</h3>
                      <p className="leading-0 -mt-0.5 text-sm text-gray-500 dark:text-gray-400">Backend dev</p>
                    </div>
                  </div>
                </div>
              </a>
            </div>
          </div> */}
          {/* <div className="mt-20 grid gap-y-20 md:grid-cols-2 md:gap-x-6 xl:grid-cols-3">
            <div>
              <a href="/blog/article-title" className="group block">
                <img
                  className="rounded-3xl shadow-2xl shadow-transparent transition-shadow duration-300 group-hover:shadow-gray-600/20"
                  src="./../images/blog/blog-cover2.webp"
                  alt="abstract background"
                  loading="lazy"
                  width="1556"
                  height="778"
                />
                <div className="mt-8">
                  <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
                    Quam culpa, quia recusandae quos facere exercitationem.
                  </h2>
                  <p className="mt-4 text-gray-600 dark:text-gray-400">
                    Eaque, culpa expedita repellat minima adipisci iente dolore, porro deserunt perferendis accusantium!
                  </p>
                  <div className="mt-8 flex items-center gap-4">
                    <img
                      className="h-10 w-10 rounded-full"
                      src="./../images/avatars/avatar-2.webp"
                      alt="user avatar"
                      width="200"
                      height="200"
                      loading="lazy"
                    />
                    <div>
                      <h3 className="leading-0 text-lg font-medium text-gray-700 dark:text-white">Randy Doe</h3>
                      <p className="leading-0 -mt-0.5 text-sm text-gray-500 dark:text-gray-400">Backend dev</p>
                    </div>
                  </div>
                </div>
              </a>
            </div>
            <div>
              <a href="/blog/article-title" className="group block">
                <img
                  className="rounded-3xl shadow-2xl shadow-transparent transition-shadow duration-300 group-hover:shadow-gray-600/20"
                  src="./../images/blog/blog-cover.webp"
                  alt="abstract background"
                  loading="lazy"
                  width="1556"
                  height="778"
                />
                <div className="mt-8">
                  <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
                    Quam culpa, quia recusandae quos facere exercitationem.
                  </h2>
                  <p className="mt-4 text-gray-600 dark:text-gray-400">
                    Eaque, culpa expedita repellat minima adipisci iente dolore, porro deserunt perferendis accusantium!
                  </p>
                  <div className="mt-8 flex items-center gap-4">
                    <img
                      className="h-10 w-10 rounded-full"
                      src="./../images/avatars/avatar-2.webp"
                      alt="user avatar"
                      width="200"
                      height="200"
                      loading="lazy"
                    />
                    <div>
                      <h3 className="leading-0 text-lg font-medium text-gray-700 dark:text-white">Randy Doe</h3>
                      <p className="leading-0 -mt-0.5 text-sm text-gray-500 dark:text-gray-400">Backend dev</p>
                    </div>
                  </div>
                </div>
              </a>
            </div>
            <div>
              <a href="/blog/article-title" className="group block">
                <img
                  className="rounded-3xl shadow-2xl shadow-transparent transition-shadow duration-300 group-hover:shadow-gray-600/20"
                  src="./../images/blog/blog-cover2.webp"
                  alt="abstract background"
                  loading="lazy"
                  width="1556"
                  height="778"
                />
                <div className="mt-8">
                  <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
                    Quam culpa, quia recusandae quos facere exercitationem.
                  </h2>
                  <p className="mt-4 text-gray-600 dark:text-gray-400">
                    Eaque, culpa expedita repellat minima adipisci iente dolore, porro deserunt perferendis accusantium!
                  </p>
                  <div className="mt-8 flex items-center gap-4">
                    <img
                      className="h-10 w-10 rounded-full"
                      src="./../images/avatars/avatar-2.webp"
                      alt="user avatar"
                      width="200"
                      height="200"
                      loading="lazy"
                    />
                    <div>
                      <h3 className="leading-0 text-lg font-medium text-gray-700 dark:text-white">Randy Doe</h3>
                      <p className="leading-0 -mt-0.5 text-sm text-gray-500 dark:text-gray-400">Backend dev</p>
                    </div>
                  </div>
                </div>
              </a>
            </div>
          </div> */}
        </div>
      </section>

      {/* <div className="my-32">
        <div className="container m-auto px-6 text-center md:px-12 lg:px-20">
          <div className="relative mx-auto flex h-56 w-56 items-center justify-center">
            <div className="it absolute inset-0 flex flex-wrap opacity-40 blur-3xl dark:opacity-70">
              <div aria-hidden="true" className="h-1/2 w-1/2 bg-primary"></div>
              <div aria-hidden="true" className="h-1/2 w-1/2 bg-purple-500"></div>
              <div aria-hidden="true" className="h-1/2 w-1/2 rounded-bl-full bg-secondary"></div>
              <div aria-hidden="true" className="bg-secondaryLight h-1/2 w-1/2 rounded-br-full"></div>
            </div>
            <svg
              className="relative m-auto h-12 w-auto text-blue-900 dark:text-white"
              viewBox="0 0 290 270"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M184.589 48.5615L259.174 177.176C271.689 198.757 264.34 226.397 242.76 238.912C221.862 251.03 195.284 244.523 182.258 224.504L168.033 245.393C189.368 269.831 225.685 276.557 254.799 259.673C287.846 240.509 299.1 198.183 279.936 165.136L204.374 34.8366C201.937 30.6351 199.126 26.7859 196.008 23.3066L184.589 48.5615Z"
                fill="currentColor"
              />
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M184.19 92.696L108.622 222.992C96.1058 244.572 68.4656 251.92 46.8855 239.405C25.3055 226.889 17.9575 199.249 30.4733 177.668L106.042 47.3721C118.558 25.792 146.198 18.444 167.778 30.9599C189.358 43.4757 196.706 71.116 184.19 92.696ZM85.2807 35.3313C104.447 2.28524 146.773 -8.96694 179.819 10.1989C212.865 29.3647 224.117 71.6908 204.951 104.737L129.383 235.033C110.217 268.079 67.8908 279.331 34.8447 260.166C1.79866 241 -9.45348 198.674 9.71234 165.628L85.2807 35.3313Z"
                fill="currentColor"
              />
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M108.622 222.992L184.19 92.696C196.706 71.116 189.358 43.4757 167.778 30.9599C146.198 18.444 118.558 25.792 106.042 47.3721L30.4733 177.668C17.9575 199.248 25.3054 226.889 46.8855 239.405C68.4656 251.92 96.1058 244.572 108.622 222.992ZM179.819 10.1989C146.773 -8.96694 104.447 2.28524 85.2807 35.3313L9.71233 165.628C-9.4535 198.674 1.79865 241 34.8447 260.166C67.8907 279.331 110.217 268.079 129.383 235.033L204.951 104.737C224.117 71.6908 212.865 29.3647 179.819 10.1989Z"
                fill="currentColor"
              />
            </svg>
          </div>
          <div className="relative -mt-12">
            <h2 className="mb-8 text-4xl font-bold text-blue-900 dark:text-white md:text-6xl">
              Improve your
              <span className="relative">
                <svg
                  className="absolute inset-x-0 -bottom-1 w-full opacity-50"
                  xmlns="http://www.w3.org/2000/svg"
                  id="Layer_1"
                  viewBox="0 0 260 15.6"
                >
                  <path
                    className="st0"
                    d="M206.8 7.3l-.1.3c.1-.2.2-.3.1-.3zM234.7 10h-.1c-.2.4-.1.3.1 0zM54.8 4.2l-.6-.4c.2.4.4.5.6.4zM17.1 5.1zM34.5 9.6l.1.3c0-.2 0-.3-.1-.3zM22.4 10.8c-.3-.1-.7-.1-1-.1.2.1.7.1 1 .1zM17.5 5c-.1.1-.2.1-.4.2.2-.1.3-.2.4-.2zM52.7 9.8l.5.9c-.1-.3-.3-.6-.5-.9zM19.5 11.6c-.2-.2-.4-.2-.6-.3 0 .2.3.3.6.3zM120.9 11.4c-.1.1-.2.2-.2.3.3-.1.3-.2.2-.3zM80.9 10.4h-.1s.1.1.2.1l-.1-.1zM92.6 10.4l-.2.2c.2-.1.2-.1.2-.2zM72.1 11.3c-.1.1-.3.2-.4.3l.4-.3z"
                  />
                  <path
                    className="st0"
                    d="M260 6c-1-.6-4.7-1.2-5.8.3-.2-.1.1-.3.2-.4-.9.2-2.2.1-3.6 0s-2.9-.2-4.2 0c-1 1.5-3.9-.6-4.8 1.4l.5-.4c.9.5-1.2 1.4-1.5 1.9-.8-1.2-.1-1-1-2l1.1.4-.3-1c-3.1 2.8-6.2-.9-8.2 1.1.1-.1.1-.3.2-.4-1.4-.5-2.3.8-3.3 1.2-.1-.5.6-.9 1.1-1.3-2.4-.3-6.4 1.2-9 .4-.9.7.4.9-.6 1.5-.8-.2-1.4-.7-.4-1.1-2.3-1.2-7.6 1-11.1-.2-1.8.8-.7 1.1-3.5 1.6.7-.5-.7-1.7 1-1.7l.2-.5c-2.8-.1-6.6-.3-8.1 1.2-.1-1.1-.5-.2-1.6-.8-.4.1 0 .2.2.2-1 .9-1.6-.1-2.3.1l.3-.2-2 .7c-.3-.2-.8-.4-.9-.7v.8c-1.1 0-.5-1-1.9-.8l.3.6c-.9-.4-2.2.4-2.4-.5 0-.2.1-.1.4-.1-1.3-1.2-3.5.3-5.1-.3l.4 1.3c-1.6.4-1-.3-.9-.7-1.1 0-1.3-.4-2.7-.6-.7.3-.4.5-.6.8l-1.5-.4 1-.7c-2.3 1.8-5.6-.4-7.2 1.2-.8-.4.8-.7.3-1-2.6-.9-6 1-8.2 0-3.6-1-7.8-.4-11.8-1.1l.1.3-2.9-.4c-.8.7-2.7.3-4 1.1.1-.3-.1-.7.2-.9-1.2.1-2.6.4-3.3-.1l.4-.3c-2.7-.3-6.4-.5-7.9.1-.9 0-.9-.6-1.1-1-1.6-.1-2.6.2-3.9.7-.3-.2-.7-.3-1-.6l-.6.8c-.6-.1-.1-.7-.6-.9-2.5.9-5.3-.1-7-.1l.2.4c-.7.3-2.1-.3-1.2-.7-3.4-.6-5.1 1.2-9.6.8-.6-1.5-4.1.3-4.8-1.4-1.9.4-3.2-.3-4.5.6 0-.2-.2-.2.1-.3-.8-.6-3.3-.2-5.3.2l-.1-.5c-.9 1.2-4.2.9-4.9 2-.2-.2.4-.5.7-.7-1-1.1-1.8.5-3.1.2.1-.3-.3-.6 0-.8-4.4-1.2-10.6.7-16.3-.1-1.6 0 .6 1.2-1.5 1.1-.6-.6 1-1.1-.3-1.4-.9.7-1.3.5-2.6.5.2-.4 0-.6.9-.9-.7-.5-3.1.9-4.5 0 .1.3-.2.5-.5.7-2.1 1-4.9-.9-5.1-.4 0 0-.7.2-.1.3-.8 0-1.9-.2-1.7-.7-.4.3-.8.8-1.4.8l.3-.6c-.4.1-.8.5-1.1.6l.6.4c-.9-.5-2.6.8-2.6-.4h.3l-1.7-.5c-.7.5-1.3 1-2.5.9-.5-1.3-2.9-.2-4.3-.3l.1-.4c-1.1.6-4 .4-3.5.6-1.1 0-2.6-.2-2-.6-.8.1-2.7.1-3.2.9l-1.8-1c-1 1.6-3.6-.5-3.6 1.2-1-.2-.8-.6-1.5-.9-1.4.9-2.8.8-4.2.7v-.2c-1.4-.1-3.1.8-5.1 1l-.5-1.2c-1 .2-1.3 1.2-2.3 1-.2-.2 0-.3.2-.3-1 .3-2.3.1-3.1-.2-1.5 1-2.7.7-3.9 1.8-1.3-1 1.7-.6.6-1.6-2.2-.4-4.4.4-6.7 1.1-.2-.2 0-.4.1-.7 0 0-1.2.9-2.2 1.8C.9 8.3 0 9.4.5 10c-.5.9-1.2 1.4.9 2 .6-.5 2.5-1.3 2.9-.4l.1-.9c2.6-.6.4 1.8 3.6 1.6l-.7-.3c.6-.1 1.1-.7 1.8-.5.2.2-.2.4-.5.6.9-.5 1.7-.9 2.6-1.4.1.5.1.8-.4 1.2 2.5-.2-.6-1.6 2.4-1.4.6.4-.2.6-.5.9 1.4.7 2.3-.1 3.8-.6.1.8-.9.7.3 1.2-.3-.4-.5-1.1.5-1.2-.4.8.7.4 1.6.5-.2-.3-.1-.6.2-.8.4-.1.8.1 1.4.1l-1.1-.7c1.5-.8 2.4.3 3.6.6-.1.1-.3.3-.5.3 1.2.3 2.5.9 4.1.1l-.3.1c2.9-.9-1-1.3 2.4-2.2 1.1.1-.4 2.6 2.1 1.6-1.3-.6 1.6-1.7 3.1-2L32.4 10c.6 0 1.6-.5 2-.3l-.1-.3c-.2-1.3 1.9.1 3-.7-1.3 1.8-1.4 1.5-1.6 3.2 1-1 2.2-1.9 4.1-1.8l-1.5 1.4c2.5.2 5.5-1.9 7.6-3-.5 1 .3 1.4-.6 2.2l2.4-.3-.7 1.1c1-1.2 2.1-.4 1.9-1.9-.3.2-.2.4-.7.3.1-.4.5-1.4 1.7-1.3.9.3-.5.6-.2 1 .8-.6.9.3 1.7-.1l-.8-.6c.6-.9 1.4-.1 2.2-.5-1 .4-.7.9-.3 1.4l-.1-.1c.8-.1 1.6-.7 2-.2l-.5 1.2.9-.9c.3.1.6.6 0 .8 2.8.7-.1-2.5 3.6-1.5 0 .5-.4.8-1.4.5-.2.7.1 1.1 1.1 1.4v.1c1.9 0 4.4 0 5.6-.8.4.3 0 .6-.4.9 2.1.4 2.8-.7 5 .1l-1-.4c1.4-.6 4-.8 5.3.1l-.4.3c1.3-.7 3.5.6 4 0-.6-.4 0-.6-.8-1l3.4-.7.2 1.2 1.8-.4c-.4-.5 2.4.4 2.5-.7 1 .4-.4.9-.8 1.4 1-.3 1.1.2 2.1-.5l1 1.1 2.6-.7c-.1.1 0 .2-.1.3 1.2-.9 3.1.6 4.6-.9-.1.1-.1.1-.1.2.9-.8 2.9-.2 3.7 0 1.4-.2.6-1 .6-1.4 3.9.4 2.7.3 6-.9 2 1.4-2.4 2.1.1 3 .4-.6 2.1-1.1 4.1-1.3 1.8.5 4.8.9 6.5 1.9l-.2-.9 2.6-.4-1.5 1.2c.4-.3 1.7-.8 2.6-1.2 2.7-.7 1.4 1.9 3.5.7.1.1.1.2.2.3.7-.6 2.4-.3 4.4-.5l-.7 1.1-1.3-.3c.7 1.1 2.1-.1 3.4 0 1.3-.3.7-1.3 1.4-1.6.5.1 1.2-.2 1.6.1 1.1.4.1 1.3-.3 1.8 1-1.1 1.4-.9 3.6-1.3.1.5-.1.8-.4.9.5-.1.9-.3 1.2-.8l.7.7c2.5 1 2.6-2 5.6-1.5-.8.6 2.6 0 3.5.7-1.1.1.4 1.6-.2 2.3 2.4.5 1-1.3 3-1.4l-.9 1.3c1.9-.5.5-.7 2.4-1.1-.5.4.8.4-.3.8 2.5.2 1.9.1 4.1.3l.2-1.3c.7-.1 1 .5 1.2.7-.3 0-.8-.1-.7.1.8 1.2 1.4-.6 2.4.5-.2-.4-.5-1 .4-1.1-.3.8 1.4.8 1.4 1.2-.6-.6 2-.2 2.1-1 1 .7-.4.6-.4 1.1.9-1 3.7 0 4.6-.6 0 .1.1.1.1.2 1.2-.6 3-.7 5.3-1.5l-.8.7c2.2.4 1.4-1.5 3.3-1.5-.4 1.1 3.1 0 2.2 1.2 1.1-.6 2.3-.8 3.1-1.7 1 .6-2.1 1.4-.6 1.8l1.6-.5.3.6c.1-.4 1.5-.4 1.4-.8.2.7.9 1.2.8 1.8 1-.2 2.4.5 3.3-.1l.1.3c1-1.3 3.1-.2 3.6-1.5l.6.7c1.5-.1 1.3-1.5 2-1.8.6 0 1.4-.2 2 0-2 .8 1 1.1 1.4 1.6.8 0 3.1 0 3.7-.7-1 .7-.4 1.2-2.1 1.3.9 1.3 2.6-.2 4.5-.1v.6c2.7-.4 2.8-1.5 4-2.5.3.8.1 1-.7 1.7 1.8.5 4.7-.1 6.7 0 .6.5.2.9-.5 1.1 2.1-.6 4.7.1 6-1.2-.5.5.9.3 1.6.6 0-.3.1-.6.2-.6 1.3-.6 4.1-1.1 5.6-.7l-.5.4c1.7.1 3-.5 4.3-.9 1.3-.4 2.6-.8 4.5-.4.7.3-.7 1.1.7 1 .7-.5.4-1.5 2.2-1.3l-.1.9 1.2-.9c-.7-.7-2.6-.4-1.3-1.2 1.6.8 1.3-.9 3.3 0-.4.1-1 .8-1.3 1.2 2 .4 3.4.1 4.8-.1 1.4-.3 2.8-.6 4.9-.2 2-.8 4.6-1.2 5.9-1.9 0 .9 0 1.7-.8 2.4 1.8 0 2.4-2.1 3.7-.9.7-1.3 4.7-1.2 5-3l2-.8z"
                  />
                  <path
                    className="st0"
                    d="M58.1 11.1c-1 0-1.9 0-2.3.2.2.2 2.3.6 2.3-.2zM208.2 13.3c-.1 0-.3.1-.4.1.1 0 .3 0 .4-.1zM216.3 12.9c-.1-.1-.2-.2-.4-.3 0 .3.1.5.4.3zM132.6 11.5zM178.5 13.7c.7-.4 1-.7 1-1-.4.1-.7.3-1 1zM163 12.6c-.1.1-.2.1-.3.2.3-.1.3-.2.3-.2zM130.2 12c.7-.4 1.6-.3 2.4-.5-.7.2-1.9-.3-2.4.5zM226.1 11.4l-.7.6.8-.4zM218.6 12c-.3-.1-1.7.3-1.3.6.4-.3.9-.5 1.3-.6zM189.6 11.4l-.3.6.7-.5z"
                  />
                </svg>
                <span className="relative px-2 text-blue-800 dark:text-indigo-200">workflow</span>
              </span>
            </h2>
            <p className="mb-12 mt-6 text-gray-600 dark:text-gray-400 md:mx-auto md:w-5/6 lg:w-1/2">
              Saepe nulla ab nobis itaque corporis fuga illo doloribus sequi esse aspernatur impedit nihil quisquam,
              voluptates placeat architecto adipisci id cum enim.
            </p>
            <a
              href="contact.html"
              className="dark:before:bg-primaryLight relative mx-auto flex h-11 w-max items-center justify-center px-6 before:absolute before:inset-0 before:rounded-full before:bg-primary before:transition-transform before:duration-300 active:duration-75 active:before:scale-95"
            >
              <span className="relative text-base font-semibold text-white dark:text-gray-900">Get started</span>
            </a>
          </div>
        </div>
      </div> */}
      <ProvenSuccess />
    </div>
  );
}
