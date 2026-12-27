import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { IoArrowBack } from 'react-icons/io5';
import Footer from '@/components/site/footer';
import { ButtonLink } from '@/components/ui/button';
import Container from '@/components/ui/container';
import { TagList } from '@/components/ui/tag';
import { openGraph } from '@/constants/open-graph';
import { site } from '@/constants/site';
import Markdown from '@/features/blog/components/markdown';
import PostDate from '@/features/blog/components/post-date';
import PostStructuredData from '@/features/blog/components/post-structured-data';
import {
  getPublishedPost,
  getPublishedPosts,
} from '@/features/blog/posts/queries';

export const revalidate = 3600;

type Props = { params: Promise<{ slug: string }> };

/** Builds every published post. Later ones are built and cached on the first visit. */
export async function generateStaticParams() {
  const posts = await getPublishedPosts();
  return posts.map(({ slug }) => ({ slug }));
}

async function loadPost(params: Props['params']) {
  const { slug } = await params;
  return (await getPublishedPost(slug)) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await loadPost(params);

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      ...openGraph,
      type: 'article',
      publishedTime: post.published_at,
      modifiedTime: post.updated_at,
      authors: [site.url],
      tags: post.tags,
    },
  };
}

export default async function PostPage({ params }: Props) {
  const post = await loadPost(params);

  return (
    <>
      <PostStructuredData post={post} />
      <main className="min-h-screen py-24 sm:py-32">
        <Container size="prose">
          <ButtonLink href="/blog" variant="ghost" className="mb-8">
            <IoArrowBack aria-hidden />
            All posts
          </ButtonLink>
          <article>
            <header className="mb-12 space-y-4 break-words">
              <h1 className="text-4xl font-bold text-fg sm:text-5xl">
                {post.title}
              </h1>
              <PostDate iso={post.published_at} />
              <TagList items={post.tags} />
            </header>
            <Markdown>{post.content}</Markdown>
          </article>
        </Container>
      </main>
      <Footer />
    </>
  );
}
