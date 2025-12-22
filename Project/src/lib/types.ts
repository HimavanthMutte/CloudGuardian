import type { LucideIcon } from 'lucide-react';

export type AttackLog = {
  id: string;
  attackType: 'SQL Injection' | 'XSS' | 'Brute-force' | 'Normal';
  sourceIp: string;
  targetWebsite: string;
  timestamp: string;
  severity: 'Critical' | 'Warning' | 'Low' | 'Info';
  description: string;
  status: 'Detected' | 'Blocked' | 'Resolved';
};


export type TrafficData = {
  time: string;
  requests: number;
};

export type BlockedIp = {
  ip: string;
  reason: string;
  blockedAt: string;
};

export type AuditLog = {
  id: string;
  timestamp: string;
  user: string;
  action: string;
  details: string;
};

export type UserProfile = {
  id: string;
  username: string;
  email: string;
  approved: boolean;
};

export type UserAlert = {
    id: string;
    attackType: string;
    timestamp: string;
    severity: 'Critical' | 'Warning';
    read: boolean;
};

export type SystemHealthService = {
  name: string;
  status: 'Operational' | 'Degraded Performance' | 'Outage';
  icon: LucideIcon;
};

export type TrafficAnalysisData = {
  time: string;
  normal: number;
  suspicious: number;
  requests?: number;
};

export type RawIDSLog = {
  id: string;
  ip: string;
  url: string;
  attackType: 'SQL_INJECTION' | 'XSS' | 'BRUTE_FORCE' | 'NORMAL';
  severity: number; // 0–10
  timestamp: string;
};