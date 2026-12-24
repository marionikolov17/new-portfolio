import { IoMail } from 'react-icons/io5';
import { FiArrowUpRight } from 'react-icons/fi';
import { site } from '@/constants/site';
import { Section, SectionHeader } from '@/components/ui/section';
import Reveal from '@/components/ui/reveal';
import { ButtonLink } from '@/components/ui/button';

export default function ContactSection() {
  return (
    <Section id="contact">
      <SectionHeader title="Get In Touch" index="04" />

      <Reveal className="flex flex-col items-center gap-y-8 text-center">
        <p className="text-4xl leading-tight font-bold text-fg md:text-5xl lg:text-6xl">
          Want to <span className="text-accent">talk?</span>
        </p>
        <p className="max-w-2xl text-lg leading-relaxed md:text-xl">
          Have a project in mind or just want to chat? I&apos;d love to hear
          from you. Feel free to reach out for collaborations, questions, or
          just to say hello.
        </p>
        <ButtonLink href={`mailto:${site.email}`} size="lg">
          <IoMail aria-hidden className="text-xl" />
          Say Hello
          <FiArrowUpRight aria-hidden />
        </ButtonLink>
      </Reveal>
    </Section>
  );
}
