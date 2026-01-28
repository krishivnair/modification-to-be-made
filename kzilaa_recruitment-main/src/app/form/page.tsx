'use client';

import React, { useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle,
  CardFooter 
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  ChevronLeft, 
  ChevronRight, 
  Send, 
  RotateCcw, 
  Loader2, 
  Terminal, 
  PenTool, 
  Feather, 
  Briefcase,
  AlertCircle,
  CloudUpload
} from 'lucide-react';
import toast from 'react-hot-toast';

// API & Storage Imports
import { QuestionAPI, Question } from '@/lib/api/question_api';
import { loadResponses, updateResponse, clearResponses, prepareForAPI, syncFromAPI,setDomainStatus } from '@/lib/storage';

const THEME_CONFIG: Record<string, { color: string; hex: string; icon: any; bg: string }> = {
  technical: { color: 'text-[#26baff]', hex: '#26baff', icon: Terminal, bg: 'bg-[#26baff]/10' },
  creatives: { color: 'text-[#f0634d]', hex: '#f0634d', icon: PenTool, bg: 'bg-[#f0634d]/10' },
  editorial: { color: 'text-yellow-500', hex: '#eab308', icon: Feather, bg: 'bg-yellow-500/10' },
  corporate: { color: 'text-purple-500', hex: '#a855f7', icon: Briefcase, bg: 'bg-purple-500/10' },
};

