'use client';

import { useParams, useRouter } from 'next/navigation';
import { useAppStore } from '@/lib/store';
import { motion } from 'framer-motion';
import { 
  LucideArrowLeft, LucideClock, LucideZap, LucideCheckCircle2, 
  LucideCode, LucideRocket, LucideTarget, LucideLayout, LucideDatabase
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { TrendScoreBadge } from '@/components/ui/TrendScoreBadge';

const PHASE_ICONS = {
  planning: LucideLayout,
  development: LucideCode,
  launch: LucideRocket,
} as const;

const DIFFICULTY_STYLES = {
  easy: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20',
  medium: 'text-amber-400 bg-amber-400/10 border-amber-400/20',
  hard: 'text-red-400 bg-red-400/10 border-red-400/20',
};

export default function RoadmapPage() {
  const params = useParams();
  const id = params.id as string;
  const router = useRouter();
  const { ideas, saveIdea, unsaveIdea, isIdeaSaved } = useAppStore();
  
  const idea = ideas.find(i => i.id === id);
  const isSaved = idea ? isIdeaSaved(idea.id) : false;

  const handleSaveToggle = () => {
    if (!idea) return;
    if (isSaved) {
      unsaveIdea(idea.id);
    } else {
      saveIdea(idea.id);
    }
  };

  if (!idea) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-6 bg-[#050508]">
        <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4">
          <LucideTarget className="w-8 h-8 text-gray-600" />
        </div>
        <h1 className="text-2xl font-bold text-white mb-2">Idea Not Found</h1>
        <p className="text-gray-500 mb-6">We couldn't find the roadmap for this specific idea.</p>
        <button 
          onClick={() => router.push('/')}
          className="px-6 py-2 bg-indigo-500 text-white rounded-xl font-medium hover:bg-indigo-400 transition-colors"
        >
          Back to Home
        </button>
      </div>
    );
  }

  // Fallback roadmap if not generated
  const roadmap = idea.roadmap || {
    steps: [
      { id: '1', title: 'Setup', description: 'Initialize project', duration: '1 day', phase: 'planning', milestones: ['Repo created'], techStack: ['GitHub', 'ESLint', 'Prettier'] },
      { id: '2', title: 'Build', description: 'Core features', duration: '5 days', phase: 'development', milestones: ['MVP done'], techStack: idea.techStack },
      { id: '3', title: 'Launch', description: 'Deploy', duration: '1 day', phase: 'launch', milestones: ['Live'], techStack: ['Vercel', 'Analytics'] },
    ],
    estimatedTotalTime: idea.buildTime,
    difficulty: idea.difficulty
  };

  return (
    <div className="min-h-screen bg-[#050508] relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 py-12 md:py-20 relative z-10">
        {/* Back Button */}
        <button 
          onClick={() => router.push('/')}
          className="flex items-center gap-2 text-gray-500 hover:text-white transition-colors mb-8 group"
        >
          <LucideArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span className="text-sm font-medium">Back to Ideas</span>
        </button>

        {/* Header Section */}
        <div className="mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-3 mb-6"
          >
            <TrendScoreBadge trendScore={idea.trendScore} size="small" />
            <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/15 uppercase tracking-wider">
              {idea.category}
            </span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-extrabold text-white mb-6 tracking-tight leading-[1.1]"
          >
            {idea.title} <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400">Step-by-Step Roadmap</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-gray-400 mb-10 leading-relaxed max-w-2xl border-l-2 border-white/10 pl-6"
          >
            {idea.solution}
          </motion.p>

          {/* Quick Stats Grid */}
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-4"
          >
            <div className="flex items-center gap-3 px-5 py-4 rounded-2xl bg-white/[0.02] border border-white/[0.06] backdrop-blur-md">
              <div className="w-10 h-10 rounded-xl bg-cyan-400/10 flex items-center justify-center">
                <LucideClock className="w-5 h-5 text-cyan-400" />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">Est. Time</span>
                <span className="text-sm text-white font-semibold">{roadmap.estimatedTotalTime}</span>
              </div>
            </div>
            <div className={cn("flex items-center gap-3 px-5 py-4 rounded-2xl border backdrop-blur-md", DIFFICULTY_STYLES[idea.difficulty] || DIFFICULTY_STYLES.medium)}>
              <div className="w-10 h-10 rounded-xl bg-current opacity-10 flex items-center justify-center shrink-0" />
              <div className="flex flex-col">
                <span className="text-[10px] opacity-70 uppercase font-bold tracking-widest">Difficulty</span>
                <span className="text-sm font-bold capitalize">{idea.difficulty}</span>
              </div>
            </div>
            <div className="flex items-center gap-3 px-5 py-4 rounded-2xl bg-white/[0.02] border border-white/[0.06] backdrop-blur-md">
              <div className="w-10 h-10 rounded-xl bg-indigo-400/10 flex items-center justify-center">
                <LucideDatabase className="w-5 h-5 text-indigo-400" />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">Initial Stack</span>
                <span className="text-sm text-white font-semibold">{idea.techStack[0]}, {idea.techStack[1]}</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Steps Timeline */}
        <div className="relative space-y-16">
          {/* Vertical Line Gradient */}
          <div className="absolute left-[27px] md:left-[35px] top-8 bottom-8 w-px bg-gradient-to-b from-indigo-500/80 via-white/10 to-transparent" />

          {roadmap.steps.map((step, idx) => {
            const PhaseIcon = PHASE_ICONS[step.phase as keyof typeof PHASE_ICONS] || LucideCheckCircle2;
            
            return (
              <motion.div 
                key={step.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: idx * 0.1 }}
                className="relative pl-16 md:pl-24"
              >
                {/* Connector Node */}
                <div className="absolute left-[13px] md:left-[21px] top-0 w-8 h-8 -translate-x-1/2 flex items-center justify-center z-20">
                  <div className="absolute inset-0 bg-indigo-600 rounded-lg rotate-45" />
                  <PhaseIcon className="w-4 h-4 text-white relative z-10" />
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-4 text-[10px] font-mono text-gray-600">0{idx + 1}</div>
                </div>

                {/* Step Card */}
                <div className="bg-[#0c0c14]/80 border border-white/[0.05] rounded-3xl p-6 md:p-10 hover:border-white/[0.1] transition-all group/card shadow-2xl shadow-black/40 backdrop-blur-sm">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="px-2 py-0.5 rounded-md bg-white/[0.04] text-[9px] font-bold text-gray-500 uppercase tracking-widest border border-white/[0.02]">
                          Phase: {step.phase}
                        </span>
                      </div>
                      <h3 className="text-2xl md:text-3xl font-bold text-white group-hover/card:text-indigo-200 transition-colors tracking-tight">
                        {step.title}
                      </h3>
                    </div>
                    <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-500/5 text-indigo-400 text-xs font-mono font-bold border border-indigo-500/10 self-start md:self-center">
                      <LucideClock className="w-3.5 h-3.5" />
                      {step.duration}
                    </div>
                  </div>

                  <p className="text-gray-400 text-base leading-relaxed mb-6 max-w-2xl">
                    {step.description}
                  </p>

                  {/* Tech Stack Horizontal */}
                  {step.techStack && step.techStack.length > 0 && (
                    <div className="flex flex-wrap items-center gap-2 mb-8">
                      {step.techStack.map(tech => (
                        <span key={tech} className="px-2.5 py-1 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-[11px] font-semibold text-indigo-300">
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Milestones Horizontal */}
                  <div className="space-y-3">
                    <h4 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-4">Target Milestones</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {step.milestones.map((milestone, mIdx) => (
                        <div key={mIdx} className="flex items-start gap-4 p-4 rounded-2xl bg-white/[0.02] border border-white/[0.04] hover:bg-white/[0.04] transition-all group/m">
                          <div className="w-6 h-6 rounded-lg bg-emerald-500/10 flex items-center justify-center shrink-0 group-hover/m:bg-emerald-500/20 transition-colors">
                            <LucideCheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                          </div>
                          <span className="text-sm text-gray-300 font-medium leading-normal">{milestone}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Final Launch Section */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-32 p-10 md:p-16 rounded-[40px] bg-gradient-to-br from-indigo-600 via-indigo-700 to-purple-800 text-center relative overflow-hidden shadow-3xl shadow-indigo-500/20"
        >
          {/* Abstract background shapes */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-[100px] pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-black/20 rounded-full translate-y-1/2 -translate-x-1/2 blur-[100px] pointer-events-none" />
          
          <div className="relative z-10 max-w-xl mx-auto">
            <div className="w-20 h-20 rounded-3xl bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center mx-auto mb-8 shadow-2xl">
              <LucideRocket className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-6 tracking-tight leading-tight">Your build begins here.</h2>
            <p className="text-lg text-indigo-100/70 mb-10 leading-relaxed font-medium">
              We've mapped out the logic, tech, and timing. The stage is set for you to turn this signal into a successful product.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => {
                  if (idea) {
                    navigator.clipboard.writeText(idea.techStack.join(', '));
                    alert('Tech stack copied to clipboard!');
                  }
                }}
                className="px-10 py-4 bg-white text-indigo-600 rounded-2xl font-bold hover:bg-indigo-50 hover:scale-[1.02] active:scale-95 transition-all shadow-xl shadow-black/20"
              >
                Copy Tech Stack
              </button>
              <button 
                onClick={handleSaveToggle}
                className={cn(
                  "px-10 py-4 rounded-2xl font-bold border active:scale-95 transition-all",
                  isSaved 
                    ? "bg-indigo-500 text-white border-indigo-400 font-extrabold shadow-lg shadow-indigo-500/30" 
                    : "bg-indigo-900/30 text-white border-white/20 hover:bg-indigo-900/40"
                )}
              >
                {isSaved ? 'Roadmap Saved' : 'Save Roadmap'}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
