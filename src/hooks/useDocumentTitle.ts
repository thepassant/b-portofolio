import { useEffect } from 'react';

import { profile } from '@/constants/PortfolioData';

const useDocumentTitle = (pageTitle?: string) => {
  useEffect(() => {
    document.title = pageTitle
      ? `${pageTitle} | ${profile.name}`
      : `${profile.name} | ${profile.role}`;
  }, [pageTitle]);
};

export default useDocumentTitle;
