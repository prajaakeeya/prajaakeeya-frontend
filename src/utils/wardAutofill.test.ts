import { describe, expect, it } from 'vitest';
import { findUniqueConstituency, findUniqueWardByNumber } from './wardAutofill';

describe('ward autofill matching', () => {
  const wards = [{ id: 1, number: 'UD001' }, { id: 2, number: 'UD002' }];
  const options = [
    { id: 3, name: 'Udupi', state: 'Karnataka' },
    { id: 4, name: 'Udupi', state: 'Other' },
  ];

  it('matches the complete ward number within the supplied scope', () => {
    expect(findUniqueWardByNumber(wards, ' ud001 ')).toEqual(wards[0]);
    expect(findUniqueWardByNumber(wards, '1')).toBeNull();
    expect(findUniqueWardByNumber(wards, '')).toBeNull();
  });

  it('does not pick an ambiguous ward number', () => {
    expect(findUniqueWardByNumber([...wards, { id: 5, number: 'ud001' }], 'UD001')).toBeNull();
  });

  it('requires an exact unique name in the relevant state', () => {
    expect(findUniqueConstituency(options, ' udupi ', 'karnataka')).toEqual(options[0]);
    expect(findUniqueConstituency(options, 'Udu', 'Karnataka')).toBeNull();
    expect(findUniqueConstituency(options, 'Udupi', '')).toBeNull();
    expect(findUniqueConstituency([...options, { ...options[0], id: 5 }], 'Udupi', 'Karnataka')).toBeNull();
  });

  it('rejects placeholder mapping names', () => {
    for (const name of ['', 'TBD', 'N/A', 'unknown', null]) {
      expect(findUniqueConstituency(options, name, 'Karnataka')).toBeNull();
    }
  });
});
