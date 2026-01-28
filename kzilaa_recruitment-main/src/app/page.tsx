'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowRight, 
  ShieldCheck, 
  Terminal, 
  Zap, 
  Github, 
  Layers 
} from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#09090b] text-white selection:bg-[#26baff]/30 selection:text-[#26baff] relative overflow-hidden">
      
      {/* 1. BACKGROUND ORNAMENTATION */}
      <div className="absolute top-0 left-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none" />
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-[#26baff]/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#f0634d]/10 blur-[120px] rounded-full pointer-events-none" />
      
      {/* 2. NAVIGATION */}
      <nav className="relative z-20 flex justify-between items-center px-6 py-8 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 bg-white rounded-lg flex items-center justify-center">
            <span className="text-black font-black text-xl italic">K</span>
          </div>
          <span className="font-black tracking-tighter text-xl uppercase">SRMKZILLA</span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-xs font-mono uppercase tracking-widest text-zinc-500">
          <a href="#domains" className="hover:text-white transition-colors">Domains</a>
          <a href="#process" className="hover:text-white transition-colors">Process</a>
          <Link href="/login">
            <Button variant="outline" className="border-zinc-800 bg-transparent hover:bg-zinc-900">
              Sign In
            </Button>
          </Link>
        </div>
      </nav>

      {/* 3. HERO SECTION */}
      <main className="relative z-10 max-w-7xl mx-auto px-6 pt-20 pb-32">
        <div className="flex flex-col items-center text-center space-y-8">
          <Badge variant="outline" className="py-1 px-4 border-[#26baff]/30 text-[#26baff] bg-[#26baff]/5 rounded-full animate-in fade-in slide-in-from-top-4 duration-1000">
            <Zap className="h-3 w-3 mr-2 fill-current" /> Recruitment 2026 is Live
          </Badge>
          
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.9] max-w-4xl animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
            BUILD THE <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#26baff] to-[#f0634d]">FUTURE</span> OF CAMPUS TECH.
          </h1>
          
          <p className="text-zinc-500 text-lg md:text-xl max-w-2xl font-medium animate-in fade-in duration-1000 delay-500">
            Join SRM's premier technical club. We are looking for developers, designers, content creators, and corporate leaders to push the boundaries.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4 animate-in fade-in zoom-in duration-1000 delay-700">
            <Link href="/login">
              <Button size="lg" className="h-14 px-10 bg-white text-black hover:bg-zinc-200 font-black text-lg rounded-xl shadow-[0_0_30px_rgba(255,255,255,0.15)]">
                Start Application <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            
          </div>
        </div>

        {/* 4. FEATURE GRID */}
        <div id="domains" className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-32 animate-in fade-in duration-1000 delay-1000">
          <Card 
            icon={<Terminal className="text-[#26baff]" />} 
            title="Technical" 
            desc="Engineers building production-grade apps, AI models, and complex systems." 
          />
          <Card 
            icon={<Layers className="text-[#f0634d]" />} 
            title="Creatives" 
            desc="Designers crafting high-fidelity UI/UX, motion graphics, and visual identities." 
          />
          <Card 
            icon={<ShieldCheck className="text-yellow-500" />} 
            title="Corporate" 
            desc="Leaders managing logistics, sponsorships, and external relations." 
          />
        </div>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-zinc-900 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-zinc-600 text-xs font-mono tracking-widest uppercase">
            © 2026 SRMKZILLA — MADE WITH NOISE & PIXELS
          </p>
          <div className="flex gap-8 text-zinc-500 text-[10px] font-bold uppercase tracking-widest">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

// Reusable Feature Card Component
function Card({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <div className="p-8 rounded-2xl bg-zinc-900/30 border border-zinc-800/50 hover:border-zinc-700 transition-all group backdrop-blur-sm">
      <div className="p-3 bg-zinc-900 rounded-xl w-fit mb-6 border border-zinc-800 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-2 tracking-tight">{title}</h3>
      <p className="text-zinc-500 text-sm leading-relaxed">{desc}</p>
    </div>
  );
}