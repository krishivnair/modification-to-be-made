"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Clock,
  ArrowRight,
  Terminal,
  Briefcase,
  Feather,
  Calendar,
  Check,
  Plus,
  MapPin,
  Sparkles,
  User,
  Mail,
  Github,
  Linkedin,
  Phone,
  GraduationCap,
  Save,
  Loader2,
  LayoutDashboard,
  Layers
} from "lucide-react";

// --- Logic Imports ---
import { loadResponses,getDomainStatus,setDomainStatus} from "@/lib/storage"; 
import { questionsByDomain, Domain } from "@/lib/questions";
import { profileApi, ProfileData } from "@/lib/api/profile_api";
import { domainApi, DomainItem } from "@/lib/api/domain_api"; 
import toast from "react-hot-toast";

// ------------------------------------------------------------------
// UI METADATA (To style the API data)
// ------------------------------------------------------------------
const UI_METADATA: Record<string, any> = {
  technical: {
    icon: Terminal,
    hex: "#26baff",
    color: "text-[#26baff]",
    bg: "bg-[#26baff]/10",
    border: "border-[#26baff]/20",
    shadow: "hover:shadow-[0_10px_40px_-10px_rgba(38,186,255,0.3)]",
    skills: ["Full Stack", "AI/ML", "App Dev", "DevOps"],
  },
  corporate: {
    icon: Briefcase,
    hex: "#54a870",
    color: "text-[#54a870]",
    bg: "bg-[#54a870]/10",
    border: "border-[#54a870]/20",
    shadow: "hover:shadow-[0_10px_40px_-10px_rgba(84,168,112,0.3)]",
    skills: ["Sponsorships", "PR", "Marketing", "Finance"],
  },
  editorial: {
    icon: Feather,
    hex: "#f0634d",
    color: "text-[#f0634d]",
    bg: "bg-[#f0634d]/10",
    border: "border-[#f0634d]/20",
    shadow: "hover:shadow-[0_10px_40px_-10px_rgba(240,99,77,0.3)]",
    skills: ["Copywriting", "SEO", "Content Strategy"],
  },
  events: {
    icon: Calendar,
    hex: "#fde047",
    color: "text-[#fde047]",
    bg: "bg-[#fde047]/10",
    border: "border-[#fde047]/50",
    shadow: "hover:shadow-[0_10px_40px_-10px_rgba(253,224,71,0.3)]",
    skills: ["Operations", "Logistics", "Hospitality"],
  },
};

const APPLICATION_STAGES = [
  { step: 1, label: "Registration", hex: "#26baff" },
  { step: 2, label: "Task Phase", hex: "#54a870" },
  { step: 3, label: "Under Review", hex: "#f0634d" },
  { step: 4, label: "Interview", hex: "#fde047" },
  { step: 5, label: "Final Verdict", hex: "#26baff" },
];