export default function RecruitmentForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const domainId = searchParams?.get('domainId') || ''; // Expecting UUID/ID from URL
  const domainSlug = searchParams?.get('slug') || 'technical'; // For UI theme
  
  const theme = THEME_CONFIG[domainSlug] || THEME_CONFIG.technical;

  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [responses, setResponses] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // 1. Fetch Questions from API on Mount
  useEffect(() => {
    async function initForm() {
      if (!domainId) {
        setIsLoading(false);
        return;
      }

      try {
        const apiQuestions = await QuestionAPI.getDomainQuestions(domainId);
        setQuestions(apiQuestions);
        
        // Sync API responses to local storage and state
        syncFromAPI(domainSlug, apiQuestions);
        setResponses(loadResponses(domainSlug));
      } catch (err: any) {
        toast.error(err.message || "Failed to load questions");
      } finally {
        setIsLoading(false);
      }
    }

    initForm();
  }, [domainId, domainSlug]);

  const currentQuestion = questions[currentIndex] || null;
  const isLastQuestion = currentIndex === questions.length - 1;
  const progress = questions.length > 0 ? ((currentIndex + 1) / questions.length) * 100 : 0;
  const canProceed = currentQuestion && responses[currentQuestion.id]?.trim().length > 0;

  const handleInputChange = (value: string) => {
    if (!currentQuestion) return;
    const updatedResponses = updateResponse(domainSlug, currentQuestion.id, value);
    setResponses(updatedResponses);
  };

  // 2. Save Progress to API
  const handleSyncProgress = async () => {
    try {
      const payload = prepareForAPI(domainSlug);
      await QuestionAPI.saveResponses(domainId, payload);
      toast.success('Progress synced to cloud');
    } catch (err: any) {
      toast.error(err.message || 'Sync failed');
    }
  };

  // 3. Final Submission
  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      const payload = prepareForAPI(domainSlug);
      await QuestionAPI.saveResponses(domainId, payload);
      await QuestionAPI.submitFinalApplication(domainId);
      
      // NEW: Update local status to submitted
      setDomainStatus(domainId, 'submitted'); 
      
      toast.success('Application Submitted!');
      clearResponses(domainSlug); 
      router.push('/dashboard');
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-[#09090b] text-white">
        <Loader2 className="h-10 w-10 animate-spin text-[#26baff] mb-4" />
        <p className="text-zinc-500 font-mono tracking-widest uppercase text-xs">Fetching Data from Secure Gateway...</p>
      </div>
    );
  }

  if (!domainId || questions.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#09090b] p-4">
        <Card className="w-full max-w-md border-red-500/20 bg-red-500/5">
          <CardHeader className="text-center">
            <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
            <CardTitle className="text-red-500">Node Error</CardTitle>
            <CardDescription className="text-zinc-400">Question set not found for this sector.</CardDescription>
            <Button onClick={() => router.push('/dashboard')} className="mt-4 bg-white text-black">Abort and Return</Button>
          </CardHeader>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 flex flex-col items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] opacity-20 pointer-events-none blur-[120px] rounded-full" 
           style={{ backgroundColor: theme.hex }} />

      <div className="z-10 w-full max-w-3xl space-y-6">
        <div className="flex items-center justify-between mb-2">
          <Button 
            variant="ghost" 
            onClick={() => router.push('/dashboard')}
            className="text-zinc-500 hover:text-white transition-colors"
          >
            <ChevronLeft className="mr-2 h-4 w-4" /> Exit
          </Button>
          <div className="flex gap-2">
             <Button 
                variant="outline" 
                size="sm" 
                onClick={handleSyncProgress}
                className="border-zinc-800 bg-zinc-900/50 text-zinc-400 text-[10px] h-8"
             >
               <CloudUpload className="mr-2 h-3 w-3" /> Sync Progress
             </Button>
             <Badge className={`${theme.bg} ${theme.color} border-0 px-4 py-1.5 text-xs font-bold tracking-widest`}>
               {domainSlug.toUpperCase()}
             </Badge>
          </div>
        </div>

        <Card className="bg-[#0a0a0a] border-zinc-800 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-zinc-900">
            <div 
              className="h-full transition-all duration-700 ease-in-out"
              style={{ width: `${progress}%`, backgroundColor: theme.hex }}
            />
          </div>

          <CardHeader className="pt-10">
            <div className="flex justify-between items-center mb-4">
              <span className="font-mono text-zinc-500 text-sm tracking-tighter uppercase">
                Challenge {currentIndex + 1} // {questions.length}
              </span>
              <span className="font-mono text-[10px] text-zinc-600 uppercase tracking-widest">
                {currentQuestion.isRequired ? 'Required Field' : 'Optional'}
              </span>
            </div>
            <CardTitle className="text-3xl font-extrabold tracking-tight text-white">
              {currentQuestion.question}
            </CardTitle>
            {currentQuestion.description && (
                <p className="text-zinc-500 text-sm mt-2">{currentQuestion.description}</p>
            )}
          </CardHeader>
          <CardContent className="min-h-[250px] pt-4">
            {currentQuestion && (
              <div key={currentQuestion.id} className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                
                {/* 1. SHORT TEXT INPUT */}
                {currentQuestion.type === 'text' && (
                  <Input
                    type="text"
                    placeholder="Enter your response..."
                    value={responses[currentQuestion.id] || ''}
                    onChange={(e) => handleInputChange(e.target.value)}
                    className="bg-zinc-900/50 border-zinc-800 h-14 text-lg focus:border-zinc-600"
                  />
                )}

                {/* 2. LONG TEXT AREA (CAPTURES 'textarea') */}
                {(currentQuestion.type === 'textarea') && (
                  <textarea
                    placeholder="Provide a detailed answer..."
                    value={responses[currentQuestion.id] || ''}
                    onChange={(e) => handleInputChange(e.target.value)}
                    className="w-full min-h-[250px] p-5 bg-zinc-900/50 border border-zinc-800 rounded-xl focus:border-zinc-600 transition-all resize-none text-zinc-200 outline-none"
                  />
                )}

                {/* 3. MULTIPLE CHOICE */}
                {currentQuestion.type === 'multiple_choice' && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {currentQuestion.options?.map((option) => {
                      const isSelected = responses[currentQuestion.id] === option;
                      return (
                        <button
                          key={option}
                          onClick={() => handleInputChange(option)}
                          className={`flex items-center p-5 rounded-xl border transition-all duration-300 ${
                            isSelected 
                              ? 'bg-white text-black border-white' 
                              : 'bg-zinc-900/30 border-zinc-800 text-zinc-400 hover:border-zinc-600'
                          }`}
                        >
                          <span className="font-bold text-sm">{option}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </CardContent>

          <CardFooter className="flex justify-between items-center pt-10 pb-10 border-t border-white/5 bg-white/[0.01]">
            <Button
              variant="ghost"
              onClick={() => setCurrentIndex(prev => prev - 1)}
              disabled={currentIndex === 0 || isSubmitting}
            >
              <ChevronLeft className="mr-2 h-4 w-4" /> Previous
            </Button>

            <div className="flex gap-3">
              {isLastQuestion ? (
                <Button
                  onClick={handleSubmit}
                  disabled={!canProceed || isSubmitting}
                  className="bg-white text-black hover:bg-zinc-200 font-bold px-8"
                >
                  {isSubmitting ? <Loader2 className="animate-spin h-4 w-4" /> : 'Finalize Submission'}
                </Button>
              ) : (
                <Button
                  onClick={() => setCurrentIndex(prev => prev + 1)}
                  disabled={!canProceed}
                  style={{ backgroundColor: canProceed ? theme.hex : '#27272a' }}
                  className="text-white font-bold px-10 transition-all"
                >
                  Next <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              )}
            </div>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}