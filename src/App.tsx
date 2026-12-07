import { lazy, Suspense, useEffect } from 'react';

import { ErrorBoundary } from 'react-error-boundary';
import { Route, Routes, useLocation } from 'react-router-dom';

import {
  getAboutPageUrl,
  getCommunityPageUrl,
  getContactPageUrl,
  getExperiencePageUrl,
  getHomePageUrl,
  getProjectsPageUrl,
  getSkillsPageUrl,
} from '@/routing/routingConstants/AppUrls';

import HomePage from '@/pages/homePage/HomePage';

import ErrorBoundaryFallback from '@/components/errorBoundaryFallback/ErrorBoundaryFallback';
import ScrollToTop from '@/components/shared/ScrollToTop';

import LoadingIcon from './components/shared/LoadingIcon';

// the home page loads right away; every level page is its own lazy chunk
const loadAbout = () => import('@/pages/aboutPage/AboutPage'),
  loadSkills = () => import('@/pages/skillsPage/SkillsPage'),
  loadProjects = () => import('@/pages/projectsPage/ProjectsPage'),
  loadExperience = () => import('@/pages/experiencePage/ExperiencePage'),
  loadCommunity = () => import('@/pages/communityPage/CommunityPage'),
  loadContact = () => import('@/pages/contactPage/ContactPage');

const AboutPage = lazy(loadAbout),
  SkillsPage = lazy(loadSkills),
  ProjectsPage = lazy(loadProjects),
  ExperiencePage = lazy(loadExperience),
  CommunityPage = lazy(loadCommunity),
  ContactPage = lazy(loadContact),
  NotFoundPage = lazy(() => import('@/pages/notFoundPage/NotFoundPage'));

// once the browser is idle, fetch the level chunks so moving between levels never shows a spinner
const prefetchLevels = () =>
  [loadAbout, loadSkills, loadProjects, loadExperience, loadCommunity, loadContact].forEach(
    (load) => load().catch(() => undefined)
  );

const App = () => {
  // leaving a crashed page clears the error
  const { pathname } = useLocation();

  useEffect(() => {
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(prefetchLevels, { timeout: 4000 });
      return () => window.cancelIdleCallback(id);
    }
    const id = setTimeout(prefetchLevels, 2000);
    return () => clearTimeout(id);
  }, []);

  return (
    <ErrorBoundary FallbackComponent={ErrorBoundaryFallback} resetKeys={[pathname]}>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <ScrollToTop />
      <Suspense
        fallback={
          <div className="loader-wrapper">
            <LoadingIcon />
          </div>
        }
      >
        <Routes>
          <Route path={getHomePageUrl()} element={<HomePage />} />
          <Route path={getAboutPageUrl()} element={<AboutPage />} />
          <Route path={getSkillsPageUrl()} element={<SkillsPage />} />
          <Route path={getProjectsPageUrl()} element={<ProjectsPage />} />
          <Route path={getExperiencePageUrl()} element={<ExperiencePage />} />
          <Route path={getCommunityPageUrl()} element={<CommunityPage />} />
          <Route path={getContactPageUrl()} element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </ErrorBoundary>
  );
};

export default App;
