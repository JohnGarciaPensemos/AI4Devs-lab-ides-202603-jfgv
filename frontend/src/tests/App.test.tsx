import React from 'react';
import { render, screen } from '@testing-library/react';
import App from '../App';

describe('App', () => {
  it('renders recruiter home link', () => {
    render(<App />);
    expect(screen.getAllByRole('link', { name: /LTI Recruiter/i }).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByRole('link', { name: /Add candidate/i }).length).toBeGreaterThanOrEqual(1);
  });
});
