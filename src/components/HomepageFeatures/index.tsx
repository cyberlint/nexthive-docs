import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

type LinkCard = {
  title: string;
  description: string;
  to: string;
};

const startHere: LinkCard[] = [
  {
    title: 'Start Here',
    description: 'What NextHive is, why it exists, and how the pieces fit together.',
    to: '/docs/start-here/what-is-nexthive',
  },
  {
    title: 'Core Concepts',
    description: 'Hives, Proof of Work, Signals, KSB, and the ideas everything else builds on.',
    to: '/docs/core/hives',
  },
];

const personas: LinkCard[] = [
  {
    title: 'Learners & Builders',
    description: 'Build your proof of work, grow reputation, and find collaborators.',
    to: '/docs/learners/learning-journey',
  },
  {
    title: 'Community Builders',
    description: 'Launch and grow a Hive, design engagement, scale governance.',
    to: '/docs/community/building-on-nexthive',
  },
  {
    title: 'Bootcamps',
    description: 'Structure programs, track progress, and assess outcomes fairly.',
    to: '/docs/bootcamps/running',
  },
  {
    title: 'Hackathons',
    description: 'Run events end-to-end, from team formation to judging to momentum.',
    to: '/docs/hackathons/running',
  },
  {
    title: 'Organizations',
    description: 'Talent development, innovation challenges, and workforce insight.',
    to: '/docs/org/why-nexthive',
  },
  {
    title: 'Universities',
    description: 'Teaching, assessment, and student development beyond exams.',
    to: '/docs/universities/nexthive',
  },
];

const reference: LinkCard[] = [
  {
    title: 'How-To Guides',
    description: 'Task-focused steps for Hives, activities, reviews, and more.',
    to: '/docs/how-to/create-hive',
  },
  {
    title: 'Use Cases',
    description: 'See NextHive applied — bootcamp, hackathon, startup team, and more.',
    to: '/docs/use-cases/bootcamp',
  },
];

function Card({title, description, to}: LinkCard) {
  return (
    <Link to={to} className={styles.card}>
      <span className={styles.cardTitle}>{title}</span>
      <span className={styles.cardDesc}>{description}</span>
      <span className={styles.cardArrow} aria-hidden="true">
        →
      </span>
    </Link>
  );
}

function Section({
  eyebrow,
  heading,
  cards,
  gridClassName,
}: {
  eyebrow: string;
  heading: string;
  cards: LinkCard[];
  gridClassName: string;
}) {
  return (
    <div className={styles.section}>
      <div className={styles.eyebrow}>{eyebrow}</div>
      <Heading as="h2" className={styles.sectionHeading}>
        {heading}
      </Heading>
      <div className={gridClassName}>
        {cards.map((card) => (
          <Card key={card.to} {...card} />
        ))}
      </div>
    </div>
  );
}

export default function HomepageFeatures(): ReactNode {
  return (
    <section className={styles.features}>
      <div className="container">
        <Section
          eyebrow="New here?"
          heading="Start with the basics"
          cards={startHere}
          gridClassName={styles.startGrid}
        />

        <Section
          eyebrow="Choose your path"
          heading="Who are you building as?"
          cards={personas}
          gridClassName={styles.personaGrid}
        />

        <Section
          eyebrow="Reference"
          heading="Look something up"
          cards={reference}
          gridClassName={styles.startGrid}
        />

        <div className={styles.founderBand}>
          <div>
            <div className={styles.eyebrow}>From the team</div>
            <Heading as="h2" className={styles.founderHeading}>
              Founder Notes
            </Heading>
            <p className={styles.founderDesc}>
              Unfiltered thinking on capability, trust, and building for Africa first.
            </p>
          </div>
          <Link to="/blog" className={styles.founderLink}>
            Read the notes →
          </Link>
        </div>
      </div>
    </section>
  );
}
