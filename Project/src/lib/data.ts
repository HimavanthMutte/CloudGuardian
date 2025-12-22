import { TrafficData, BlockedIp, AuditLog, UserProfile, UserAlert, SystemHealthService, TrafficAnalysisData, AttackLog } from './types';
import { Server, Network, Database, Shield } from 'lucide-react';

// This file now contains only data that is truly static or for demonstration
// purposes where a database is not yet connected.

export const attackLogs: AttackLog[] = [
  { id: '1', attackType: 'SQL Injection', sourceIp: '192.168.1.101', targetWebsite: 'webapp-prod.com', timestamp: new Date(Date.now() - 2 * 60 * 1000).toISOString(), severity: 'Critical', description: 'Attempted to inject malicious SQL via login form.', status: 'Blocked' },
  { id: '2', attackType: 'XSS', sourceIp: '10.0.0.5', targetWebsite: 'webapp-prod.com', timestamp: new Date(Date.now() - 15 * 60 * 1000).toISOString(), severity: 'Warning', description: 'Cross-site scripting attempt on search results page.', status: 'Detected' },
  { id: '3', attackType: 'Brute-force', sourceIp: '203.0.113.25', targetWebsite: 'webapp-prod.com', timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(), severity: 'Warning', description: 'Multiple failed login attempts for user `admin`.', status: 'Detected' },
  { id: '4', attackType: 'SQL Injection', sourceIp: '172.16.0.12', targetWebsite: 'webapp-prod.com', timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(), severity: 'Critical', description: 'SQL injection detected in API endpoint /api/products.', status: 'Blocked' },
  { id: '5', attackType: 'Normal', sourceIp: '8.8.8.8', targetWebsite: 'webapp-prod.com', timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(), severity: 'Info', description: 'Successful login from a new device.', status: 'Resolved' },
  { id: '6', attackType: 'XSS', sourceIp: '198.51.100.3', targetWebsite: 'webapp-prod.com', timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(), severity: 'Low', description: 'Reflected XSS in URL parameter `ref`.', status: 'Resolved' },
];

export function generateTrafficData(points: number = 30): TrafficData[] {
  return Array.from({ length: points }, (_, i) => ({
    time: new Date(Date.now() - (points - 1 - i) * 60 * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    requests: Math.floor(Math.random() * (200 - 50 + 1)) + 50 + (i > 20 && i < 25 ? Math.floor(Math.random() * 200) : 0),
  }));
}

export const blockedIps: BlockedIp[] = [
  { ip: '192.168.1.101', reason: 'SQL Injection attempt', blockedAt: new Date(Date.now() - 2 * 60 * 1000).toISOString() },
  { ip: '172.16.0.12', reason: 'Critical SQL Injection', blockedAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString() },
];

export const auditLogs: AuditLog[] = [
  { id: '1', timestamp: new Date(Date.now() - 2 * 60 * 1000).toISOString(), user: 'SYSTEM', action: 'BLOCK_IP', details: 'IP 192.168.1.101 blocked due to SQL Injection.' },
  { id: '2', timestamp: new Date(Date.now() - 10 * 60 * 1000).toISOString(), user: 'Admin', action: 'LOGIN', details: 'Admin logged in successfully.' },
  { id: '3', timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(), user: 'SYSTEM', action: 'BLOCK_IP', details: 'IP 172.16.0.12 blocked due to critical SQL Injection.' },
  { id: '4', timestamp: new Date(Date.now() - 23 * 60 * 60 * 1000).toISOString(), user: 'Admin', action: 'MANUAL_UNBLOCK', details: 'IP 198.51.100.3 unblocked.' },
];

// Unread alerts are still static for now, this would come from a user-specific collection in a real app
export const userAlerts: UserAlert[] = [
  { id: '1', attackType: 'SQL Injection', timestamp: new Date(Date.now() - 2 * 60 * 1000).toISOString(), severity: 'Critical', read: false },
  { id: '2', attackType: 'XSS', timestamp: new Date(Date.now() - 15 * 60 * 1000).toISOString(), severity: 'Warning', read: true },
  { id: '3', attackType: 'Brute-force', timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(), severity: 'Warning', read: true },
];

export const systemHealth: SystemHealthService[] = [
  { name: 'Web Servers', status: 'Operational', icon: Server },
  { name: 'API Gateway', status: 'Operational', icon: Network },
  { name: 'Databases', status: 'Degraded Performance', icon: Database },
  { name: 'IDS Engine', status: 'Operational', icon: Shield },
];

export const trafficAnalysisData: TrafficAnalysisData[] = Array.from({ length: 24 }, (_, i) => ({
  time: `${i}:00`,
  normal: Math.floor(Math.random() * (10000 - 5000 + 1)) + 5000,
  suspicious: Math.floor(Math.random() * (1000 - 100 + 1)) + 100,
}));
