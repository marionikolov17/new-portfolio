import type { Metadata } from 'next';
import Footer from '@/components/site/footer';
import Container from '@/components/ui/container';
import { site } from '@/constants/site';
import PostList from '@/features/blog/components/post-list';
import { getPublishedPosts } from '@/features/blog/posts/queries';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Blog',
  description: `Articles by ${site.name}, ${site.role}.`,
  alternates: { canonical: '/blog' },
};

export default async function BlogPage() {
  const posts = await getPublishedPosts();

  return (
    <>
      <main className="min-h-screen py-24 sm:py-32">
        <Container>
          <h1 className="mb-12 text-4xl font-bold text-fg sm:text-5xl">Blog</h1>
          <PostList posts={posts} />
        </Container>
      </main>
      <Footer />
    </>
  );
}
