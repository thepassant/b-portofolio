import { CSSProperties, useEffect, useState } from 'react';

import { Link } from 'react-router-dom';

import { getContactPageUrl } from '@/routing/routingConstants/AppUrls';

import { levels } from '@/constants/PortfolioData';

// slim bar that slides in once the hero has scrolled away: it shows which level of the
// path is on screen and keeps every level, and the contact page, one tap away
const HomeLevelBar = () => {
  const [visible, setVisible] = useState(false),
    [currentId, setCurrentId] = useState(levels[0].id);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) {
      return undefined;
    }

    const hero = document.querySelector('.home-hero'),
      heroObserver = new IntersectionObserver(([entry]) => setVisible(!entry.isIntersecting), {
        rootMargin: '-120px 0px 0px 0px',
      }),
      levelObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setCurrentId(entry.target.id.replace('level-', ''));
            }
          });
        },
        // a level counts as "current" while it crosses the middle band of the screen
        { rootMargin: '-45% 0px -45% 0px' }
      );

    if (hero) heroObserver.observe(hero);
    levels.forEach((level) => {
      const stop = document.getElementById(`level-${level.id}`);
      if (stop) levelObserver.observe(stop);
    });

    return () => {
      heroObserver.disconnect();
      levelObserver.disconnect();
    };
  }, []);

  const currentIndex = Math.max(
      levels.findIndex((level) => level.id === currentId),
      0
    ),
    current = levels[currentIndex];

  return (
    <nav
      className={visible ? 'home-bar home-bar--visible' : 'home-bar'}
      aria-label="Jump to a level"
    >
      <div className="home-bar__inner container">
        <p className="home-bar__current">
          <span className="home-bar__count">
            Level {currentIndex + 1} of {levels.length}
          </span>
          <span className="home-bar__title">{current.title}</span>
        </p>
        <ol className="quest-progress">
          {levels.map((level, index) => {
            const state =
              index === currentIndex ? 'current' : index < currentIndex ? 'visited' : 'upcoming';
            return (
              <li key={level.id}>
                <a
                  href={`#level-${level.id}`}
                  className={`quest-progress__dot quest-progress__dot--${state}`}
                  style={{ '--level-color': level.color } as CSSProperties}
                  aria-label={`${level.number}: ${level.title}`}
                  aria-current={index === currentIndex ? 'location' : undefined}
                >
                  <span className="quest-progress__mark" aria-hidden="true">
                    {index + 1}
                  </span>
                  <span className="quest-progress__tip" aria-hidden="true">
                    {level.title}
                  </span>
                </a>
              </li>
            );
          })}
        </ol>
        <Link className="button button--small home-bar__cta" to={getContactPageUrl()}>
          Contact me
        </Link>
      </div>
    </nav>
  );
};

export default HomeLevelBar;
