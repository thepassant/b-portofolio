import Icon from '@/components/shared/Icon';

import { profile } from '@/constants/PortfolioData';

const SocialLinks = () => (
  <ul className="social-links">
    <li>
      <a
        className="icon-button"
        href={profile.github}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub"
      >
        <Icon name="github" />
      </a>
    </li>
    <li>
      <a
        className="icon-button"
        href={profile.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn"
      >
        <Icon name="linkedin" />
      </a>
    </li>
    {profile.email && (
      <li>
        <a className="icon-button" href={`mailto:${profile.email}`} aria-label="Email">
          <Icon name="mail" />
        </a>
      </li>
    )}
  </ul>
);

export default SocialLinks;
