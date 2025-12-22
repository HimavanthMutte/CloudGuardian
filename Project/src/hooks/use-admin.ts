'use client';

import { useAuth } from '@/context/AuthContext';

export function useAdmin() {
  const { user, isLoading } = useAuth();

  const isAdmin = user?.role === 'admin';

  return { isAdmin, isAdminLoading: isLoading };
}
