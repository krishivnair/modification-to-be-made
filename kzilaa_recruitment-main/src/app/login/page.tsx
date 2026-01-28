'use client';

import { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button'; 
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Loader2, ShieldCheck, AlertCircle, Globe, Lock } from 'lucide-react';
import toast from 'react-hot-toast';

function AuthContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [status, setStatus] = useState<'idle' | 'redirecting' | 'verifying'>('idle');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const code = searchParams.get('code');
    if (code) {
      handleCallback(code);
    }
  }, [searchParams]);

  const handleInitOAuth = () => {
    setStatus('redirecting');
    const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
    // Direct redirect to the backend init endpoint
    window.location.href = `${baseUrl}/api/v1/recruitment/candidates/auth/init`;
  };

  const handleCallback = async (code: string) => {
    setStatus('verifying');
    try {
      const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
      const response = await fetch(`${baseUrl}/api/v1/recruitment/candidates/auth/use/google`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${code}`,
          'Content-Type': 'application/json',
        },
      });

      const data = await response.json();

      if (response.ok && data.token) {
        localStorage.setItem('auth_token', data.token);
        toast.success(data.message);
        router.push('/dashboard');
      } else {
        setError(data.message || "Domain unauthorized. Use @srmist.edu.in");
        setStatus('idle');
      }
    } catch (err) {
      setError("Connection to Secure Gateway failed.");
      setStatus('idle');
    }
  };

  return (
    <div className="z-10 w-full max-w-[420px] space-y-8 animate-in fade-in zoom-in duration-700">
      <div className="text-center space-y-2">
        <div className="inline-flex p-3 rounded-2xl bg-[#26baff]/10 border border-[#26baff]/20 text-[#26baff] mb-4">
          <ShieldCheck className="h-8 w-8" />
        </div>
        <h1 className="text-4xl font-black tracking-tighter text-white uppercase">
          Portal <span className="text-[#26baff]">v2.0</span>
        </h1>
        <p className="text-zinc-500 font-mono text-[10px] uppercase tracking-[0.4em]">Unified Identity Gateway</p>
      </div>

      <Card className="bg-[#0a0a0a]/80 border-zinc-800 backdrop-blur-xl border-t-[#26baff]/40 border-t-2 shadow-2xl">
        <CardHeader className="text-center pb-2">
          <CardTitle className="text-xl font-bold text-white">Entry Protocol</CardTitle>
          <CardDescription className="text-zinc-500 text-xs">
            New candidates will be automatically registered. Existing users will be logged in.
          </CardDescription>
        </CardHeader>

        <CardContent className="pt-6 space-y-6">
          {error && (
            <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center gap-3 text-red-500 text-[11px] font-medium animate-shake">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="space-y-3">
            <button
              disabled={status !== 'idle'}
              onClick={handleInitOAuth}
              className={`w-full h-14 rounded-xl flex items-center justify-center gap-3 font-bold transition-all duration-300 
                ${status === 'idle' 
                  ? 'bg-white text-black hover:scale-[1.02] active:scale-95 shadow-[0_0_20px_rgba(255,255,255,0.1)]' 
                  : 'bg-zinc-900 text-zinc-500 cursor-not-allowed'}`}
            >
              {status === 'idle' ? (
                <>
                  <img src="https://www.svgrepo.com/show/355037/google.svg" className="h-5 w-5" alt="Google" />
                  Continue to SRMIST Login
                </>
              ) : (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  {status === 'redirecting' ? 'Redirecting to Google...' : 'Establishing Session...'}
                </>
              )}
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-2">
            <div className="flex items-center gap-2 text-zinc-600">
              <Globe className="h-3 w-3" />
              <span className="text-[9px] font-mono tracking-widest uppercase">Public Node</span>
            </div>
            <div className="flex items-center gap-2 text-zinc-600 justify-end">
              <Lock className="h-3 w-3" />
              <span className="text-[9px] font-mono tracking-widest uppercase">AES-256</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <p className="text-center text-[10px] text-zinc-700 font-mono tracking-tighter">
        AUTHORIZED ACCESS ONLY. ALL CONNECTIONS ARE LOGGED.
      </p>
    </div>
  );
}

// Main Page Export with Suspense for useSearchParams
export default function LoginPage() {
  return (
    <div className="min-h-screen bg-[#09090b] flex flex-col items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#26baff]/5 blur-[120px] rounded-full" />
      
      <Suspense fallback={<Loader2 className="animate-spin text-zinc-800" />}>
        <AuthContent />
      </Suspense>
    </div>
  );
}