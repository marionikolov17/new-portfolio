import Image from 'next/image';
import { Section, SectionHeader } from '@/components/ui/section';
import Reveal from '@/components/ui/reveal';

export default function AboutSection() {
  return (
    <Section id="about">
      <SectionHeader title="About Me" index="01" />

      <div className="flex w-full flex-col-reverse gap-y-10 md:flex-row md:items-center md:gap-x-12">
        <Reveal className="flex max-w-full grow flex-col gap-y-6 text-lg leading-relaxed md:max-w-[58%]">
          <p>
            Hello! I am{' '}
            <span className="font-semibold text-fg">Mario Nikolov</span>, an AI
            Application Engineer at <span className="text-accent">SAP</span>. I
            build custom{' '}
            <span className="text-accent">enterprise applications</span> and{' '}
            <span className="text-accent">agentic systems</span> that bring AI
            into core business processes. What drives me is solving problems
            with real business value, in a structured and deliberate way.
          </p>
          <p className="text-fg-subtle">
            I care about understanding the <em>why</em> behind a problem before
            writing code - and I learn fast, which is what lets me move quickly
            in collaborative, high-stakes engineering environments.
          </p>
        </Reveal>

        <Reveal
          delay={0.15}
          className="flex grow justify-center md:justify-end"
        >
          <figure>
            <div className="group relative">
              {/* Offset accent frame */}
              <div className="absolute -right-4 -bottom-4 hidden h-full w-full rounded-2xl border border-accent/30 sm:block" />

              <div className="relative z-10 aspect-[4/5] w-60 overflow-hidden rounded-2xl border border-border-strong bg-surface-raised shadow-2xl sm:w-72">
                <Image
                  src="/images/mario-headshot-2026.png"
                  alt="AI-generated portrait of Mario Nikolov"
                  width={576}
                  height={720}
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-canvas/40 to-transparent" />
              </div>
            </div>
            {/* AI disclosure (EU AI Act, Art. 50). Keep it visible while the
              portrait is AI-generated. */}
            <figcaption className="mt-4 text-center text-sm text-fg-subtle sm:mt-8">
              AI-generated portrait
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </Section>
  );
}
