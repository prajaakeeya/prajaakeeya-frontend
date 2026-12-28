import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter, Routes, Route, Link } from 'react-router-dom';
import SopIntro from '../components/SopIntro';

describe('SOP introduction', () => {
  it('shows slides before the SOP and reopens on a new visit', () => {
    render(<MemoryRouter initialEntries={['/sop']}><Link to="/other">Other</Link><Link to="/sop">SOP</Link><Routes><Route path="/sop" element={<SopIntro><div>SOP content</div></SopIntro>} /><Route path="/other" element={<div>Other page</div>} /></Routes></MemoryRouter>);
    expect(screen.getByRole('region', { name: 'Prajaakeeya introduction' })).toBeInTheDocument();
    expect(screen.queryByText('SOP content')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'pages.constituencyOnboarding.skip' }));
    expect(screen.getByText('SOP content')).toBeInTheDocument();
    fireEvent.click(screen.getByText('Other'));
    fireEvent.click(screen.getByText('SOP'));
    expect(screen.getByRole('region', { name: 'Prajaakeeya introduction' })).toBeInTheDocument();
  });
  it('continues to the SOP after all nine slides', () => {
    render(<SopIntro><div>SOP content</div></SopIntro>);
    for (let i = 0; i < 8; i++) fireEvent.click(screen.getByRole('button', { name: 'pages.constituencyOnboarding.next' }));
    expect(screen.getByText('Slide 9 of 9')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'pages.constituencyOnboarding.finish' }));
    expect(screen.getByText('SOP content')).toBeInTheDocument();
  });
});
it('keeps Party nomination out of the SOP intro', () => {
  render(<SopIntro><div>SOP content</div></SopIntro>);
  fireEvent.click(screen.getByRole('button', { name: 'pages.constituencyOnboarding.next' }));
  expect(screen.getByRole('heading', { name: 'Regular election' })).toBeInTheDocument();
  expect(screen.queryByRole('heading', { name: 'Party nomination' })).not.toBeInTheDocument();
});
