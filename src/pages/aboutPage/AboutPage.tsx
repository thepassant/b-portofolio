import LevelPageLayout from '@/components/levelPageLayout/LevelPageLayout';

import { about } from '@/constants/PortfolioData';

const AboutPage = () => (
  <LevelPageLayout levelId="about">
    <div className="card-row">
      <section className="card card--wide" aria-labelledby="about-headline">
        <h2 id="about-headline" className="card__lead">
          {about.headline}
        </h2>
        {about.paragraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 24)}>{paragraph}</p>
        ))}
      </section>

      <section className="card card--training card--quest" aria-labelledby="main-quest">
        <p className="card__meta">Where the path leads</p>
        <h2 id="main-quest">Main quest</h2>
        <p>{about.mainQuest}</p>
      </section>
    </div>

    <ul className="card-row" aria-label="Quick facts">
      {about.facts.map((fact) => (
        <li key={fact.label} className="card card--fact">
          <p className="card__meta">{fact.label}</p>
          <h2>{fact.value}</h2>
          <p>{fact.detail}</p>
        </li>
      ))}
    </ul>
  </LevelPageLayout>
);

export default AboutPage;
