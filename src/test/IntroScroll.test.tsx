import { it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import IntroSlides from '../components/IntroSlides';

it('returns to the top when changing slides', () => {
  render(<IntroSlides onDone={() => {}} />);
  const viewport = screen.getByRole('region', { name: 'Prajaakeeya introduction' });
  viewport.scrollTop = 600;
  fireEvent.click(screen.getByRole('button', { name: /next/i }));
  expect(viewport.scrollTop).toBe(0);
  viewport.scrollTop = 200;
  fireEvent.click(screen.getByRole('button', { name: /back/i }));
  expect(viewport.scrollTop).toBe(0);
});
