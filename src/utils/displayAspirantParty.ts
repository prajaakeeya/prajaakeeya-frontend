export const displayAspirantParty = (party?: string | null): string =>
  party == null || party.trim() === '' || party.trim().toLowerCase() === 'independent' ? 'Uttama Prajaakeeya Party' : party;
