import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Footer from '@/components/site/footer';
import Container from '@/components/ui/container';
import SmartLink from '@/components/ui/smart-link';
import { site } from '@/constants/site';

const title = 'Privacy Notice';
const description = `How ${site.name} handles personal data on this website.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/privacy' },
};

/** Update this whenever the content below changes. */
const lastUpdated = { iso: '2026-12-24', label: '24 December 2026' };

export default function PrivacyPage() {
  return (
    <>
      <main className="py-24 sm:py-32">
        <Container size="prose">
          <h1 className="text-4xl font-bold text-fg sm:text-5xl">{title}</h1>
          <p className="mt-4 text-sm text-fg-subtle">
            Last updated:{' '}
            <time dateTime={lastUpdated.iso}>{lastUpdated.label}</time>
          </p>

          <div className="mt-12 space-y-12 text-lg leading-relaxed">
            <p>
              This is a personal portfolio. It has no accounts, contact forms or
              advertising, and it does not set cookies. This notice explains the
              limited personal data that is still processed when you visit or
              contact me.
            </p>

            <PrivacySection title="Who is responsible">
              <p>
                {site.name} is the controller of the personal data described
                here. For any privacy question or request, write to{' '}
                <TextLink href={`mailto:${site.email}`}>{site.email}</TextLink>.
              </p>
            </PrivacySection>

            <PrivacySection title="What is processed and why">
              <h3 className="font-semibold text-fg">Hosting</h3>
              <p>
                The site is hosted by Vercel. To deliver pages and keep the site
                secure, Vercel processes technical data such as your IP address,
                browser details and the page requested.
              </p>

              <h3 className="font-semibold text-fg">Visitor statistics</h3>
              <p>
                I use Vercel Web Analytics to see how the site is used. It
                records the page address, the time of the visit, the page that
                referred you, your approximate location, and your browser,
                operating system and device type. It does not use cookies.
                Visits are told apart by a hash created from the incoming
                request, not by your name or an account.
              </p>

              <h3 className="font-semibold text-fg">Email</h3>
              <p>
                If you email me, I receive your address and whatever you include
                in the message, and I use them to reply. My mailbox is provided
                by Google (Gmail).
              </p>
            </PrivacySection>

            <PrivacySection title="Legal basis">
              <p>
                I rely on legitimate interests (Article 6(1)(f) GDPR): running a
                secure website, understanding how it is used, and answering
                messages. If you contact me about entering into a contract, the
                basis is taking steps at your request before a contract (Article
                6(1)(b) GDPR). You are not required to provide any data, but I
                cannot reply without a contact address.
              </p>
            </PrivacySection>

            <PrivacySection title="Who receives the data">
              <p>
                Vercel Inc. (hosting and statistics) and Google (email) receive
                the data described above. I do not sell personal data or share
                it for advertising.
              </p>
              <p>
                Data may be processed in the United States. Vercel states that
                it is certified under the EU-U.S. Data Privacy Framework and
                uses standard contractual clauses or other legal mechanisms for
                transfers. See the{' '}
                <TextLink href="https://vercel.com/legal/privacy-notice">
                  Vercel Privacy Notice
                </TextLink>{' '}
                and the{' '}
                <TextLink href="https://policies.google.com/privacy">
                  Google Privacy Policy
                </TextLink>
                , or email me for more information.
              </p>
            </PrivacySection>

            <PrivacySection title="How long it is kept">
              <ul className="list-disc space-y-3 pl-6">
                <li>
                  Statistics: Vercel discards visitor sessions after 24 hours.
                  Recorded page views are stored for the reporting period of the
                  hosting plan (between 1 and 24 months), and Vercel may keep
                  them longer.
                </li>
                <li>
                  Hosting data: for the periods Vercel sets, as described in its
                  privacy notice.
                </li>
                <li>
                  Emails: for as long as needed to handle the conversation and
                  any follow-up, or longer if the law requires it.
                </li>
              </ul>
            </PrivacySection>

            <PrivacySection title="Your rights">
              <p>
                Under the GDPR you can ask for access to your personal data, and
                for its correction, deletion, restriction or, where applicable,
                transfer to another provider.
              </p>
              <p className="font-semibold text-fg">
                You can also object at any time to processing based on
                legitimate interests, including visitor statistics.
              </p>
              <p>
                To use any of these rights, email me. As statistics are not
                linked to your name, I may be unable to identify which records
                relate to you.
              </p>
              <p>
                You can complain to the data protection authority where you live
                or work, or where you think the problem occurred. In Bulgaria
                this is the{' '}
                <TextLink href="https://www.cpdp.bg/">
                  Commission for Personal Data Protection
                </TextLink>
                .
              </p>
            </PrivacySection>

            <PrivacySection title="Automated decisions and external links">
              <p>
                I do not use your data for automated decision-making or
                profiling. Links to other websites, such as GitHub, LinkedIn and
                Instagram, lead to services with their own privacy policies.
              </p>
            </PrivacySection>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}

function PrivacySection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-bold text-fg">{title}</h2>
      {children}
    </section>
  );
}

function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <SmartLink
      href={href}
      className="text-accent underline underline-offset-4 transition-colors duration-200 hover:text-accent-hover"
    >
      {children}
    </SmartLink>
  );
}
