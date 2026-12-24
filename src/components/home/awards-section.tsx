import Image from 'next/image';
import { IoTrophy } from 'react-icons/io5';
import { awards } from '@/constants/awards';
import { Section, SectionHeader } from '@/components/ui/section';
import Reveal from '@/components/ui/reveal';
import Card from '@/components/ui/card';
import Tag, { TagList } from '@/components/ui/tag';
import SmartLink from '@/components/ui/smart-link';

type Award = (typeof awards)[number];

export default function AwardsSection() {
  return (
    <Section id="awards">
      <SectionHeader title="Awards" index="02" />
      <div className="space-y-8">
        {awards.map((award) => (
          <Reveal key={award.title}>
            <AwardCard {...award} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function AwardCard({
  title,
  event,
  issuer,
  issuerLink,
  date,
  imageUrl,
  description,
  tags,
}: Award) {
  return (
    <Card interactive className="flex flex-col gap-8 lg:flex-row">
      <div className="w-full shrink-0 lg:w-2/5">
        <div className="relative aspect-[3/2] overflow-hidden rounded-xl border border-border bg-canvas/60">
          <Image
            src={imageUrl}
            alt={`${event} - ${title}`}
            fill
            className="object-contain p-4 drop-shadow-2xl"
            sizes="(max-width: 1024px) 100vw, 40vw"
          />
        </div>
      </div>

      <div className="flex grow flex-col justify-center">
        <div className="mb-3 flex items-center gap-2">
          <Tag className="uppercase tracking-wider">
            <IoTrophy aria-hidden className="text-sm" />
            {date}
          </Tag>
          <span
            aria-hidden
            className="h-px flex-1 bg-gradient-to-r from-accent/40 to-transparent"
          />
        </div>

        <h3 className="text-2xl font-bold text-fg md:text-3xl">{title}</h3>

        <p className="mt-1 flex flex-wrap items-center gap-x-2 text-lg">
          <span>{event}</span>
          <span aria-hidden className="text-fg-subtle">
            &middot;
          </span>
          <SmartLink
            href={issuerLink}
            className="text-accent transition-colors duration-200 hover:text-accent-hover"
          >
            {issuer}
          </SmartLink>
        </p>

        <div className="mt-4 flex flex-col gap-y-4 text-lg leading-relaxed">
          {description.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-6">
          <TagList items={tags} />
        </div>
      </div>
    </Card>
  );
}
