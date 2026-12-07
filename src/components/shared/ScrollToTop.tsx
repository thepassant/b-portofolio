import { useEffect, useRef } from 'react';

import { useLocation } from 'react-router-dom';

// on every page change: scroll to the top (or to the element named in the URL hash)
// and move focus to the new page's main content, so keyboard and screen-reader users
// land on the new page instead of a stale link
const ScrollToTop = () => {
  const { pathname, hash } = useLocation(),
    isFirstRender = useRef(true);

  useEffect(() => {
    let frame = 0;

    if (hash) {
      // a lazy page may still be loading: look for the target for up to ~2s
      const id = hash.slice(1),
        startedAt = performance.now(),
        findTarget = () => {
          const target = document.getElementById(id);
          if (target) {
            target.scrollIntoView();
            // targets that opt in with tabIndex={-1} also take focus, so keyboard and
            // screen-reader users start reading at the card they asked for
            if (target.tabIndex === -1) {
              target.focus({ preventScroll: true });
            }
            // CSS :target does not follow in-app navigation, so mark the arrival ourselves
            target.classList.add('is-arrived');
            window.setTimeout(() => target.classList.remove('is-arrived'), 2400);
          } else if (performance.now() - startedAt < 2000) {
            frame = requestAnimationFrame(findTarget);
          }
        };
      findTarget();
    } else {
      window.scrollTo(0, 0);
    }

    if (isFirstRender.current) {
      isFirstRender.current = false;
    } else if (!hash) {
      document.getElementById('main')?.focus({ preventScroll: true });
    }

    return () => cancelAnimationFrame(frame);
  }, [pathname, hash]);

  return null;
};

export default ScrollToTop;