export default function DashboardPage() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [activeView, setActiveView] = useState<'overview' | 'profile'>('overview');
  
  // Data State
  const [domains, setDomains] = useState<any[]>([]);
  const [activeTasks, setActiveTasks] = useState<any[]>([]);
  const [activeTaskTabId, setActiveTaskTabId] = useState<string>("");
  const [selectedDomain, setSelectedDomain] = useState<any | null>(null);
  const [stats, setStats] = useState({ selected: 0, submitted: 0, total: 0 });
  const [loadingDomains, setLoadingDomains] = useState(true);

  // Profile Logic State
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [savingProfile, setSavingProfile] = useState(false);

  useEffect(() => {
    setMounted(true);
    initializeDashboard();
  }, []);

  const initializeDashboard = async () => {
    setLoadingDomains(true);
    await Promise.all([fetchDomainsAndStats(), fetchProfileData()]);
    setLoadingDomains(false);
  };

  const fetchDomainsAndStats = async () => {
    const response = await domainApi.getAllDomains();
    
    if (response.status === 'success' && response.data) {
      const enrichedDomains = response.data.map((item: DomainItem) => {
        const uiKey = item.domain.toLowerCase();
        const meta = UI_METADATA[uiKey] || UI_METADATA['corporate'];
        
        // NEW: Check persistent status
        const persistentStatus = getDomainStatus(item.id);
        const responses = loadResponses(item.id);
        const answeredCount = Object.keys(responses).length;
        
        // Fallback total (should ideally come from questionsByDomain)
        const totalQuestions = questionsByDomain[item.domain.toLowerCase() as Domain]?.length || 10; 
        const progress = Math.round((answeredCount / totalQuestions) * 100);

        // Status Logic
        const isSubmitted = persistentStatus === 'submitted';
        const isStarted = persistentStatus === 'started' || answeredCount > 0;

        return {
          ...item,
          ...meta,
          label: item.domain,
          progress: isSubmitted ? 100 : progress,
          completedTasks: answeredCount,
          totalTasks: totalQuestions,
          isStarted,
          isSubmitted,
          // Stage 1: New, Stage 2: In Progress, Stage 3: Submitted
          stage: isSubmitted ? 3 : (isStarted ? 2 : 1) 
        };
      });

    setDomains(enrichedDomains);
    const active = enrichedDomains.filter(t => t.isStarted || t.isSubmitted);
    setActiveTasks(active);
      if (active.length > 0) setActiveTaskTabId(active[0].id);

      setStats({
        selected: active.length,
        submitted: enrichedDomains.reduce((acc, curr) => acc + curr.completedTasks, 0),
        total: enrichedDomains.reduce((acc, curr) => acc + curr.totalTasks, 0),
      });
    } else {
      toast.error("Failed to load recruitment tracks");
    }
  };

  const fetchProfileData = async () => {
    const response = await profileApi.getProfile();
    if (response.status === 'success' && response.data) {
      setProfile(response.data);
    }
  };

  const handleOptIn = async (domain: any) => {
    const queryParams = `domainId=${domain.id}&slug=${domain.domain.toLowerCase()}`;
    
    if (domain.isStarted || domain.isSubmitted) {
      router.push(`/form?${queryParams}`);
      return;
    }

    const res = await domainApi.optInToDomain(domain.id);
    
    if (res.status === 'success' || res.message.toLowerCase().includes("already")) {
      // NEW: Save "started" status locally immediately
      setDomainStatus(domain.id, 'started'); 
      
      toast.success(`Registered for ${domain.label}!`);
      router.push(`/form?${queryParams}`);
    } else {
      toast.error(res.message);
    }
  };

  const handleProfileUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile) return;
    setSavingProfile(true);
    const response = await profileApi.updateProfile(profile);
    if (response.status === 'success') {
      toast.success("Profile saved");
    } else {
      toast.error(response.message);
    }
    setSavingProfile(false);
  };

  if (!mounted) return null;

  const activeTaskData = activeTasks.find((t) => t.id === activeTaskTabId) || activeTasks[0];

  return (
    <div className="flex flex-col gap-8 py-8 md:py-8 px-4 md:px-12 bg-[#09090b] min-h-screen text-white relative">
      
      {/* 1. HEADER & VIEW SWITCHER */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-6 border-b border-zinc-800 pb-10">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight text-white mb-2">
            Welcome back,{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#26baff] to-[#f0634d]">
              {profile?.fullName || "Candidate"}
            </span>
          </h1>
          
          <div className="flex p-1 bg-zinc-900 rounded-xl w-fit border border-zinc-800 mt-4">
            <button 
                onClick={() => setActiveView('overview')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all ${activeView === 'overview' ? 'bg-zinc-800 text-white shadow-lg' : 'text-zinc-500 hover:text-white'}`}
            >
                <LayoutDashboard className="h-4 w-4" /> Overview
            </button>
            <button 
                onClick={() => setActiveView('profile')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all ${activeView === 'profile' ? 'bg-zinc-800 text-white shadow-lg' : 'text-zinc-500 hover:text-white'}`}
            >
                <User className="h-4 w-4" /> Profile
            </button>
          </div>
        </div>

        <div className="flex items-center gap-3 px-4 py-2 rounded-full bg-[#f0634d]/10 border border-[#f0634d]/20 text-[#f0634d] shadow-[0_0_15px_rgba(240,99,77,0.2)]">
          <Clock className="h-4 w-4 animate-pulse" />
          <span className="font-mono font-bold text-sm tracking-widest uppercase">
            DEADLINE: JAN 26
          </span>
        </div>
      </div>

      {activeView === 'overview' ? (
        <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
          {/* 2. MAIN GRID */}
          <div className="grid gap-6 md:grid-cols-3">
            {/* PROGRESS TILE */}
            <Card className="md:col-span-2 bg-zinc-950 border-zinc-800 relative overflow-hidden group flex flex-col">
              <div className="absolute right-0 top-0 h-[400px] w-[400px] rounded-full bg-[#26baff]/5 blur-[80px]" />
              <CardHeader className="relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                  <Badge className="bg-[#f0634d] text-white">ACTION REQUIRED</Badge>
                  <div className="flex p-1 bg-zinc-900 rounded-lg border border-zinc-800">
                    {activeTasks.length > 0 ? activeTasks.map((task) => (
                      <button
                        key={task.id}
                        onClick={() => setActiveTaskTabId(task.id)}
                        className={`px-4 py-1.5 rounded-md text-xs font-bold transition-all ${activeTaskTabId === task.id ? "bg-zinc-800 text-white shadow-md" : "text-zinc-500 hover:text-zinc-300"}`}
                      >
                        {task.label}
                      </button>
                    )) : <span className="text-[10px] px-3 text-zinc-600 font-mono uppercase">No Active Tracks</span>}
                  </div>
                </div>
                {activeTaskData ? (
                  <div className="mt-6">
                    <CardTitle className="text-3xl font-bold">{activeTaskData.label} Assessment</CardTitle>
                    <CardDescription className="text-base">You completed {activeTaskData.completedTasks}/{activeTaskData.totalTasks} tasks.</CardDescription>
                  </div>
                ) : (
                  <div className="mt-6"><CardTitle className="text-2xl font-bold">Pick Your Domain</CardTitle><CardDescription>Select a domain below to begin your journey.</CardDescription></div>
                )}
              </CardHeader>
              <CardContent className="relative z-10 flex-1">
                {activeTaskData && (
                  <div className="flex items-center gap-5 p-5 rounded-xl bg-white/5 border border-white/5 backdrop-blur-md">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border shadow-lg" style={{ backgroundColor: `${activeTaskData.hex}20`, borderColor: `${activeTaskData.hex}40`, color: activeTaskData.hex }}><activeTaskData.icon className="h-6 w-6" /></div>
                    <div className="w-full">
                      <div className="flex justify-between mb-2">
                        <p className="text-sm font-bold text-white">Progress</p>
                        <p className="text-sm font-mono" style={{ color: activeTaskData.hex }}>{activeTaskData.progress}%</p>
                      </div>
                      <div className="w-full bg-zinc-800 h-2.5 rounded-full overflow-hidden">
                        <div className="h-full transition-all duration-1000 ease-out" style={{ width: `${activeTaskData.progress}%`, backgroundColor: activeTaskData.hex }} />
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
              <CardFooter className="relative z-10 pb-8">
                <Button onClick={() => activeTaskData ? router.push(`/form?domain=${activeTaskData.id}`) : window.scrollTo({top: 800, behavior: 'smooth'})} className="w-full sm:w-auto bg-white text-black hover:bg-zinc-200 font-bold px-8">
                  {activeTaskData ? "Continue Assessment" : "View Domains"} <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardFooter>
            </Card>

            {/* Stats Card */}
            <Card className="bg-zinc-950 border-zinc-800 flex flex-col justify-between relative overflow-hidden">
              <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-[#26baff] via-[#54a870] to-[#f0634d]" />
              <CardHeader><CardTitle className="text-zinc-500 text-xs font-mono uppercase tracking-[0.2em]">Live Stats</CardTitle></CardHeader>
              <CardContent className="space-y-6">
                <div className="flex justify-between items-end"><span className="text-zinc-400 font-medium">Tracks Selected</span><span className="text-4xl font-extrabold text-white">{stats.selected}</span></div>
                <div className="w-full h-[1px] bg-zinc-900" />
                <div className="flex justify-between items-end"><span className="text-zinc-400 font-medium">Questions Answered</span><span className="text-4xl font-extrabold text-white">{stats.submitted}<span className="text-lg text-zinc-700">/{stats.total}</span></span></div>
              </CardContent>
              <CardFooter className="pb-6">
                <div className={`w-full py-2 px-3 rounded-lg border flex items-center justify-center gap-2 ${stats.selected > 0 ? "bg-[#54a870]/10 border-[#54a870]/20" : "bg-zinc-900 border-zinc-800"}`}>
                  {stats.selected > 0 && <div className="h-2 w-2 rounded-full bg-[#54a870] animate-pulse" />}
                  <span className={`text-[10px] font-bold tracking-widest ${stats.selected > 0 ? "text-[#54a870]" : "text-zinc-600"}`}>{stats.selected > 0 ? "ASSESSMENT ACTIVE" : "PROFILE PENDING"}</span>
                </div>
              </CardFooter>
            </Card>
          </div>

          {/* 3. YOUR DOMAINS GRID */}
          <div id="domains">
            <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-3"><Layers className="h-5 w-5 text-[#26baff]" /> Available Tracks</h2>
            {loadingDomains ? (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                {[1,2,3,4].map(i => <div key={i} className="h-40 rounded-xl bg-zinc-900 animate-pulse" />)}
              </div>
            ) : (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                {domains.map((domain) => (
                  <Card key={domain.id} onClick={() => setSelectedDomain(domain)} className={`bg-zinc-950 border-zinc-800 transition-all cursor-pointer group ${domain.shadow} hover:-translate-y-2`}>
                    <CardHeader>
                        <div className="flex justify-between items-start">
                          <div className={`p-3 rounded-xl transition-all ${domain.bg} ${domain.color}`}>
                            {domain.icon && <domain.icon className="h-6 w-6" />}
                          </div>
                          
                          {domain.isSubmitted ? (
                            <Badge className="bg-[#54a870] text-white border-0">SUBMITTED</Badge>
                          ) : domain.isStarted ? (
                            <Badge className="bg-zinc-800 text-zinc-400 border-0">IN PROGRESS</Badge>
                          ) : (
                            <Badge variant="outline" className="border-zinc-700 text-zinc-500 group-hover:text-white">
                              <Plus className="mr-1 h-3 w-3" /> APPLY
                            </Badge>
                          )}
                        </div>
                      <CardTitle className="mt-5 text-lg">{domain.label}</CardTitle>
                      <p className="text-xs text-zinc-500 line-clamp-1">{domain.subdomain}</p>
                    </CardHeader>
                  </Card>
                ))}
              </div>
            )}
          </div>

          {/* 4. APPLICATION TRACKER */}
          <div id="status">
            <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-3"><Sparkles className="h-5 w-5 text-[#f0634d]" /> Application Tracker</h2>
            <Card className="bg-zinc-950 border-zinc-800 p-8 overflow-x-auto scrollbar-hide">
                <div className="flex items-center justify-between min-w-[800px] px-8 relative h-[150px]">
                  <svg className="absolute top-0 left-0 w-full h-full pointer-events-none"><path d="M 20,75 L 950,75" fill="none" stroke="#27272a" strokeWidth="2" strokeDasharray="8 8" /></svg>
                  {APPLICATION_STAGES.map((stage) => {
                    const currentStage = activeTaskData?.stage || 1;
                    const isCompleted = currentStage > stage.step;
                    const isCurrent = currentStage === stage.step;
                    const color = isCompleted || isCurrent ? stage.hex : "#27272a";
                    return (
                      <div key={stage.step} className="relative z-10 flex flex-col items-center gap-4">
                        <div className={`h-12 w-12 flex items-center justify-center rounded-full border-2 bg-[#09090b] transition-all duration-500`} style={{ borderColor: color, color: color, boxShadow: isCurrent ? `0 0 20px ${color}40` : "none" }}>
                          {isCompleted ? <Check className="h-5 w-5" /> : isCurrent ? <MapPin className="h-5 w-5 animate-bounce" /> : <span className="text-xs font-mono">{stage.step}</span>}
                        </div>
                        <span className="text-[10px] font-bold tracking-widest uppercase" style={{ color: color }}>{stage.label}</span>
                      </div>
                    );
                  })}
                </div>
            </Card>
          </div>
        </div>
      ) : (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          <form onSubmit={handleProfileUpdate} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="space-y-6">
                <Card className="bg-zinc-950 border-zinc-800 overflow-hidden relative">
                    <div className="h-24 bg-gradient-to-br from-[#26baff] to-[#f0634d] opacity-10" />
                    <CardContent className="relative pt-0 text-center -mt-12">
                        <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${profile?.fullName}`} className="h-24 w-24 rounded-2xl border-4 border-zinc-950 bg-zinc-900 mx-auto object-cover" alt="avatar" />
                        <h2 className="text-xl font-black mt-4">{profile?.fullName}</h2>
                        <p className="text-zinc-500 font-mono text-xs">{profile?.registerNumber}</p>
                        <div className="mt-6 pt-6 border-t border-zinc-900 space-y-4 text-left text-sm text-zinc-400">
                            <div className="flex items-center gap-3"><Mail className="h-4 w-4 text-zinc-600" /> {profile?.studentEmail}</div>
                            <div className="flex items-center gap-3"><GraduationCap className="h-4 w-4 text-zinc-600" /> Year {profile?.yearOfStudy} — {profile?.department}</div>
                        </div>
                    </CardContent>
                </Card>
            </div>

            <div className="lg:col-span-2 space-y-6">
                <Card className="bg-zinc-950 border-zinc-800">
                    <CardHeader><CardTitle className="text-xl font-bold">Profile Settings</CardTitle><CardDescription>Update your mutable assessment data.</CardDescription></CardHeader>
                    <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Phone Number</label>
                            <div className="relative"><Phone className="absolute left-3 top-3 h-4 w-4 text-zinc-600" /><Input value={profile?.contactNumber || ''} onChange={(e) => setProfile(p => p ? {...p, contactNumber: e.target.value} : null)} className="pl-10 bg-zinc-900/50 border-zinc-800" /></div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Personal Email</label>
                            <div className="relative"><Mail className="absolute left-3 top-3 h-4 w-4 text-zinc-600" /><Input value={profile?.personalEmail || ''} onChange={(e) => setProfile(p => p ? {...p, personalEmail: e.target.value} : null)} className="pl-10 bg-zinc-900/50 border-zinc-800" /></div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest">GitHub Profile</label>
                            <div className="relative"><Github className="absolute left-3 top-3 h-4 w-4 text-zinc-600" /><Input value={profile?.githubProfile || ''} onChange={(e) => setProfile(p => p ? {...p, githubProfile: e.target.value} : null)} className="pl-10 bg-zinc-900/50 border-zinc-800" /></div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest">LinkedIn Profile</label>
                            <div className="relative"><Linkedin className="absolute left-3 top-3 h-4 w-4 text-zinc-600" /><Input value={profile?.linkedinProfile || ''} onChange={(e) => setProfile(p => p ? {...p, linkedinProfile: e.target.value} : null)} className="pl-10 bg-zinc-900/50 border-zinc-800" /></div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Department</label>
                            <div className="relative">
                                <GraduationCap className="absolute left-3 top-3 h-4 w-4 text-zinc-600" />
                                <Input 
                                    placeholder="e.g. CSE, ECE, Mechanical"
                                    value={profile?.department || ''} 
                                    onChange={(e) => setProfile(p => p ? {...p, department: e.target.value} : null)} 
                                    className="pl-10 bg-zinc-900/50 border-zinc-800" 
                                />
                            </div>
                        </div>
                        {/* DEGREE FIELD */}
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Degree</label>
                            <div className="relative">
                                <Layers className="absolute left-3 top-3 h-4 w-4 text-zinc-600" />
                                <Input 
                                    placeholder="e.g. B.Tech, M.Tech, BBA"
                                    value={profile?.degree || ''} 
                                    onChange={(e) => setProfile(p => p ? {...p, degree: e.target.value} : null)} 
                                    className="pl-10 bg-zinc-900/50 border-zinc-800" 
                                />
                            </div>
                        </div>
                    </CardContent>
                    <CardFooter className="border-t border-zinc-900 pt-6">
                        <Button type="submit" disabled={savingProfile} className="bg-white text-black hover:bg-zinc-200 font-bold ml-auto px-8">
                            {savingProfile ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Save className="h-4 w-4 mr-2" />} Save Changes
                        </Button>
                    </CardFooter>
                </Card>
            </div>
          </form>
        </div>
      )}

      {/* DOMAIN MODAL POPUP */}
      {selectedDomain && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setSelectedDomain(null)} />
          <Card className="relative z-10 w-full max-w-lg bg-zinc-950 border-zinc-800 overflow-hidden shadow-2xl">
            <div className="h-1.5 w-full" style={{ backgroundColor: selectedDomain.hex }} />
            <CardHeader><div className="flex items-center gap-4"><div className={`p-4 rounded-xl ${selectedDomain.bg} ${selectedDomain.color} border ${selectedDomain.border}`}><selectedDomain.icon className="h-8 w-8" /></div><CardTitle className="text-2xl font-black">{selectedDomain.label}</CardTitle></div></CardHeader>
            <CardContent className="space-y-4">
              <p className="text-zinc-400 text-sm leading-relaxed">{selectedDomain.description}</p>
              <div className="flex flex-wrap gap-2">{selectedDomain.skills?.map((s: string) => <Badge key={s} variant="secondary" className="bg-zinc-900 text-zinc-400 border-zinc-800">{s}</Badge>)}</div>
            </CardContent>
            <CardFooter className="flex gap-3 pb-8">
              <Button variant="outline" className="flex-1 border-zinc-800 text-zinc-400" onClick={() => setSelectedDomain(null)}>Close</Button>
              <Button onClick={() => handleOptIn(selectedDomain)} className="flex-[2] font-bold" style={{ backgroundColor: selectedDomain.hex, color: "#000" }}>{selectedDomain.isStarted ? "Continue Task" : "Apply Now"}</Button>
            </CardFooter>
          </Card>
        </div>
      )}
    </div>
  );
}