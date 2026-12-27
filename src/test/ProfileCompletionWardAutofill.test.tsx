import type { ReactNode } from 'react';
import type { AuthUser } from '../types/auth';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, renderWithProviders, screen, waitFor, within } from './test-utils';
import ProfileCompletionPage from '../pages/ProfileCompletionPage';
import useAuthStore from '../store/useAuthStore';
const t = (key: string, opts?: { defaultValue?: string }) => key === 'pages.constituencyOnboarding.wardGuidance' ? key : opts?.defaultValue || '';
vi.mock('react-i18next', () => ({ useTranslation: () => ({ t, i18n: { language: 'en' } }), initReactI18next: { type: '3rdParty', init: () => {} }, Trans: ({ children }: { children: ReactNode }) => children }));
vi.mock('../services/apiClient', () => ({ default: { get: vi.fn().mockResolvedValue({ data: {} }), put: vi.fn(), post: vi.fn(), patch: vi.fn() } }));
vi.mock('../services/electionService', () => {
  const assembly = [{ id: 11, name: 'Udupi', state: 'Karnataka' }];
  const parliament = [{ id: 12, name: 'Udupi Chikmagalur', state: 'Karnataka' }];
  const wards = [
    { id: 1, number: 'UD001', name: 'Ward One', assembly: 'Udupi', parliamentary: 'Udupi Chikmagalur', category: 'General (Women)' },
    { id: 2, number: 'UD002', name: 'Ward Two', assembly: 'TBD', parliamentary: 'TBD' },
  ];
  const empty = () => Promise.resolve({ data: [] });
  return {
    fetchConstituencies: (type: string) => Promise.resolve({ data: { constituencies: type === 'lok_sabha' ? parliament : assembly } }),
    fetchMunicipalities: () => Promise.resolve({ data: [{ id: 5, name: 'Udupi City', state: 'Karnataka' }, { id: 6, name: 'Single City', state: 'Karnataka' }] }),
    fetchConstituenciesByScope: (scope: string) => Promise.resolve({ data: scope === 'Single City' ? [wards[0]] : wards }),
    fetchGPStates: empty, fetchGPDistricts: empty, fetchGPTaluks: empty, fetchGPGrams: empty, fetchGPVillages: empty,
  };
});
describe('profile ward autofill', () => {
  beforeEach(() => {
    useAuthStore.setState({ user: { id: 1, name: 'Asha', role: 'voter' } as unknown as AuthUser, fetchProfile: vi.fn().mockResolvedValue(undefined), isAuthenticated: true });
  });
  it('matches a full ward number on blur and clears stale values when mappings are placeholders', async () => {
    renderWithProviders(<ProfileCompletionPage hideLogout />);
    fireEvent.mouseDown(within((await screen.findByText('Local Body')).parentElement as HTMLElement).getByRole('combobox'));
    fireEvent.click(await screen.findByRole('option', { name: 'Municipality' }));
    expect(await screen.findByText('pages.constituencyOnboarding.wardGuidance')).toBeInTheDocument();
    const municipality = await screen.findByLabelText('Corporation / Municipality');
    fireEvent.mouseDown(municipality);
    fireEvent.click(await screen.findByRole('option', { name: 'Udupi City' }));
    const ward = await screen.findByLabelText('City Corporation Ward');
    await waitFor(() => expect(ward).not.toBeDisabled());
    fireEvent.change(ward, { target: { value: 'UD0' } });
    fireEvent.blur(ward);
    expect(screen.getByLabelText('State Assembly Constituency')).toHaveValue('');
    fireEvent.change(ward, { target: { value: 'UD001' } });
    fireEvent.blur(ward);
    await waitFor(() => expect(screen.getByLabelText('State Assembly Constituency')).toHaveValue('Udupi'));
    expect(screen.getByLabelText('Lok Sabha Constituency')).toHaveValue('Udupi Chikmagalur');
    expect(screen.getByText('Ward reservation (as recorded): General (Women)')).toBeInTheDocument();
    expect(ward).toHaveValue('UD001 - Ward One');
    fireEvent.change(ward, { target: { value: 'UD002' } });
    fireEvent.blur(ward);
    await waitFor(() => expect(screen.getByText(/Mapping unavailable/)).toBeInTheDocument());
    expect(screen.queryByText(/Ward reservation \(as recorded\)/)).not.toBeInTheDocument();
    expect(screen.getByLabelText('State Assembly Constituency')).toHaveValue('');
    expect(screen.getByLabelText('Lok Sabha Constituency')).toHaveValue('');
  });
  it('selects the only ward when a municipality has exactly one', async () => {
    renderWithProviders(<ProfileCompletionPage hideLogout />);
    fireEvent.mouseDown(within((await screen.findByText('Local Body')).parentElement as HTMLElement).getByRole('combobox'));
    fireEvent.click(await screen.findByRole('option', { name: 'Municipality' }));
    const municipality = await screen.findByLabelText('Corporation / Municipality');
    fireEvent.mouseDown(municipality);
    fireEvent.click(await screen.findByRole('option', { name: 'Single City' }));
    const ward = await screen.findByLabelText('City Corporation Ward');
    await waitFor(() => expect(ward).toHaveValue('UD001 - Ward One'));
    expect(screen.getByLabelText('State Assembly Constituency')).toHaveValue('Udupi');
    expect(screen.getByLabelText('Lok Sabha Constituency')).toHaveValue('Udupi Chikmagalur');
    const local = within(screen.getByText('Local Body').parentElement as HTMLElement).getByRole('combobox');
    fireEvent.mouseDown(local);
    fireEvent.click(await screen.findByRole('option', { name: 'Gram Panchayat' }));
    fireEvent.mouseDown(local);
    fireEvent.click(await screen.findByRole('option', { name: 'Municipality' }));
    const blankWard = await screen.findByLabelText('City Corporation Ward');
    expect(blankWard).toBeDisabled();
    expect(blankWard).toHaveValue('');
    const name = screen.getByLabelText('Full Name');
    fireEvent.change(name, { target: { value: 'Asha' } });
    fireEvent.submit(name.closest('form') as HTMLFormElement);
    await screen.findByText('Choose a ward from the selected municipality before saving.');
  });
});
