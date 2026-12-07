import { render, fireEvent, screen } from '@testing-library/react';

import ErrorBoundaryFallback from './ErrorBoundaryFallback';

describe('ErrorBoundaryFallback', () => {
  it('shows a friendly message, hides the raw error, and offers a reset', () => {
    const errorMessage = 'An error has occurred';
    const resetErrorBoundary = jest.fn();
    const consoleError = jest.spyOn(console, 'error').mockImplementation(() => {});

    render(
      <ErrorBoundaryFallback
        error={new Error(errorMessage)}
        resetErrorBoundary={resetErrorBoundary}
      />
    );

    expect(screen.getByText(/Something broke on the trail/i)).toBeInTheDocument();
    expect(screen.queryByText(errorMessage)).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Back to the map/i })).toHaveAttribute('href', '/');

    fireEvent.click(screen.getByRole('button', { name: /Try again/i }));

    expect(resetErrorBoundary).toHaveBeenCalled();
    consoleError.mockRestore();
  });
});
