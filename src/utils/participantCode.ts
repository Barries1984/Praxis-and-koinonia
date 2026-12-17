const TIER_CODE_MAP: Record<'entry' | 'honours' | 'doctoral', string> = {
  entry: 'ENTRY',
  honours: 'HONS',
  doctoral: 'NQF10',
};

function randomThreeDigits(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    const buffer = new Uint32Array(1);
    crypto.getRandomValues(buffer);
    return String(buffer[0] % 1000).padStart(3, '0');
  }
  return String(Math.floor(Math.random() * 1000)).padStart(3, '0');
}

export function makeParticipantCode(
  tierId: 'entry' | 'honours' | 'doctoral'
): string {
  const tierCode = TIER_CODE_MAP[tierId];
  return `PRAXIS-${tierCode}-${randomThreeDigits()}`;
}
