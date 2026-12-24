import { describe, expect, it, vi } from 'vitest';
import { registrationPartyForElection, resolveElectionType } from '../pages/AspirantRegistrationPage';

describe('registration election resolution', () => {
  it('uses a matching cached election without another request', async () => {
    const fetcher = vi.fn();
    const type = await resolveElectionType('1', [{ id: 1, type: 'state_assembly' }] as any, fetcher as any);
    expect(type).toBe('state_assembly');
    expect(fetcher).not.toHaveBeenCalled();
  });

  it('retries a missing list and uses the selected election', async () => {
    const fetcher = vi.fn().mockResolvedValue({ data: [{ id: 9, type: 'municipal_corporation' }] });
    const type = await resolveElectionType('9', [], fetcher as any);
    expect(fetcher).toHaveBeenCalledOnce();
    expect(registrationPartyForElection('Independent', type)).toBe('Uttama Prajaakeeya Party');
  });

  it('fails closed when the retry fails or does not contain the selection', async () => {
    const failed = vi.fn().mockRejectedValue(new Error('offline'));
    const missing = vi.fn().mockResolvedValue({ data: [{ id: 2, type: 'state_assembly' }] });
    expect(await resolveElectionType(1, [], failed as any)).toBeUndefined();
    expect(await resolveElectionType(1, [], missing as any)).toBeUndefined();
  });
});
