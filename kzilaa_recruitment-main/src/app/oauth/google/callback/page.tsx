'use client';

import { useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';

export default function GoogleCallback() {
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    const code = searchParams.get('code');

    if (code) {
      // Send the code to your backend exchange endpoint
      exchangeCode(code);
    } else {
      toast.error("No authorization code found.");
      router.push('/login');
    }
  }, [searchParams]);

  const exchangeCode = async (code: string) => {
    try {
      const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
      
      const response = await fetch(`${baseUrl}/api/v1/recruitment/candidates/auth/use/google`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${code}`, // Backend expects code here
          'Content-Type': 'application/json',
        },
      });

      const data = await response.json();

      if (response.ok && data.token) {
        // 1. Save Token
        localStorage.setItem('auth_token', data.token);
        document.cookie = `auth_token=${data.token}; path=/; max-age=86400; SameSite=Lax`;
        
        toast.success("Identity Verified");
        router.push('/dashboard');
      } else {
        toast.error(data.message || "Domain unauthorized. Use @srmist.edu.in");
        router.push('/login');
      }
    } catch (err) {
      toast.error("Security handshake failed.");
      router.push('/login');
    }
  };

  return (
    <div className="min-h-screen bg-[#09090b] flex flex-col items-center justify-center">
      <div className="space-y-4 text-center">
        <Loader2 className="h-12 w-12 animate-spin text-[#26baff] mx-auto" />
        <p className="text-zinc-500 font-mono text-xs uppercase tracking-[0.3em] animate-pulse">
          Exchanging Security Tokens...
        </p>
      </div>
    </div>
  );
}