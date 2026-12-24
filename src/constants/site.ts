import type { IconType } from 'react-icons';
import { IoLogoGithub, IoLogoInstagram, IoLogoLinkedin } from 'react-icons/io5';

export const site = {
  name: 'Mario Nikolov',
  role: 'AI Application Engineer',
  description:
    'I specialize in designing and developing complex systems and applications. I always try to look for what is happening behind the scenes, creating scalable solutions that make a difference.',
  url: 'https://www.marionikolovdev.com',
  email: 'marionikolovdev@gmail.com',
} as const;

export const socials: { label: string; href: string; Icon: IconType }[] = [
  {
    label: 'GitHub',
    href: 'https://github.com/marionikolov17',
    Icon: IoLogoGithub,
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/marionikolovdev',
    Icon: IoLogoLinkedin,
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/marionikolov17',
    Icon: IoLogoInstagram,
  },
];
