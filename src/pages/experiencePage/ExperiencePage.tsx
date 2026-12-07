import { CSSProperties } from 'react';

import LevelPageLayout from '@/components/levelPageLayout/LevelPageLayout';
import Icon from '@/components/shared/Icon';

import { experience, profile } from '@/constants/PortfolioData';

const ExperiencePage = () => (
  <LevelPageLayout
    levelId="experience"
    intro="The journey so far: the roles, courses and studies that got me here."
  >
    <ol className="timeline">
      {experience.map((item) => (
        <li
          key={`${item.period}-${item.title}`}
          className="timeline__item"
          style={{ '--dot-color': item.color } as CSSProperties}
        >
          <span className="timeline__dot" aria-hidden="true" />
          <section className="card">
            <h2>{item.title}</h2>
            <p className="card__meta">
              {item.organisation} · {item.period}
            </p>
            {item.highlights.length > 0 && (
              <ul className="highlights">
                {item.highlights.map((highlight) => (
                  <li key={highlight.slice(0, 32)}>{highlight}</li>
                ))}
              </ul>
            )}
          </section>
        </li>
      ))}
    </ol>

    {profile.cvUrl && (
      <a className="button button--outline" href={profile.cvUrl} download>
        <Icon name="download" size={18} />
        Download full CV
      </a>
    )}
  </LevelPageLayout>
);

export default ExperiencePage;
