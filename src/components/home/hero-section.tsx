'use client';
import { motion } from 'framer-motion';
import { IoArrowForward } from 'react-icons/io5';
import useFloatingBackground from '@/hooks/useFloatingBackground';
import { fadeUp, stagger } from '@/lib/motion';
import Container from '@/components/ui/container';
import { ButtonLink } from '@/components/ui/button';

export default function HeroSection() {
  const { containerRef } = useFloatingBackground();

  return (
    <section
      id="hero"
      className="relative flex h-screen w-full items-center overflow-hidden"
    >
      {/* Floating 3D background */}
      <div
        ref={containerRef}
        aria-hidden
        className="pointer-events-none absolute inset-0"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-canvas via-surface to-canvas opacity-50" />

      <Container className="relative z-10">
        <motion.div
          className="flex flex-col gap-y-4"
          variants={stagger(0.3, 0.2)}
          initial="hidden"
          animate="visible"
        >
          <motion.p
            variants={fadeUp}
            className="mb-2 text-lg font-medium text-fg-muted sm:mb-4"
          >
            Hi, my name is
          </motion.p>

          <motion.h1
            variants={fadeUp}
            className="text-4xl font-bold text-fg sm:text-6xl lg:text-7xl"
          >
            Mario Nikolov
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="text-3xl font-bold text-fg-muted sm:text-5xl lg:text-6xl"
          >
            <span className="text-accent">Software</span> Developer
          </motion.p>

          <motion.p
            variants={fadeUp}
            className="mt-2 max-w-xl text-lg leading-relaxed text-fg-subtle sm:mt-4"
          >
            I specialize in designing and developing complex systems and
            applications. I always try to look for what is happening behind the
            scenes, creating scalable solutions that make a difference.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-8">
            <ButtonLink href="#about">
              Explore My Work
              <IoArrowForward
                aria-hidden
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </ButtonLink>
          </motion.div>
        </motion.div>
      </Container>

      {/* Scroll indicator */}
      <motion.div
        aria-hidden
        className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 0.6 }}
      >
        <span className="text-sm text-fg-subtle">Scroll to explore</span>
        <motion.div
          className="flex h-10 w-6 justify-center rounded-full border-2 border-fg-subtle"
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <motion.div
            className="mt-2 h-3 w-1 rounded-full bg-fg-subtle"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
