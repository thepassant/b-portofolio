import { CSSProperties } from 'react';

import { Link } from 'react-router-dom';

import useDocumentTitle from '@/hooks/useDocumentTitle';

import { getHomePageUrl, getProjectsPageUrl } from '@/routing/routingConstants/AppUrls';

import Footer from '@/components/shared/Footer';
import HomeLevelBar from '@/components/shared/HomeLevelBar';
import Icon from '@/components/shared/Icon';
import LevelBadge from '@/components/shared/LevelBadge';
import NightSky from '@/components/shared/NightSky';
import SocialLinks from '@/components/shared/SocialLinks';

import { levels, profile, projectAnchor, projects, questMap } from '@/constants/PortfolioData';

const featuredProjects = projects.slice(0, 3);

const HomePage = () => {
  useDocumentTitle();

  return (
    <div className="quest-page">
      <HomeLevelBar />
      <header className="home-hero">
        <NightSky />
        <nav className="home-hero__nav container" aria-label="Main">
          <Link className="logo" to={getHomePageUrl()}>
            <svg aria-hidden="true" width="22" height="26" viewBox="0 0 22 26">
              <polygon className="logo-crystal" points="11,0 22,9 11,26 0,9" />
            </svg>
            {profile.initials}.
          </Link>
          <SocialLinks />
        </nav>

        <div className="home-hero__intro">
          <p className="home-hero__greeting">Hi, I'm</p>
          <h1>{profile.name}</h1>
          <p className="home-hero__role">{profile.role}</p>
          <p className="home-hero__tagline">{profile.tagline} Follow the path to see how.</p>
          <a className="button" href="#level-about">
            Start the quest
            <Icon name="arrowDown" size={18} strokeWidth={2.4} />
          </a>
        </div>
      </header>

      <main id="main" tabIndex={-1}>
        <section className="quest-map container" aria-labelledby="quest-map-title">
          <div className="quest-map__panel">
            <h2 id="quest-map-title">How I work</h2>
            <ol className="quest-map__steps">
              {questMap.map((item, index) => (
                <li key={item.step} className="quest-map__step">
                  <span className="quest-map__number" aria-hidden="true">
                    {index + 1}
                  </span>
                  <strong>{item.step}</strong>
                  <span>{item.detail}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <div className="quest-path container">
          <svg
            className="quest-path__trail"
            aria-hidden="true"
            focusable="false"
            viewBox="0 0 100 1000"
            preserveAspectRatio="none"
          >
            <path
              d="M50 0 C 20 80, 20 120, 30 170 S 80 260, 70 340 S 20 430, 30 510 S 80 600, 70 680 S 20 770, 30 850 S 60 950, 50 1000"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          <ol className="quest-path__levels">
            {levels.map((level, index) => (
              <li
                key={level.id}
                id={`level-${level.id}`}
                className={`level-stop ${index % 2 === 0 ? 'level-stop--left' : 'level-stop--right'}`}
              >
                <article
                  className={`level-card ${level.id === 'contact' ? 'level-card--final' : ''}`}
                  style={
                    {
                      '--level-color': level.color,
                      '--level-light': level.lightColor,
                    } as CSSProperties
                  }
                >
                  <LevelBadge level={level} />
                  <div className="level-card__body">
                    <p className="level-card__number">{level.number}</p>
                    <h2>{level.title}</h2>
                    <p>{level.summary}</p>

                    {level.id === 'skills' && (
                      <ul className="chips" aria-label="Main skills">
                        {['C# / .NET', 'Python · FastAPI', 'asyncio', 'Azure', 'RAG · MCP'].map(
                          (skill) => (
                            <li key={skill} className="chip">
                              {skill}
                            </li>
                          )
                        )}
                      </ul>
                    )}

                    {level.id === 'projects' && (
                      <ul className="mini-projects">
                        {featuredProjects.map((project) => (
                          <li key={project.name}>
                            <Link to={`${getProjectsPageUrl()}#${projectAnchor(project.name)}`}>
                              <strong>
                                {project.name}
                                {project.status && (
                                  <span className="status-pill">{project.status}</span>
                                )}
                              </strong>
                              <span>{project.tag}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}

                    {level.id === 'contact' && (
                      <p className="level-card__note">
                        <Icon name="mapPin" size={18} />
                        {profile.location} · {profile.availability}
                      </p>
                    )}

                    <Link
                      className={level.id === 'contact' ? 'button button--small' : 'text-link'}
                      to={level.url}
                    >
                      {level.cta}
                      {level.id !== 'contact' && <Icon name="arrowRight" size={16} />}
                    </Link>
                  </div>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default HomePage;
