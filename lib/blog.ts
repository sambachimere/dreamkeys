import "server-only";

import fs from "fs";
import path from "path";
import matter from "gray-matter";

const BLOG_CONTENT_DIR = path.join(process.cwd(), "content", "blog");
const VALID_EXTENSIONS = new Set([".mdx", ".md"]);

export interface BlogAuthor {
  name: string;
  picture?: string | null;
}

export interface BlogCoverImage {
  src: string;
  alt?: string;
}

export interface BlogPostMeta {
  slug: string;
  title: string;
  excerpt?: string | null;
  coverImage?: BlogCoverImage | null;
  date: string;
  author?: BlogAuthor | null;
  draft?: boolean;
}

export interface BlogPost extends BlogPostMeta {
  content: string;
}

function normalizeCoverImage(raw: unknown, fallbackAlt?: string): BlogCoverImage | null {
  if (!raw) return null;
  if (typeof raw === "string") {
    return { src: raw, alt: fallbackAlt || "" };
  }
  if (typeof raw === "object" && "src" in raw && typeof (raw as { src: unknown }).src === "string") {
    const obj = raw as { src: string; alt?: string };
    return { src: obj.src, alt: obj.alt || fallbackAlt || "" };
  }
  return null;
}

function normalizeAuthor(raw: unknown): BlogAuthor | null {
  if (!raw) return null;
  if (typeof raw === "string") {
    return { name: raw, picture: null };
  }
  if (typeof raw === "object" && "name" in raw && typeof (raw as { name: unknown }).name === "string") {
    const obj = raw as { name: string; picture?: string | null };
    return { name: obj.name, picture: obj.picture || null };
  }
  return null;
}

function parsePostFile(filePath: string, slug: string): BlogPost {
  const fileContents = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(fileContents);

  const title = typeof data.title === "string" && data.title.trim() ? data.title.trim() : "Untitled";
  const rawDate = data.date instanceof Date ? data.date.toISOString() : String(data.date || new Date().toISOString());

  return {
    slug,
    title,
    excerpt: typeof data.excerpt === "string" ? data.excerpt : null,
    coverImage: normalizeCoverImage(data.coverImage, title),
    date: rawDate,
    author: normalizeAuthor(data.author),
    draft: Boolean(data.draft),
    content,
  };
}

function getBlogFiles(): { slug: string; filePath: string }[] {
  if (!fs.existsSync(BLOG_CONTENT_DIR)) {
    return [];
  }

  return fs
    .readdirSync(BLOG_CONTENT_DIR)
    .filter((fileName) => VALID_EXTENSIONS.has(path.extname(fileName).toLowerCase()))
    .map((fileName) => ({
      slug: fileName.replace(/\.(mdx|md)$/i, ""),
      filePath: path.join(BLOG_CONTENT_DIR, fileName),
    }));
}

export function getAllPosts(): BlogPostMeta[] {
  const includeDrafts = process.env.NODE_ENV !== "production";

  return getBlogFiles()
    .map(({ slug, filePath }) => {
      const { content: _content, ...meta } = parsePostFile(filePath, slug);
      return meta;
    })
    .filter((post) => includeDrafts || !post.draft)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getAllPostSlugs(): { slug: string }[] {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export function getHeroPost(): BlogPostMeta | null {
  return getAllPosts()[0] || null;
}

export function getMorePosts(skipSlug: string, limit = 100): BlogPostMeta[] {
  return getAllPosts()
    .filter((post) => post.slug !== skipSlug)
    .slice(0, limit);
}

export function getPostBySlug(slug: string): BlogPost | null {
  const includeDrafts = process.env.NODE_ENV !== "production";
  const match = getBlogFiles().find((file) => file.slug === slug);

  if (!match) {
    return null;
  }

  const post = parsePostFile(match.filePath, match.slug);
  if (post.draft && !includeDrafts) {
    return null;
  }

  return post;
}
