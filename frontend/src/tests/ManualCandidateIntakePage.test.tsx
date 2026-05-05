import React from 'react';
import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider } from '@mui/material/styles';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { ManualCandidateIntakePage } from '../pages/ManualCandidateIntakePage';
import { createAppTheme } from '../theme';

function renderPage(locale: 'en' | 'es' = 'en'): ReturnType<typeof render> {
  const theme = createAppTheme(locale);
  return render(
    <MemoryRouter>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <ManualCandidateIntakePage locale={locale} />
      </ThemeProvider>
    </MemoryRouter>,
  );
}

describe('ManualCandidateIntakePage', () => {
  beforeEach(() => {
    (global.fetch as jest.Mock).mockReset();
  });

  it('shows required error when email is empty', async () => {
    renderPage();
    await userEvent.type(screen.getByLabelText(/first name/i), 'Ada');
    await userEvent.type(screen.getByLabelText(/last name/i), 'Lovelace');
    await userEvent.click(screen.getByRole('button', { name: /save candidate/i }));
    expect(await screen.findByText(/required/i)).toBeInTheDocument();
  });

  it('shows success for new candidate (201)', async () => {
    (global.fetch as jest.Mock).mockResolvedValue({
      status: 201,
      json: async () => ({ created: true }),
    });
    renderPage();
    await userEvent.type(screen.getByLabelText(/first name/i), 'Ada');
    await userEvent.type(screen.getByLabelText(/last name/i), 'Lovelace');
    await userEvent.type(screen.getByLabelText(/email/i), 'ada@example.com');
    await userEvent.click(screen.getByRole('button', { name: /save candidate/i }));
    await waitFor(() => {
      expect(screen.getByText(/profile created and linked/i)).toBeInTheDocument();
    });
    expect(global.fetch).toHaveBeenCalledWith(
      '/api/v1/candidates',
      expect.objectContaining({
        method: 'POST',
        headers: expect.objectContaining({ 'X-Organization-Id': '1' }) as Record<string, string>,
      }),
    );
  });

  it('shows success for reused candidate (200)', async () => {
    (global.fetch as jest.Mock).mockResolvedValue({
      status: 200,
      json: async () => ({ created: false }),
    });
    renderPage();
    await userEvent.type(screen.getByLabelText(/first name/i), 'Ada');
    await userEvent.type(screen.getByLabelText(/last name/i), 'Lovelace');
    await userEvent.type(screen.getByLabelText(/email/i), 'ada@example.com');
    await userEvent.click(screen.getByRole('button', { name: /save candidate/i }));
    await waitFor(() => {
      expect(screen.getByText(/already existed in the platform/i)).toBeInTheDocument();
    });
  });
});
