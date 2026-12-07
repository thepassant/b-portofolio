import { CSSProperties, ReactNode } from 'react';

import { Link } from 'react-router-dom';

import useDocumentTitle from '@/hooks/useDocumentTitle';

import { getHomePageUrl } from '@/routing/routingConstants/AppUrls';

import Footer from '@/components/shared/Footer';
import Icon from '@/components/shared/Icon';
import LevelBadge from '@/components/shared/LevelBadge';
import NightSky from '@/components/shared/NightSky';

import { levels } from '@/constants/PortfolioData';

interface LevelPageLayoutProps {
  levelId: string;
  intro?: string;
  children: ReactNode;
}

const LevelPageLayout = ({ levelId, intro, children }: LevelPageLayoutProps) => {
  const index = Math.max(
      levels.findIndex((level) => level.id === levelId),
      0
    ),
    level = levels[index],
    previous = levels[index - 1],
    next = levels[index + 1];

  useDocumentTitle(level.title);

  return (
    <div className="quest-page" style={{ '--level-light': level.lightColor } as CSSProperties}>
      <header className="level-hero">
        <NightSky variant="page" crystalColor={level.color} />
        <nav className="level-hero__nav container" aria-label="Quest">
          <Link className="back-to-map" to={getHomePageUrl()}>
            <svg aria-hidden="true" width="20" height="24" viewBox="0 0 22 26">
              <polygon className="logo-crystal" points="11,0 22,9 11,26 0,9" />
            </svg>
            Back to the map
          </Link>
          <div className="quest-progress-wrap">
            <p className="quest-progress__caption">
              Level {index + 1} of {levels.length}
            </p>
            <ol className="quest-progress" aria-label="Quest progress">
              {levels.map((item, itemIndex) => {
                const state =
                  itemIndex === index ? 'current' : itemIndex < index ? 'visited' : 'upcoming';
                return (
                  <li key={item.id}>
                    <Link
                      to={item.url}
                      className={`quest-progress__dot quest-progress__dot--${state}`}
                      style={{ '--level-color': item.color } as CSSProperties}
                      aria-label={`${item.number}: ${item.title}`}
                      aria-current={itemIndex === index ? 'step' : undefined}
                    >
                      <span className="quest-progress__mark" aria-hidden="true">
                        {itemIndex + 1}
                      </span>
                      <span className="quest-progress__tip" aria-hidden="true">
                        {item.title}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ol>
          </div>
        </nav>
        <div className="level-hero__title container">
          <LevelBadge level={level} size="large" />
          <h1>{level.title}</h1>
        </div>
      </header>

      <main id="main" tabIndex={-1} className="level-content container">
        {intro && <p className="level-content__intro">{intro}</p>}
        {children}
      </main>

      <nav className="level-pager container" aria-label="Previous and next level">
        {previous ? (
          <Link className="button button--outline" to={previous.url}>
            <Icon name="arrowLeft" size={18} />
            Previous: {previous.title}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link
            className="button"
            to={next.url}
            style={{ '--button-color': next.color } as CSSProperties}
          >
            Next level: {next.title}
            <Icon name="arrowRight" size={18} />
          </Link>
        ) : (
          <Link className="button button--outline" to={getHomePageUrl()}>
            Quest complete: back to the map
          </Link>
        )}
      </nav>

      <Footer />
    </div>
  );
};

export default LevelPageLayout;
