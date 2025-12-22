"use client";

import React, { createContext, useContext, useEffect, useState } from 'react';
import useSWR from 'swr';
import { useRouter } from 'next/navigation';
import Cookies from 'js-cookie';

interface User {
    _id: string;
    email: string;
    role: string;
    displayName?: string;
}

interface AuthContextType {
    user: User | null;
    loading: boolean;
    isLoading: boolean;
    login: (data: any) => Promise<void>;
    register: (data: any) => Promise<void>;
    logout: () => Promise<void>;
    refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
    user: null,
    loading: true,
    isLoading: true,
    login: async () => { },
    register: async () => { },
    logout: async () => { },
    refreshUser: async () => { },
});

export const useAuth = () => useContext(AuthContext);

const fetcher = (url: string) => fetch(url).then((res) => {
    if (!res.ok) throw new Error('Not authenticated');
    return res.json();
});

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const router = useRouter();
    const { data, error, mutate } = useSWR('/api/auth/me', fetcher, {
        shouldRetryOnError: false,
        revalidateOnFocus: false,
    });

    const loading = data === undefined && !error;
    const user = data?.user || null;

    const login = async (formData: any) => {
        const res = await fetch('/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formData),
        });

        const data = await res.json();
        if (!res.ok) throw new Error(data.message);

        await mutate(); // Refresh user data
        router.push('/dashboard');
    };

    const register = async (formData: any) => {
        const res = await fetch('/api/auth/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formData),
        });

        const data = await res.json();
        if (!res.ok) throw new Error(data.message);

        await mutate(); // Refresh user data
        router.push('/dashboard');
    };

    const logout = async () => {
        try {
            // Attempt server-side logout with a timeout
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 2000); // 2 second timeout

            await fetch('/api/auth/logout', {
                method: 'POST',
                signal: controller.signal
            });
            clearTimeout(timeoutId);
        } catch (error) {
            console.error('Logout API call failed or timed out', error);
        } finally {
            // Always clean up client side and redirect
            Cookies.remove('token');
            await mutate(null, false);
            router.push('/login');
            router.refresh(); // Ensure strict refresh of the page state
        }
    };

    const refreshUser = async () => {
        await mutate();
    };

    return (
        <AuthContext.Provider value={{ user, loading, isLoading: loading, login, register, logout, refreshUser }}>
            {children}
        </AuthContext.Provider>
    );
};
