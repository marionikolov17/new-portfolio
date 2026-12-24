import type { Metadata } from 'next';
import Container from '@/components/ui/container';
import { ButtonLink } from '@/components/ui/button';

export const metadata: Metadata = {
  title: 'Page not found',
};

/** Replaces Next's built-in 404, whose inline styles override the dark canvas. */
export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center">
      <Container className="flex flex-col items-start gap-4">
        <p className="text-lg font-medium text-accent">404</p>
        <h1 className="text-4xl font-bold text-fg sm:text-6xl">
          Page not found
        </h1>
        <p className="max-w-xl text-lg leading-relaxed text-fg-muted">
          The page you are looking for does not exist or has been moved.
        </p>
        <ButtonLink href="/" className="mt-4">
          Back to home
        </ButtonLink>
      </Container>
    </main>
  );
}
