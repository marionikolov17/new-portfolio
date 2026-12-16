import Image from 'next/image';
import { IoLogoGithub } from 'react-icons/io5';
import { FiArrowUpRight } from 'react-icons/fi';
import { projects } from '@/constants/projects';
import { cn } from '@/lib/cn';
import { Section, SectionHeader } from '@/components/ui/section';
import Reveal from '@/components/ui/reveal';
import { TagList } from '@/components/ui/tag';
import { ButtonLink } from '@/components/ui/button';

type Project = (typeof projects)[number];

export default function ProjectsSection() {
  return (
    <Section id="projects">
      <SectionHeader title="Projects" index="04" />
      <div className="space-y-20">
        {projects.map((project, index) => (
          <Reveal key={project.title}>
            <ProjectItem {...project} reversed={index % 2 !== 0} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function ProjectItem({
  type,
  title,
  description,
  imageUrl,
  technologies,
  links,
  reversed,
}: Project & { reversed: boolean }) {
  return (
    <article
      className={cn(
        'group/project flex w-full flex-col gap-8 lg:flex-row',
        reversed && 'lg:flex-row-reverse',
      )}
    >
      <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-border shadow-2xl lg:w-1/2">
        <Image
          src={imageUrl}
          alt={`Screenshot of ${title}`}
          fill
          className="object-cover transition-transform duration-500 group-hover/project:scale-105"
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
      </div>

      <div className="flex w-full flex-col justify-center gap-y-6 lg:w-1/2">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <span className="text-sm font-semibold tracking-widest text-accent uppercase">
              {type}
            </span>
            <span
              aria-hidden
              className="h-px flex-1 bg-gradient-to-r from-accent/50 to-transparent"
            />
          </div>
          <h3 className="text-3xl font-bold text-fg lg:text-4xl">{title}</h3>
        </div>

        <p className="text-lg leading-relaxed">{description}</p>

        <TagList items={technologies} />

        <div className="flex items-center gap-6 pt-2">
          {links.github && (
            <ButtonLink href={links.github} variant="ghost">
              <IoLogoGithub aria-hidden className="h-5 w-5" />
              View Code
            </ButtonLink>
          )}
          <ButtonLink href={links.demo}>
            Live Demo
            <FiArrowUpRight
              aria-hidden
              className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </ButtonLink>
        </div>
      </div>
    </article>
  );
}
