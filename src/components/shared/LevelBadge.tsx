import { CSSProperties } from 'react';

import Icon from '@/components/shared/Icon';

import { LevelInterface } from '@/constants/PortfolioData';

interface LevelBadgeProps {
  level: LevelInterface;
  size?: 'medium' | 'large';
}

// each level is marked by a crystal from the night scene, with the level's icon set into it
const LevelBadge = ({ level, size = 'medium' }: LevelBadgeProps) => (
  <span
    className={`level-badge level-badge--${size}`}
    style={{ '--level-color': level.color } as CSSProperties}
    aria-hidden="true"
  >
    <svg className="level-badge__crystal" viewBox="0 0 64 72" focusable="false">
      <path className="level-badge__body" d="M32 2 L60 26 L32 70 L4 26 Z" />
      <path className="level-badge__facet" d="M32 2 L60 26 L32 26 Z" />
      <path className="level-badge__shade" d="M32 26 L60 26 L32 70 Z" />
    </svg>
    <span className="level-badge__icon">
      <Icon name={level.icon} size={size === 'large' ? 32 : 24} strokeWidth={2.2} />
    </span>
  </span>
);

export default LevelBadge;
