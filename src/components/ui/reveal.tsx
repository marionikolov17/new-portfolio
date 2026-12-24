'use client';
import { motion } from 'framer-motion';
import { fadeUp } from '@/lib/motion';

/**
 * Fades its content in once when it scrolls into view.
 * The only scroll-reveal animation on the site — use it instead of
 * hand-written motion variants.
 */
export default function Reveal({
  delay = 0,
  className,
  children,
}: {
  delay?: number;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      className={className}
      variants={fadeUp}
      custom={delay}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
    >
      {children}
    </motion.div>
  );
}
