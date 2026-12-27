const normalize = (value: unknown): string =>
  typeof value === 'string' ? value.trim().replace(/\s+/g, ' ').toLowerCase() : '';

const placeholders = new Set(['', 'tbd', 'n/a', 'na', 'unknown']);

export function findUniqueWardByNumber<T extends { number?: string | null }>(
  wards: readonly T[],
  input: string,
): T | null {
  const number = normalize(input);
  if (!number) return null;
  const matches = wards.filter((ward) => normalize(ward.number) === number);
  return matches.length === 1 ? matches[0] : null;
}

export function findUniqueConstituency<T extends { name: string; state: string }>(
  options: readonly T[],
  name: unknown,
  state: unknown,
): T | null {
  const wantedName = normalize(name);
  const wantedState = normalize(state);
  if (placeholders.has(wantedName) || !wantedState) return null;
  const matches = options.filter((option) =>
    normalize(option.name) === wantedName && normalize(option.state) === wantedState,
  );
  return matches.length === 1 ? matches[0] : null;
}
