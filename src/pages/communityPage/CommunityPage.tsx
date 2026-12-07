import { CSSProperties } from 'react';

import { Link } from 'react-router-dom';

import { getContactPageUrl } from '@/routing/routingConstants/AppUrls';

import LevelPageLayout from '@/components/levelPageLayout/LevelPageLayout';

import { community, talks } from '@/constants/PortfolioData';

const CommunityPage = () => (
  <LevelPageLayout
    levelId="community"
    intro="Every quest is better with a party. I arrived in Cyprus knowing no one, and the local tech community became my guild."
  >
    <ul className="card-row">
      {community.map((item) => (
        <li key={item.name} className="card card--half">
          <h2>{item.name}</h2>
          <p>{item.description}</p>
        </li>
      ))}
    </ul>

    {talks.length > 0 && (
      <>
        <h2 className="section-title">Talks &amp; writing</h2>
        <ul className="talk-list">
          {talks.map((talk) => (
            <li key={talk.title}>
              <a href={talk.link} target="_blank" rel="noopener noreferrer">
                <strong>{talk.title}</strong>
                <span>{talk.where}</span>
              </a>
            </li>
          ))}
        </ul>
      </>
    )}

    <section className="card cta-card" style={{ '--button-color': 'var(--pink)' } as CSSProperties}>
      <div>
        <h2>Organising a meetup?</h2>
        <p>I'm happy to talk about backend architecture, RAG, or building agents with MCP.</p>
      </div>
      <Link className="button" to={getContactPageUrl()}>
        Invite me to speak
      </Link>
    </section>
  </LevelPageLayout>
);

export default CommunityPage;
