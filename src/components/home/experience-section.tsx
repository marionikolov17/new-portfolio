import { experienceCards } from '@/constants/experience-cards';
import { Section, SectionHeader } from '@/components/ui/section';
import Reveal from '@/components/ui/reveal';
import { TagList } from '@/components/ui/tag';
import SmartLink from '@/components/ui/smart-link';

type Experience = (typeof experienceCards)[number];

export default function ExperienceSection() {
  return (
    <Section id="experience">
      <SectionHeader title="Experience" index="03" />

      <ol className="relative space-y-4">
        {/* Timeline line */}
        <span
          aria-hidden
          className="absolute top-0 bottom-0 left-4 hidden w-0.5 bg-gradient-to-b from-accent/40 via-accent/20 to-accent/40 md:block"
        />
        {experienceCards.map((item) => (
          <li key={item.period} className="relative">
            <span
              aria-hidden
              className="absolute top-6 left-2 z-10 hidden h-4 w-4 rounded-full border-4 border-canvas bg-accent md:block"
            />
            <Reveal className="md:ml-12">
              <ExperienceItem {...item} />
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}

function ExperienceItem({
  period,
  jobTitle,
  companyName,
  companyLink,
  description,
  technologies,
}: Experience) {
  return (
    <article className="flex w-full flex-col gap-4 rounded-lg p-4 transition-colors duration-200 hover:bg-surface-raised/50 sm:flex-row">
      <p className="w-full shrink-0 text-sm font-medium text-fg-subtle sm:w-48">
        {period}
      </p>

      <div className="flex grow flex-col">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-2">
          <h3 className="text-xl font-bold text-fg">{jobTitle}</h3>
          <SmartLink
            href={companyLink}
            className="w-fit text-lg text-accent transition-colors duration-200 hover:text-accent-hover"
          >
            {companyName}
          </SmartLink>
        </div>

        <div className="mt-3 flex flex-col gap-y-4 text-lg leading-relaxed">
          {description.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        {technologies.length > 0 && (
          <div className="mt-6">
            <TagList items={technologies} />
          </div>
        )}
      </div>
    </article>
  );
}
