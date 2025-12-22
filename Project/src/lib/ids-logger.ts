import type { AttackLog, RawIDSLog } from './types';

export function normalizeIDSLog(raw: RawIDSLog): AttackLog {
  let severityLabel: AttackLog['severity'] = 'Info';
  let status: AttackLog['status'] = 'Detected';

  if (raw.severity >= 8) {
    severityLabel = 'Critical';
    status = 'Blocked';
  } else if (raw.severity >= 5) {
    severityLabel = 'Warning';
  } else if (raw.severity >= 3) {
    severityLabel = 'Low';
  }

  const attackTypeMap: Record<string, AttackLog['attackType']> = {
    SQL_INJECTION: 'SQL Injection',
    XSS: 'XSS',
    BRUTE_FORCE: 'Brute-force',
    NORMAL: 'Normal',
  };

  return {
    id: raw.id,
    attackType: attackTypeMap[raw.attackType],
    sourceIp: raw.ip,
    targetWebsite: raw.url,
    timestamp: raw.timestamp,
    severity: severityLabel,
    description: `Detected ${attackTypeMap[raw.attackType]} attempt on ${raw.url}`,
    status,
  };
}
