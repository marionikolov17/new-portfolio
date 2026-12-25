'use client';
import { useNavigation } from '@/context/navigation-context';
import { cn } from '@/lib/cn';
import Navigation from './navigation';
import SideRails from './side-rails';

/**
 * Site chrome shared by every page. Page content is passed in as children,
 * so it can stay server-rendered.
 */
export default function SiteShell({ children }: { children: React.ReactNode }) {
  const { isNavOpen } = useNavigation();

  return (
    <div className="flex min-h-screen w-full items-start overflow-x-hidden">
      <Navigation />
      {/* Kept outside the transformed wrapper: a transform/filter on an
          ancestor would break `position: fixed`. */}
      <SideRails inactive={isNavOpen} />
      <div
        inert={isNavOpen}
        className={cn(
          'min-h-screen w-full transition duration-300 ease-in-out',
          isNavOpen && 'translate-x-32 blur-xs',
        )}
      >
        {children}
      </div>
    </div>
  );
}
