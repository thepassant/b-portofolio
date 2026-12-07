import { fireEvent, screen, waitFor } from '@testing-library/react';

import renderWithRouter from '@/jest/mocks/RenderWithRouter';

import ContactPage from './ContactPage';

describe('ContactPage', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('shows inline errors next to empty fields and focuses the first one', () => {
    renderWithRouter(<ContactPage />, { initialEntries: ['/contact'] });

    fireEvent.click(screen.getByRole('button', { name: /send message/i }));

    expect(screen.getByText('Please tell me your name.')).toBeInTheDocument();
    expect(screen.getByText('Please pick what the message is about.')).toBeInTheDocument();
    const nameInput = screen.getByLabelText(/your name/i);
    expect(nameInput).toHaveAttribute('aria-invalid', 'true');
    expect(nameInput).toHaveAccessibleDescription('Please tell me your name.');
    expect(nameInput).toHaveFocus();
  });

  it('explains a malformed email in plain words', () => {
    renderWithRouter(<ContactPage />, { initialEntries: ['/contact'] });

    fireEvent.change(screen.getByLabelText(/email/i), { target: { value: 'bassant@' } });
    fireEvent.click(screen.getByRole('button', { name: /send message/i }));

    expect(screen.getByText(/should look like name@example.com/i)).toBeInTheDocument();
  });

  it('sends a valid message, confirms it, and lets the visitor send another', async () => {
    global.fetch = jest.fn().mockResolvedValue({ ok: true, status: 200 }) as jest.Mock;
    renderWithRouter(<ContactPage />, { initialEntries: ['/contact'] });

    fireEvent.change(screen.getByLabelText(/your name/i), { target: { value: 'Ada' } });
    fireEvent.change(screen.getByLabelText(/email/i), { target: { value: 'ada@example.com' } });
    fireEvent.change(screen.getByLabelText(/what's it about/i), {
      target: { value: 'Just saying hi' },
    });
    fireEvent.change(screen.getByRole('textbox', { name: /^message/i }), {
      target: { value: 'Hello there, nice portfolio!' },
    });
    fireEvent.click(screen.getByRole('button', { name: /send message/i }));

    const status = await screen.findByRole('status');
    expect(global.fetch).toHaveBeenCalledWith(
      '/api/contact',
      expect.objectContaining({ method: 'POST' })
    );
    const [, request] = (global.fetch as jest.Mock).mock.calls[0];
    expect(JSON.parse(request.body)).toMatchObject({
      name: 'Ada',
      email: 'ada@example.com',
      topic: 'Just saying hi',
      message: 'Hello there, nice portfolio!',
    });
    expect(status).toHaveTextContent(/message sent/i);
    await waitFor(() => expect(status).toHaveFocus());

    fireEvent.click(screen.getByRole('button', { name: /send another message/i }));
    expect(screen.getByRole('button', { name: /send message/i })).toBeInTheDocument();
  });
});
