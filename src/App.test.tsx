import { screen } from '@testing-library/react';

import renderWithProviders from '@/jest/mocks/RenderWithProviders';

import App from './App';

describe('App Component', () => {
  it('Should render the quest map home page', async () => {
    renderWithProviders(<App />);
    const title = await screen.findByRole('heading', { level: 1, name: /bassant ahmed/i });
    expect(title).toBeInTheDocument();
  });

  it('Should render a level page from its url', async () => {
    renderWithProviders(<App />, { initialEntries: ['/skills'] });
    const title = await screen.findByRole('heading', { level: 1, name: /skills/i });
    expect(title).toBeInTheDocument();
  });

  it('Should render the not found page for unknown urls', async () => {
    renderWithProviders(<App />, { initialEntries: ['/unknown-level'] });
    const title = await screen.findByRole('heading', { name: /you wandered off the path/i });
    expect(title).toBeInTheDocument();
  });
});
