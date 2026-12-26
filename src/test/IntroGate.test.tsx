import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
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

  it('advances through nine slides and continues', () => {
    window.history.replaceState({}, '', '/');
    render(<MemoryRouter><IntroGate /></MemoryRouter>);
    for (let i = 0; i < 8; i++) fireEvent.click(screen.getByRole('button', { name: 'pages.constituencyOnboarding.next' }));
    expect(screen.getByText('Slide 9 of 9')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'pages.constituencyOnboarding.finish' }));
    expect(screen.queryByRole('region', { name: 'Prajaakeeya introduction' })).toBeNull();
  });
});
