import { it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import IntroSlides from '../components/IntroSlides';
it('places Party nomination between candidate selection and the regular election, with reversible navigation', () => {
  render(<IntroSlides onDone={() => {}} />);
  const next = () => fireEvent.click(screen.getByRole('button', { name: 'pages.constituencyOnboarding.next' }));
  const back = () => fireEvent.click(screen.getByRole('button', { name: 'pages.constituencyOnboarding.back' }));
  expect(screen.getByRole('heading', { name: 'Candidate selection' })).toBeInTheDocument();
  next();
  expect(screen.getByRole('heading', { name: 'Party nomination' })).toBeInTheDocument();
  expect(screen.getByRole('img', { name: /Illustration: Upendra hands a party nomination document/ })).toHaveAttribute('src', '/intro-slides-20261227/upp-party-nomination.png');
  expect(screen.getByText('Slide 2 of 10')).toBeInTheDocument();
  next();
  expect(screen.getByRole('heading', { name: 'Regular election' })).toBeInTheDocument();
  back();
  expect(screen.getByRole('heading', { name: 'Party nomination' })).toBeInTheDocument();
  back();
  expect(screen.getByRole('heading', { name: 'Candidate selection' })).toBeInTheDocument();
});
