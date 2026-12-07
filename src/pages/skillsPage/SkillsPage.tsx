import LevelPageLayout from '@/components/levelPageLayout/LevelPageLayout';

import { skillGroups } from '@/constants/PortfolioData';

const SkillsPage = () => (
  <LevelPageLayout
    levelId="skills"
    intro="My inventory: what I use in production, and the gear I'm levelling up right now."
  >
    <ul className="card-row">
      {skillGroups.map((group) => (
        <li
          key={group.title}
          className={group.inProgress ? 'card card--training card--wide' : 'card'}
        >
          <h2>{group.title}</h2>
          <p>{group.subtitle}</p>
          <ul className="chips" aria-label={group.title}>
            {group.items.map((item) => (
              <li key={item} className={group.inProgress ? 'chip chip--gold' : 'chip'}>
                {item}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  </LevelPageLayout>
);

export default SkillsPage;
