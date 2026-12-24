import { fireEvent, renderWithProviders, screen, waitFor } from './test-utils';
import AspirantRegistrationPage from '../pages/AspirantRegistrationPage';
import useAuthStore from '../store/useAuthStore';
import { fetchElections } from '../services/electionService';
import { registerAspirant } from '../services/aspirantService';

vi.mock('react-i18next', () => ({
  useTranslation: () => ({ t: (key: string, opts?: any) => opts?.defaultValue || key }),
}));
vi.mock('@hookform/resolvers/yup', () => ({
  yupResolver: () => async (values: any) => ({ values, errors: {} }),
}));
vi.mock('../services/electionService', () => ({ fetchElections: vi.fn() }));
vi.mock('../services/aspirantService', () => ({
  registerAspirant: vi.fn(), getAspirantById: vi.fn(),
}));
// Simulate a child that successfully selected an election after its own retry.
vi.mock('../components/aspirant/CandidateInformationStep', () => ({
  default: ({ setValue, onNext }: any) => (
    <button type="button" onClick={() => {
      setValue('electionId', 9);
      setValue('constituencyId', 4);
      setValue('party', 'Independent');
      onNext();
    }}>Next</button>
  ),
}));

beforeEach(() => {
  vi.clearAllMocks();
  localStorage.clear();
  localStorage.setItem('aspirant_sop_agreed_2', 'true');
  localStorage.setItem('aspirant_declaration_2', JSON.stringify({
    declarationChecks: { agreed: true }, digitalSignature: 'Test',
  }));
  useAuthStore.setState({
    token: 't', user: { id: 2, name: 'Test', role: 'voter' } as any,
    isAuthenticated: true, fetchProfile: vi.fn().mockResolvedValue(undefined),
  } as any);
  vi.mocked(registerAspirant).mockResolvedValue({ data: { id: 5 } } as any);
});

it('retries the parent election lookup before submitting a selected Assembly election', async () => {
  vi.mocked(fetchElections).mockReset()
    .mockRejectedValueOnce(new Error('initial lookup failed'))
    .mockResolvedValue({ data: [{ id: 9, type: 'state_assembly' }] } as any);
  renderWithProviders(<AspirantRegistrationPage />);
  await waitFor(() => expect(fetchElections).toHaveBeenCalledTimes(1));
  fireEvent.click(screen.getByRole('button', { name: 'Next' }));
  await waitFor(() => expect(registerAspirant).toHaveBeenCalledWith(
    expect.objectContaining({ electionId: 9, constituencyId: 4, party: 'Uttama Prajaakeeya Party' }),
  ));
  expect(fetchElections).toHaveBeenCalledTimes(2);
});

it('does not submit when the retry also fails', async () => {
  vi.mocked(fetchElections).mockReset().mockRejectedValue(new Error('lookup failed'));
  renderWithProviders(<AspirantRegistrationPage />);
  await waitFor(() => expect(fetchElections).toHaveBeenCalledTimes(1));
  fireEvent.click(screen.getByRole('button', { name: 'Next' }));
  await waitFor(() => expect(screen.getByText('Please verify your election and party selection before continuing.')).toBeInTheDocument());
  expect(fetchElections).toHaveBeenCalledTimes(2);
  expect(registerAspirant).not.toHaveBeenCalled();
});
