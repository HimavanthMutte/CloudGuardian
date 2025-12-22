export function normalizeAttack(input: any) {
  const now = new Date().toISOString()

  return {
    attackType: input.type ?? 'Unknown',
    severity:
      input.type === 'SQL Injection' || input.type === 'Brute-force'
        ? 'Critical'
        : 'Warning',
    sourceIp: input.ip ?? '0.0.0.0',
    target: input.url ?? '/',
    payload: input.payload ?? '',
    timestamp: now,
    status: 'Detected',
  }
}
