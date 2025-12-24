import { NextResponse } from 'next/server';
import type { NextRequest, NextFetchEvent } from 'next/server';

// Helper to decode JWT payload without library (Edge Runtime compatible)
function getUserIdFromToken(token: string): string | null {
    try {
        const parts = token.split('.');
        if (parts.length !== 3) return null;

        // Decode base64url
        const base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
        const jsonPayload = decodeURIComponent(
            atob(base64)
                .split('')
                .map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
                .join('')
        );

        const payload = JSON.parse(jsonPayload);
        return payload.userId || payload.sub || null;
    } catch (e) {
        return null;
    }
}


export function middleware(request: NextRequest, event: NextFetchEvent) {
    // Capture start time
    const start = Date.now();

    // Extract identifying info
    const token = request.cookies.get('token')?.value;
    const userId = token ? getUserIdFromToken(token) : null;
    const sourceIp = request.ip || request.headers.get('x-forwarded-for') || 'unknown';

    // Proceed with request
    const response = NextResponse.next();

    // Calculate duration
    const duration = Date.now() - start;

    // Structured Log Object
    const logEntry = {
        timestamp: new Date().toISOString(),
        source_ip: sourceIp,
        user_id: userId,
        http_method: request.method,
        endpoint: request.nextUrl.pathname,
        status_code: response.status,
        response_time_ms: duration,
        user_agent: request.headers.get('user-agent') || null,
    };

    // Skip logging for static assets/next internals to reduce noise
    // ALSO skip the log endpoint itself to prevent infinite loops
    if (
        !request.nextUrl.pathname.startsWith('/_next') &&
        !request.nextUrl.pathname.startsWith('/favicon.ico') &&
        !request.nextUrl.pathname.startsWith('/api/system/log') &&
        !request.nextUrl.pathname.match(/\.(png|jpg|jpeg|gif|svg|css|js)$/)
    ) {
        // 1. Log to stdout (Centralized Logging)
        console.log(JSON.stringify(logEntry));

        // 2. Relay to File System (Fire-and-forget)
        // We use waitUntil to prevent the runtime from killing the fetch
        const logPromise = fetch(`${request.nextUrl.origin}/api/system/log`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(logEntry),
        }).catch(err => {
            // Silently fail if logging fails to prevent crashing the app
            console.error('Log relay failed', err);
        });

        event.waitUntil(logPromise);
    }

    return response;
}

// Config to match all routes
export const config = {
    matcher: '/:path*',
};
