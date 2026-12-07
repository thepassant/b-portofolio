import { Link } from 'react-router-dom';

import useDocumentTitle from '@/hooks/useDocumentTitle';

import { getHomePageUrl } from '@/routing/routingConstants/AppUrls';

import Footer from '@/components/shared/Footer';
import NightSky from '@/components/shared/NightSky';

const NotFoundPage = () => {
  useDocumentTitle('Lost in the mountains');

  return (
    <div className="quest-page">
      <main id="main" className="not-found">
        <NightSky variant="page" crystalColor="var(--gold)" />
        <div className="not-found__content container">
          <p className="not-found__code">404</p>
          <h1>You wandered off the path</h1>
          <p>This level doesn't exist. Let's get you back to the map.</p>
          <Link className="button" to={getHomePageUrl()}>
            Back to the map
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default NotFoundPage;
