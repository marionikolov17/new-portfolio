'use client';
import { MotionConfig } from 'framer-motion';
import { NavigationProvider } from '@/context/navigation-context';

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    // Respect the OS "reduce motion" setting for every framer-motion animation.
    <MotionConfig reducedMotion="user">
      <NavigationProvider>{children}</NavigationProvider>
    </MotionConfig>
  );
}
