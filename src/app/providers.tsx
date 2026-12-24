'use client';
import { NavigationProvider } from '@/context/navigation-context';

export default function Providers({ children }: { children: React.ReactNode }) {
  return <NavigationProvider>{children}</NavigationProvider>;
}
