'use client';

import type { AttackLog } from './types';

const ATTACK_TYPES: AttackLog['attackType'][] = ['SQL Injection', 'XSS', 'Brute-force'];
const IP_ADDRESSES = [
  '198.51.100.22',
  '203.0.113.84',
  '192.0.2.145',
  '10.10.20.30',
  '172.16.31.42',
  '8.8.8.8',
  '1.1.1.1',
  '208.67.222.222',
  '11.22.33.44',
  '13.14.15.16'
];

function getRandomElement<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function createRandomAttack(): any {
  const attackType = getRandomElement(ATTACK_TYPES);
  let severity: AttackLog['severity'];

  switch (attackType) {
    case 'SQL Injection':
      severity = 'Critical';
      break;
    case 'XSS':
      severity = 'Warning';
      break;
    case 'Brute-force':
    default:
      severity = 'Low';
      break;
  }

  return {
    category: 'attack',
    attackType: attackType,
    sourceIp: getRandomElement(IP_ADDRESSES),
    targetWebsite: 'webapp-prod.com',
    timestamp: new Date().toISOString(),
    severity: severity,
    description: `Simulated ${attackType} attack detected from ${IP_ADDRESSES[Math.floor(Math.random() * IP_ADDRESSES.length)]}`,
    status: Math.random() > 0.7 ? 'Blocked' : 'Detected',
  };
}

let simulatorInterval: NodeJS.Timeout | null = null;

export function startAttackSimulator() {
  if (simulatorInterval) {
    return;
  }

  simulatorInterval = setInterval(async () => {
    try {
      const newAttack = createRandomAttack();
      await fetch('/api/logs', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(newAttack)
      });
    } catch (error) {
      console.error('Failed to add simulated attack log:', error);
    }
  }, 7000);
}

export function stopAttackSimulator() {
  if (simulatorInterval) {
    clearInterval(simulatorInterval);
    simulatorInterval = null;
  }
}
