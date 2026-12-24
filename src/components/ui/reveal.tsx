'use client';
import { useEffect, useRef } from 'react';

/**
 * Fades its content in once when it scrolls into view.
 * The only scroll-reveal animation on the site.
 *
 * The server-rendered HTML is visible. Content is only hidden once this effect
 * runs, and only while it is still below the viewport, so nothing stays
 * invisible when JavaScript is slow or fails.
 */
export default function Reveal({
  delay = 0,
  className,
  children,
}: {
  /** Seconds. */
  delay?: number;
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (element.getBoundingClientRect().top < window.innerHeight) return;

    element.style.opacity = '0';

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        element.style.opacity = '';
        element.animate(
          [
            { opacity: 0, transform: 'translateY(24px)' },
            { opacity: 1, transform: 'none' },
          ],
          {
            duration: 600,
            delay: delay * 1000,
            easing: 'cubic-bezier(0.25, 0.25, 0, 1)',
            fill: 'backwards',
          },
        );
      },
      { rootMargin: '0px 0px -80px 0px' },
    );
    observer.observe(element);

    return () => {
      observer.disconnect();
      element.style.opacity = '';
    };
  }, [delay]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
