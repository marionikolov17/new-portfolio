import { IoArrowUp } from 'react-icons/io5';
import { site } from '@/constants/site';
import Container from '@/components/ui/container';
import { ButtonLink } from '@/components/ui/button';

export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <Container className="flex flex-col items-center justify-between gap-4 py-8 md:flex-row">
        <p className="text-sm text-fg-subtle">
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
        <ButtonLink href="#top" variant="secondary" size="sm">
          Back to top
          <IoArrowUp aria-hidden />
        </ButtonLink>
      </Container>
    </footer>
  );
}
