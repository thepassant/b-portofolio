import { CSSProperties } from 'react';

interface NightSkyProps {
  // the hero scene on the home page is taller, with a moon and the start of the trail
  variant?: 'hero' | 'page';
  // colour of the crystal on level pages (a CSS colour or token)
  crystalColor?: string;
}

// each star is a zero-length stroke with round caps: one path per layer instead of dozens of circles
const nearStars: [number, number][] = [
  [90, 80],
  [380, 60],
  [660, 40],
  [960, 70],
  [1400, 60],
  [300, 300],
  [1320, 230],
];
const farStars: [number, number][] = [
  [240, 150],
  [520, 190],
  [820, 120],
  [140, 260],
  [1050, 240],
  [760, 210],
  [1230, 120],
  [40, 180],
  [600, 110],
];

const starPath = (stars: [number, number][]) => stars.map(([x, y]) => `M${x} ${y}h0`).join('');

interface CrystalProps {
  x: number;
  y: number;
  scale: number;
  color: string;
}

// a faceted crystal, the motif shared with the level badges
const Crystal = ({ x, y, scale, color }: CrystalProps) => (
  <g
    className="night-sky__crystal"
    transform={`translate(${x} ${y}) scale(${scale})`}
    style={{ '--crystal': color } as CSSProperties}
  >
    <path className="night-sky__crystal-body" d="M0 -40 L20 -12 L0 30 L-20 -12 Z" />
    <path className="night-sky__crystal-facet" d="M0 -40 L20 -12 L0 -12 Z" />
    <path className="night-sky__crystal-shade" d="M0 -12 L20 -12 L0 30 Z" />
  </g>
);

const NightSky = ({ variant = 'hero', crystalColor = 'var(--violet)' }: NightSkyProps) => {
  if (variant === 'page') {
    return (
      <svg
        className="night-sky"
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 1440 420"
        preserveAspectRatio="xMidYMax slice"
      >
        <defs>
          <linearGradient id="page-ridge-back" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" className="night-sky__stop-ridge-top" />
            <stop offset="1" className="night-sky__stop-ridge-base" />
          </linearGradient>
        </defs>
        <path className="night-sky__stars" d={starPath(nearStars)} />
        <path className="night-sky__stars night-sky__stars--far" d={starPath(farStars)} />
        <path
          className="night-sky__ridge-back"
          fill="url(#page-ridge-back)"
          d="M0 420V320L200 210L380 310L560 240L760 340L940 260L1140 330L1300 240L1440 300V420Z"
        />
        <path
          className="night-sky__ridge-front"
          d="M0 420V370L260 330L520 390L800 350L1080 395L1300 350L1440 380V420Z"
        />
        <Crystal x={1258} y={378} scale={0.9} color={crystalColor} />
      </svg>
    );
  }

  return (
    <svg
      className="night-sky"
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 1440 640"
      preserveAspectRatio="xMidYMax slice"
    >
      <defs>
        <linearGradient id="hero-ridge-back" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" className="night-sky__stop-ridge-top" />
          <stop offset="1" className="night-sky__stop-ridge-base" />
        </linearGradient>
        <linearGradient id="hero-ridge-front" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" className="night-sky__stop-front-top" />
          <stop offset="1" className="night-sky__stop-front-base" />
        </linearGradient>
      </defs>

      <path className="night-sky__moon" d="M1180 84a46 46 0 1 0 0 92a46 46 0 1 0 0 -92Z" />
      <path
        className="night-sky__craters"
        d="M1164 106a9 9 0 1 0 0 18a9 9 0 1 0 0 -18ZM1198 136a6 6 0 1 0 0 12a6 6 0 1 0 0 -12ZM1172 146a4 4 0 1 0 0 8a4 4 0 1 0 0 -8Z"
      />
      <path className="night-sky__stars" d={starPath(nearStars)} />
      <path className="night-sky__stars night-sky__stars--far" d={starPath(farStars)} />

      <path
        className="night-sky__ridge-back"
        fill="url(#hero-ridge-back)"
        d="M0 640V420L180 250L330 400L470 280L640 460L760 380L900 470L1080 300L1250 420L1440 260V640Z"
      />
      <path className="night-sky__snow" d="M180 250L140 286L162 280L178 292L196 282L220 288Z" />
      <path
        className="night-sky__snow"
        d="M1080 300L1040 338L1062 330L1080 342L1098 332L1124 338Z"
      />
      <path className="night-sky__snow" d="M1440 260L1400 296L1420 290L1440 298Z" />

      <path
        className="night-sky__ridge-front"
        fill="url(#hero-ridge-front)"
        d="M0 640V520L220 430L420 540L620 470L820 560L1020 480L1240 560L1440 470V640Z"
      />

      <path
        className="night-sky__trail"
        d="M712 640C712 600 690 572 700 540C712 504 760 492 752 456"
      />

      <Crystal x={272} y={556} scale={1.1} color="var(--violet)" />
      <Crystal x={1168} y={570} scale={0.95} color="var(--sky)" />
      <Crystal x={712} y={600} scale={0.6} color="var(--gold)" />
    </svg>
  );
};

export default NightSky;
