import { screen } from '@testing-library/react';

import renderWithProviders from '@/jest/mocks/RenderWithProviders';

import { levels } from '@/constants/PortfolioData';

import HomePage from './HomePage';

describe('HomePage', () => {
  it('Should render one card per level', () => {
    renderWithProviders(<HomePage />);
    levels.forEach((level) => {
      expect(screen.getByRole('heading', { level: 2, name: level.title })).toBeInTheDocument();
    });
  });

  it('Should link every level card to its page', () => {
    renderWithProviders(<HomePage />);
    levels.forEach((level) => {
      const links = screen.getAllByRole('link', { name: new RegExp(level.cta, 'i') });
      expect(links.length).toBeGreaterThan(0);
      links.forEach((link) => expect(link).toHaveAttribute('href', level.url));
    });
  });
});
