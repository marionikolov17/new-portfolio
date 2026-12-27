'use client';
import Link from 'next/link';
import { useCallback, useEffect, useRef } from 'react';
import type { IconType } from 'react-icons';
import {
  IoBriefcaseOutline,
  IoGitBranchOutline,
  IoHomeOutline,
  IoInformationCircleOutline,
  IoMailOutline,
  IoTrophyOutline,
} from 'react-icons/io5';
import { useNavigation } from '@/context/navigation-context';
import useClickOutside from '@/hooks/use-click-outside';
import { site } from '@/constants/site';
import BurgerMenuIcon from './burger-menu-icon';

// Root-relative anchors so the links keep working from any route.
const navItems: { href: string; label: string; Icon: IconType }[] = [
  { href: '/#hero', label: 'Home', Icon: IoHomeOutline },
  { href: '/#about', label: 'About Me', Icon: IoInformationCircleOutline },
  { href: '/#awards', label: 'Awards', Icon: IoTrophyOutline },
  { href: '/#experience', label: 'Experience', Icon: IoBriefcaseOutline },
  { href: '/#contact', label: 'Contact', Icon: IoMailOutline },
];

export default function Navigation() {
  const navRef = useRef<HTMLElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);
  const { isNavOpen, closeNav } = useNavigation();

  const handleClickOutside = useCallback(
    (event: MouseEvent) => {
      if (isNavOpen && !burgerRef.current?.contains(event.target as Node)) {
        closeNav();
      }
    },
    [isNavOpen, closeNav],
  );

  useClickOutside(navRef, handleClickOutside);

  useEffect(() => {
    if (!isNavOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      closeNav();
      // The menu becomes inert, so hand focus back to its toggle.
      burgerRef.current?.focus();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isNavOpen, closeNav]);

  return (
    <>
      <div
        className={`${isNavOpen ? 'fixed' : 'absolute'} top-0 left-0 z-50 mx-8 lg:fixed`}
      >
        <BurgerMenuIcon ref={burgerRef} />
      </div>
      <nav
        id="site-navigation"
        aria-label="Main"
        ref={navRef}
        inert={!isNavOpen}
        className={`fixed top-0 left-0 z-40 h-dvh w-64 transition-transform duration-300 ease-in-out ${isNavOpen ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className="flex h-full w-full flex-col bg-surface-raised">
          <ul className="mt-24 flex min-h-0 grow flex-col gap-y-3 overflow-y-auto px-4">
            {navItems.map(({ href, label, Icon }) => (
              <li key={href}>
                <Link
                  href={href}
                  onClick={closeNav}
                  className="flex w-full items-center gap-x-4 rounded-lg px-4 py-2.5 text-fg transition-colors duration-200 hover:bg-surface-hover"
                >
                  <Icon className="text-xl" aria-hidden />
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex h-20 w-full shrink-0 items-center gap-x-4 bg-surface p-4">
            <div className="flex h-full w-14 items-center justify-center rounded-lg border border-border-strong">
              <IoGitBranchOutline className="h-5 w-5 text-fg" aria-hidden />
            </div>
            <div className="flex flex-col gap-y-1">
              <p className="text-sm text-fg">{site.name}</p>
              <p className="text-xs text-fg-subtle">{site.role}</p>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
