import { fireEvent, renderWithProviders, screen, waitFor } from './test-utils';
import AspirantRegistrationPage from '../pages/AspirantRegistrationPage';
import useAuthStore from '../store/useAuthStore';
import { fetchElections } from '../services/electionService';
import { registerAspirant } from '../services/aspirantService';

vi.mock('react-i18next', () => ({
  useTranslation: () => ({ t: (key: string, opts?: any) => opts?.defaultValue || key }),
  Trans: ({ children }: any) => children,
}));
// This test targets the election resolution schedule, not field validation.
vi.mock('@hookform/resolvers/yup', () => ({
  yupResolver: () => async (values: any) => ({ values, errors: {} }),
}));
vi.mock('../services/electionService', () => ({
  fetchElections: vi.fn(),
  fetchConstituencies: vi.fn().mockResolvedValue({ data: { constituencies: [] } }),
  fetchMunicipalities: vi.fn().mockResolvedValue({ data: [] }),
  fetchConstituenciesByScope: vi.fn().mockResolvedValue({ data: [] }),
  fetchGPStates: vi.fn().mockResolvedValue({ data: [] }),
  fetchGPDistricts: vi.fn().mockResolvedValue({ data: [] }),
  fetchGPTaluks: vi.fn().mockResolvedValue({ data: [] }),
  fetchGPGrams: vi.fn().mockResolvedValue({ data: [] }),
  fetchGPVillages: vi.fn().mockResolvedValue({ data: [] }),
}));
vi.mock('../services/voteService', () => ({
  fetchVotingWindow: vi.fn().mockResolvedValue({ data: { isVotingAllowed: false } }),
}));
vi.mock('../services/aspirantService', () => ({
  registerAspirant: vi.fn(), getAspirantById: vi.fn(),
}));
vi.mock('../components/ConstituencyPickerDialog', () => ({ default: () => null }));

it('submits via the real child when its election fetch succeeds but the parent fetch fails', async () => {
  localStorage.clear();
  sessionStorage.clear();
  localStorage.setItem('aspirant_sop_agreed_2', 'true');
  localStorage.setItem('aspirant_declaration_2', JSON.stringify({
    declarationChecks: { agreed: true }, digitalSignature: 'Test',
  }));
  useAuthStore.setState({
    token: 't',
    user: { id: 2, name: 'Test', role: 'voter', stateAssemblyConstituency: { id: 4, name: 'Test seat' } } as any,
    isAuthenticated: true, fetchProfile: vi.fn().mockResolvedValue(undefined),
  } as any);
  const elections = { data: [{ id: 9, type: 'state_assembly' }] } as any;
  vi.mocked(fetchElections).mockReset().mockResolvedValueOnce(elections)
    .mockRejectedValueOnce(new Error('parent lookup failed')).mockResolvedValue(elections);
  vi.mocked(registerAspirant).mockReset().mockResolvedValue({ data: { id: 5 } } as any);
  renderWithProviders(<AspirantRegistrationPage />, { route: '/?type=state_assembly' });
  await waitFor(() => expect(fetchElections).toHaveBeenCalledTimes(2));
  await waitFor(() => expect(screen.getByLabelText('forms.aspirant.party')).toHaveValue('Uttama Prajaakeeya Party'));
  fireEvent.click(screen.getByRole('button', { name: 'forms.aspirant.navigation.next' }));
  await waitFor(() => expect(registerAspirant).toHaveBeenCalledWith(
    expect.objectContaining({ electionId: 9, constituencyId: 4, party: 'Uttama Prajaakeeya Party' }),
  ));
  expect(fetchElections).toHaveBeenCalledTimes(3);
});
