import { useEffect } from 'react';

import { FallbackProps } from 'react-error-boundary';

import NightSky from '@/components/shared/NightSky';

// a lazy page that failed to download (offline, or a newer deploy) only recovers with a reload
const isChunkLoadError = (error: unknown) =>
  error instanceof Error &&
  (error.name === 'ChunkLoadError' ||
    /loading (css )?chunk|dynamically imported module|importing a module script/i.test(
      error.message
    ));

// shown when a page crashes: same night scene as the 404, plain words, and two ways out
const ErrorBoundaryFallback = ({ error, resetErrorBoundary }: FallbackProps) => {
  const handleRetry = () =>
    isChunkLoadError(error) ? window.location.reload() : resetErrorBoundary();

  useEffect(() => {
    // keep the technical detail in the console, never on screen
    console.error(error);
  }, [error]);

  return (
    <div className="quest-page">
      <main id="main" className="not-found">
        <NightSky variant="page" crystalColor="var(--pink)" />
        <div className="not-found__content container" role="alert">
          <h1>Something broke on the trail</h1>
          <p>This page hit an unexpected error. Try loading it again, or head back to the map.</p>
          <div className="not-found__actions">
            <button className="button" type="button" onClick={handleRetry}>
              Try again
            </button>
            <a className="button button--outline" href="/">
              Back to the map
            </a>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ErrorBoundaryFallback;
