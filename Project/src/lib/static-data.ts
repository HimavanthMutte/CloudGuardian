// Static Data Generator for CloudGuardian
// Generates consistent, realistic attack logs, alerts, and traffic data

export interface AttackLog {
    id: string;
    category: 'attack';
    attackType: 'SQL Injection' | 'XSS' | 'Brute-force' | 'Normal';
    sourceIp: string;
    destinationIp?: string;
    timestamp: string;
    severity: 'Critical' | 'Warning' | 'Low' | 'Info';
    message: string;
    status?: 'Detected' | 'Blocked' | 'Resolved';
    details?: {
        targetUrl?: string;
        payload?: string;
        status?: string;
    };
}

export interface Alert {
    id: string;
    userId?: string;
    type: 'attack' | 'warning' | 'info';
    title: string;
    message: string;
    severity: 'Critical' | 'Warning' | 'Low';
    read: boolean;
    timestamp: string;
    attackType: string;
}

export interface TrafficDataPoint {
    time: string;
    normal: number;
    suspicious: number;
    sql: number;
    xss: number;
    bruteforce: number;
    requests?: number;
}

// IP address pools
const ATTACKER_IPS = [
    '198.51.100.22', '203.0.113.84', '192.0.2.145', '10.10.20.30',
    '172.16.31.42', '45.76.89.123', '185.220.101.45', '91.134.56.78',
    '104.244.72.91', '167.99.143.22', '159.89.123.45', '178.62.91.234',
    '206.189.45.67', '142.93.78.123', '188.166.234.56', '165.227.123.89'
];

const TARGET_URLS = [
    '/login', '/admin', '/api/users', '/search', '/profile',
    '/dashboard', '/upload', '/settings', '/checkout', '/api/data'
];

// Generate attack logs for the last 30 days
function generateAttackLogs(): AttackLog[] {
    const logs: AttackLog[] = [];
    const now = new Date();
    const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

    // Generate 150 logs over 30 days
    for (let i = 0; i < 150; i++) {
        const timestamp = new Date(
            thirtyDaysAgo.getTime() + Math.random() * (now.getTime() - thirtyDaysAgo.getTime())
        );

        // Determine attack type (weighted distribution)
        const rand = Math.random();
        let attackType: AttackLog['attackType'];
        let severity: AttackLog['severity'];
        let status: 'Detected' | 'Blocked' | 'Resolved';

        if (rand < 0.30) {
            attackType = 'SQL Injection';
            severity = Math.random() > 0.3 ? 'Critical' : 'Warning';
            status = severity === 'Critical' ? 'Blocked' : 'Detected';
        } else if (rand < 0.55) {
            attackType = 'XSS';
            severity = Math.random() > 0.5 ? 'Warning' : 'Low';
            status = Math.random() > 0.4 ? 'Blocked' : 'Detected';
        } else if (rand < 0.80) {
            attackType = 'Brute-force';
            severity = Math.random() > 0.6 ? 'Warning' : 'Low';
            status = Math.random() > 0.5 ? 'Blocked' : 'Detected';
        } else {
            attackType = 'Normal';
            severity = 'Info';
            status = 'Detected';
        }

        const sourceIp = ATTACKER_IPS[Math.floor(Math.random() * ATTACKER_IPS.length)];
        const targetUrl = TARGET_URLS[Math.floor(Math.random() * TARGET_URLS.length)];

        logs.push({
            id: `log-${i + 1}`,
            category: 'attack',
            attackType,
            sourceIp,
            destinationIp: '192.168.1.100',
            timestamp: timestamp.toISOString(),
            severity,
            message: `${attackType} attack detected from ${sourceIp} targeting ${targetUrl}`,
            status,
            details: {
                targetUrl,
                status,
            }
        });
    }

    // Sort by timestamp (newest first)
    return logs.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
}

