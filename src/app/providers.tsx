'use client';

import { SessionProvider } from 'next-auth/react';
import { AuthProvider } from '@/contexts/AuthContext';
import Navbar from '@/components/Layout/Navbar';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <AuthProvider>
        <Navbar />
        <main className="min-h-screen bg-gray-50">{children}</main>
      </AuthProvider>
    </SessionProvider>
  );
}