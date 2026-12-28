import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import IntroGate, { introMode } from '../components/IntroGate';

describe('intro gate', () => {
  it('shows on plain root loads without depending on the platform', () => {
    expect(introMode('/', '', '', false)).toBe('root');
    expect(introMode('/index.html', '', '', false)).toBe('root');
    expect(introMode('/auth/callback', '?code=example', '', false)).toBeNull();
    expect(introMode('/guest/sop', '', '', false)).toBeNull();
    expect(introMode('/', '?token=example', '', false)).toBeNull();
    expect(introMode('/', '', '#anchor', false)).toBeNull();
  });

  it('allows the explicit preview only in development', () => {
    expect(introMode('/', '?introPreview=1', '', true)).toBe('preview');
    expect(introMode('/', '?introPreview=1', '', false)).toBeNull();
  });

  it('opens and skips on a root load', () => {
    window.history.replaceState({}, '', '/');
    render(<MemoryRouter><IntroGate /></MemoryRouter>);
    expect(screen.getByRole('region', { name: 'Prajaakeeya introduction' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'pages.constituencyOnboarding.skip' }));
    expect(screen.queryByRole('region', { name: 'Prajaakeeya introduction' })).toBeNull();
  });

  it('advances through eleven slides and continues', () => {
    window.history.replaceState({}, '', '/');
    render(<MemoryRouter><IntroGate /></MemoryRouter>);
    for (let i = 0; i < 10; i++) fireEvent.click(screen.getByRole('button', { name: 'pages.constituencyOnboarding.next' }));
    expect(screen.getByText('Slide 11 of 11')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'pages.constituencyOnboarding.finish' }));
    expect(screen.queryByRole('region', { name: 'Prajaakeeya introduction' })).toBeNull();
  });
  it('shows one offline notice during and after the intro', () => {
    Object.defineProperty(navigator, 'onLine', { value: false, configurable: true });
    try {
      window.history.replaceState({}, '', '/');
      render(<MemoryRouter><IntroGate /></MemoryRouter>);
      const region = screen.getByRole('region', { name: 'Prajaakeeya introduction' });
      expect(within(region).getByText(/offline/i)).toBeInTheDocument();
      fireEvent.click(screen.getByRole('button', { name: 'pages.constituencyOnboarding.skip' }));
      expect(screen.queryByRole('region', { name: 'Prajaakeeya introduction' })).toBeNull();
      expect(screen.getAllByText(/offline/i)).toHaveLength(1);
      expect(screen.getByText(/offline/i).closest('.MuiCollapse-root')).not.toHaveClass('MuiCollapse-hidden');
    } finally {
      Object.defineProperty(navigator, 'onLine', { value: true, configurable: true });
    }
  });
});