// Generate alerts based on attack logs
function generateAlerts(attackLogs: AttackLog[]): Alert[] {
    const alerts: Alert[] = [];

    // Create alerts for critical and warning attacks
    const criticalLogs = attackLogs.filter(log =>
        log.severity === 'Critical' || log.severity === 'Warning'
    ).slice(0, 50); // Top 50 most recent

    criticalLogs.forEach((log, index) => {
        // Severity is already Critical or Warning due to filter above
        alerts.push({
            id: `alert-${index + 1}`,
            type: log.severity === 'Critical' ? 'attack' : 'warning',
            title: `${log.attackType} Detected`,
            message: log.message,
            severity: log.severity as 'Critical' | 'Warning',
            read: Math.random() > 0.3, // 70% read, 30% unread
            timestamp: log.timestamp,
            attackType: log.attackType,
        });
    });

    return alerts;
}

// Generate traffic data for charts (last 7 days, hourly)
function generateTrafficData(): TrafficDataPoint[] {
    const data: TrafficDataPoint[] = [];
    const now = new Date();

    // Generate data for last 7 days
    for (let day = 6; day >= 0; day--) {
        const date = new Date(now.getTime() - day * 24 * 60 * 60 * 1000);
        const dateStr = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

        // Simulate daily patterns
        const baseNormal = 800 + Math.random() * 400;
        const baseSuspicious = 50 + Math.random() * 100;

        data.push({
            time: dateStr,
            normal: Math.floor(baseNormal),
            suspicious: Math.floor(baseSuspicious),
            sql: Math.floor(baseSuspicious * 0.35),
            xss: Math.floor(baseSuspicious * 0.30),
            bruteforce: Math.floor(baseSuspicious * 0.35),
            requests: Math.floor(baseNormal + baseSuspicious),
        });
    }

    return data;
}

// Generate hourly traffic data for detailed charts
function generateHourlyTrafficData(): TrafficDataPoint[] {
    const data: TrafficDataPoint[] = [];

    for (let hour = 0; hour < 24; hour++) {
        const timeStr = `${hour.toString().padStart(2, '0')}:00`;

        // Simulate hourly patterns (more traffic during business hours)
        let normalMultiplier = 1.0;
        if (hour >= 9 && hour <= 17) {
            normalMultiplier = 1.5 + Math.random() * 0.5;
        } else if (hour >= 0 && hour <= 6) {
            normalMultiplier = 0.3 + Math.random() * 0.2;
        }

        const normal = Math.floor((30 + Math.random() * 20) * normalMultiplier);
        const suspicious = Math.floor(2 + Math.random() * 8);

        data.push({
            time: timeStr,
            normal,
            suspicious,
            sql: Math.floor(suspicious * 0.35),
            xss: Math.floor(suspicious * 0.30),
            bruteforce: Math.floor(suspicious * 0.35),
            requests: normal + suspicious,
        });
    }

    return data;
}

// Calculate statistics from attack logs
export function calculateStatistics(logs: AttackLog[]) {
    const total = logs.length;
    const blocked = logs.filter(log => log.status === 'Blocked' || log.details?.status === 'Blocked').length;
    const critical = logs.filter(log => log.severity === 'Critical').length;

    const byType = {
        sqlInjection: logs.filter(log => log.attackType === 'SQL Injection').length,
        xss: logs.filter(log => log.attackType === 'XSS').length,
        bruteforce: logs.filter(log => log.attackType === 'Brute-force').length,
        normal: logs.filter(log => log.attackType === 'Normal').length,
    };

    return {
        total,
        blocked,
        critical,
        byType,
    };
}

// Generate and export all static data
const attackLogs = generateAttackLogs();
const alerts = generateAlerts(attackLogs);
const trafficData = generateTrafficData();
const hourlyTrafficData = generateHourlyTrafficData();
const statistics = calculateStatistics(attackLogs);

export const STATIC_ATTACK_LOGS = attackLogs;
export const STATIC_ALERTS = alerts;
export const STATIC_TRAFFIC_DATA = trafficData;
export const STATIC_HOURLY_TRAFFIC_DATA = hourlyTrafficData;
export const STATIC_STATISTICS = statistics;

// Export user-specific alerts (for demonstration)
export const USER_ALERTS = alerts.slice(0, 20); // First 20 alerts for users
