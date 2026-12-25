import { IoArrowForward } from 'react-icons/io5';
import { site } from '@/constants/site';
import Container from '@/components/ui/container';
import { ButtonLink } from '@/components/ui/button';

// First word of the role gets the accent colour.
const [roleAccent, ...roleRest] = site.role.split(' ');

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative flex min-h-svh w-full items-center overflow-hidden py-24"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-canvas via-surface to-canvas opacity-50" />

      <Container className="relative z-10 flex flex-col gap-y-4">
        <p className="mb-2 text-lg font-medium text-fg-muted motion-safe:animate-fade-up sm:mb-4">
          Hi, my name is
        </p>

        <h1 className="text-4xl font-bold text-fg [animation-delay:100ms] motion-safe:animate-fade-up sm:text-6xl lg:text-7xl">
          {site.name}
        </h1>

        <p className="text-3xl font-bold text-fg-muted [animation-delay:200ms] motion-safe:animate-fade-up sm:text-5xl lg:text-6xl">
          <span className="text-accent">{roleAccent}</span> {roleRest.join(' ')}
        </p>

        <p className="mt-2 max-w-xl text-lg leading-relaxed text-fg-subtle [animation-delay:300ms] motion-safe:animate-fade-up sm:mt-4">
          {site.description}
        </p>

        <div className="mt-8 [animation-delay:400ms] motion-safe:animate-fade-up">
          <ButtonLink href="#about">
            More About Me
            <IoArrowForward
              aria-hidden
              className="transition-transform duration-200 group-hover:translate-x-1"
            />
          </ButtonLink>
        </div>
      </Container>

      {/* Scroll indicator */}
      <div
        aria-hidden
        className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex"
      >
        <span className="text-sm text-fg-subtle">Scroll to explore</span>
        <div className="flex h-10 w-6 justify-center rounded-full border-2 border-fg-subtle">
          <div className="mt-2 h-3 w-1 rounded-full bg-fg-subtle motion-safe:animate-scroll-hint" />
        </div>
      </div>
    </section>
  );
}
