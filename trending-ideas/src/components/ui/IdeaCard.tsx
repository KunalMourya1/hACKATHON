'use client';

import { motion, AnimatePresence } from 'framer-motion';
import {
  LucideBookmark, LucideBookmarkCheck, LucideMessageCircle,
  LucideExternalLink, LucideTarget, LucideQuote, LucideUsers,
  LucideClock, LucideZap, LucideMap
} from 'lucide-react';
import Link from 'next/link';
import { useAppStore } from '@/lib/store';
import { TrendScoreBadge } from './TrendScoreBadge';
import type { EnhancedIdea } from '@/lib/types';
import { useState, memo } from 'react';

const DIFFICULTY_CONFIG = {
  easy: { color: 'text-emerald-400', bg: 'bg-emerald-400/10', border: 'border-emerald-400/20', label: 'Easy' },
  medium: { color: 'text-amber-400', bg: 'bg-amber-400/10', border: 'border-amber-400/20', label: 'Medium' },
  hard: { color: 'text-red-400', bg: 'bg-red-400/10', border: 'border-red-400/20', label: 'Hard' },
};

export const IdeaCard = memo(function IdeaCard({ idea, index = 0, rank }: { idea: EnhancedIdea; index?: number; rank?: number }) {
  const [showValidation, setShowValidation] = useState(false);
  
  // Use stable selectors for better performance
  const saveIdea = useAppStore(s => s.saveIdea);
  const unsaveIdea = useAppStore(s => s.unsaveIdea);
  const isIdeaSaved = useAppStore(s => s.isIdeaSaved);
  const setChatOpen = useAppStore(s => s.setChatOpen);
  const setChatIdeaContext = useAppStore(s => s.setChatIdeaContext);
  
  const saved = isIdeaSaved(idea.id);
  const diff = DIFFICULTY_CONFIG[idea.difficulty] || DIFFICULTY_CONFIG.medium;

  const getRankStyle = () => {
    if (rank === 1) return { text: 'text-amber-400', border: 'border-amber-500/20', bg: 'bg-amber-500/10', glow: 'shadow-amber-500/10', label: 'RANKED #1' };
    if (rank === 2) return { text: 'text-slate-300', border: 'border-slate-500/20', bg: 'bg-slate-500/10', glow: 'shadow-slate-500/10', label: 'RANKED #2' };
    if (rank === 3) return { text: 'text-amber-700', border: 'border-amber-800/20', bg: 'bg-amber-800/10', glow: 'shadow-amber-800/10', label: 'RANKED #3' };
    return null;
  };

  const rankStyle = getRankStyle();

  const handleChat = () => {
    setChatIdeaContext(idea);
    setChatOpen(true);
  };

  const handleSave = () => {
    if (saved) {
      unsaveIdea(idea.id);
    } else {
      saveIdea(idea.id);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.4, 
        delay: Math.min(index * 0.05, 0.3), 
        ease: [0.23, 1, 0.32, 1] 
      }}
      style={{ willChange: 'transform, opacity' }}
      className={`group relative flex flex-col glass border overflow-hidden card-hover bg-[#0a0a0f] min-h-[220px] rounded-2xl ${
        rankStyle ? `border-white/[0.1] ${rankStyle.glow} shadow-2xl` : 'border-white/[0.04]'
      } hover:border-white/[0.1]`}
    >
      {/* Background Accent Glow */}
      <div className={`absolute top-0 left-0 w-1/4 h-full blur-[40px] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none ${rankStyle ? 'bg-amber-500/10' : 'bg-indigo-500/5'}`} />

      {/* Ranking Badge */}
      {rankStyle && (
        <div className={`absolute top-0 right-0 z-30 flex items-center gap-1.5 px-4 py-1.5 rounded-bl-2xl border-l border-b ${rankStyle.border} ${rankStyle.bg} backdrop-blur-md`}>
          <span className={`text-[10px] font-black italic tracking-widest ${rankStyle.text}`}>
            {rankStyle.label}
          </span>
        </div>
      )}

      {/* Main Card Row */}
      <div className="flex flex-col md:flex-row flex-1">
        {/* LEFT: Trend Score Panel */}
        <div className="p-6 md:w-48 bg-white/[0.01] border-b md:border-b-0 md:border-r border-white/[0.04] flex flex-col items-center justify-center text-center gap-3">
          <TrendScoreBadge trendScore={idea.trendScore} size="large" />
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-tighter block">Confidence</span>
            <div className="flex items-center gap-1 justify-center">
              {[1, 2, 3, 4, 5].map((s) => (
                <div key={s} className={`w-1.5 h-1.5 rounded-full ${s <= Math.round((idea.trendScore?.score || 0) / 20) ? 'bg-indigo-400' : 'bg-white/10'}`} />
              ))}
            </div>
          </div>
        </div>

        {/* CENTER: Core Content Panel */}
        <div className="p-6 flex-1 flex flex-col min-w-0">
          <div className="flex items-start justify-between mb-2">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/15 uppercase tracking-wide">
                {idea.category}
              </span>
              <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full ${diff.bg} ${diff.border} border ${diff.color} text-[10px] font-bold uppercase`}>
                <LucideZap className="w-3 h-3" /> {diff.label}
              </span>
            </div>
            
            {/* Quick Actions (Desktop Mobile Sync) */}
            <div className="flex items-center gap-1">
              <button
                onClick={handleSave}
                className={`p-1.5 rounded-lg transition-all ${
                  saved
                    ? 'bg-indigo-500/20 text-indigo-400 font-bold'
                    : 'hover:bg-white/5 text-gray-600 hover:text-gray-300'
                }`}
              >
                {saved ? <LucideBookmarkCheck className="w-4 h-4" /> : <LucideBookmark className="w-4 h-4" />}
              </button>
              <button
                onClick={handleChat}
                className="p-1.5 rounded-lg hover:bg-white/5 text-gray-600 hover:text-indigo-400 transition-all md:hidden"
              >
                <LucideMessageCircle className="w-4 h-4" />
              </button>
            </div>
          </div>

          <h3 className="text-xl font-bold text-white mb-4 tracking-tight leading-snug group-hover:text-indigo-200 transition-colors">
            {idea.title}
          </h3>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {/* Problem */}
            <div>
              <div className="flex items-center gap-1.5 mb-2">
                <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">The Pain Point</span>
              </div>
              <p className="text-sm text-gray-400 leading-relaxed italic border-l-2 border-indigo-500/40 pl-4 py-1">
                &ldquo;{idea.problem}&rdquo;
              </p>
            </div>

            {/* Solution */}
            <div>
              <div className="flex items-center gap-1.5 mb-2">
                <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest">The Intelligence Strategy</span>
              </div>
              <p className="text-sm text-gray-300 leading-relaxed line-clamp-3">
                {idea.solution}
              </p>
            </div>
          </div>

          {/* Tech Stack Horizontal Scroll */}
          <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-hide mt-auto">
            <span className="text-[10px] font-bold text-gray-600 uppercase">Stack:</span>
            {idea.techStack.map((tech, i) => (
              <span
                key={i}
                className="px-2.5 py-1 bg-white/[0.03] text-[10px] font-mono rounded-md text-gray-400 border border-white/[0.05] whitespace-nowrap"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* RIGHT: Validation & Sidebar Panel */}
        <div className="p-6 md:w-64 bg-white/[0.015] border-t md:border-t-0 md:border-l border-white/[0.04] flex flex-col gap-5 justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-gray-500 uppercase">Intensity</span>
              <span className="text-xs text-white font-mono flex items-center gap-1">
                <LucideUsers className="w-3.5 h-3.5 text-indigo-400" />
                {idea.validation?.mentionCount || 0} hits
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-gray-500 uppercase">Build Time</span>
              <span className="text-xs text-white font-mono flex items-center gap-1">
                <LucideClock className="w-3.5 h-3.5 text-indigo-400" />
                {idea.buildTime}
              </span>
            </div>
          </div>

          <div className="space-y-2">
            <button
              onClick={() => setShowValidation(!showValidation)}
              className="flex items-center justify-center gap-2 w-full py-2 rounded-xl text-[11px] font-bold text-indigo-400 hover:text-indigo-300 border border-indigo-400/20 hover:bg-indigo-400/5 transition-all"
            >
              <LucideTarget className="w-3.5 h-3.5" />
              {showValidation ? 'Hide' : 'Show'} Intelligence
            </button>
            
            <Link
              href={`/roadmap/${idea.id}`}
              className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-white text-black text-[11px] font-extrabold hover:bg-indigo-50 transition-all shadow-xl shadow-black/40 btn-press"
            >
              <LucideMap className="w-3.5 h-3.5" />
              BUILD ROADMAP
            </Link>
            
            <button
              onClick={handleChat}
              className="hidden md:flex items-center justify-center gap-2 w-full py-2 rounded-xl bg-white/[0.02] border border-white/5 text-[11px] font-bold text-gray-500 hover:bg-white/[0.05] hover:text-white transition-all shadow-lg"
            >
              <LucideMessageCircle className="w-3.5 h-3.5" />
              Discuss Strategy
            </button>
          </div>
        </div>
      </div>

      {/* EXTENDED: Validation Intelligence Panel */}
      <AnimatePresence>
        {showValidation && idea.validation && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="w-full bg-black/40 border-t border-white/[0.05] p-6 lg:px-12 grid grid-cols-1 md:grid-cols-2 gap-8 relative z-20"
          >
            <div className="space-y-4">
              <div>
                <h4 className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.2em] mb-2 flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse" />
                  Validated Opportunity
                </h4>
                <p className="text-sm text-gray-400 leading-relaxed font-light">{idea.validation.whyValid}</p>
              </div>
              <div>
                <h4 className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] mb-2">Target Demographic</h4>
                <div className="flex items-center gap-2 text-sm text-gray-300">
                  <LucideUsers className="w-4 h-4 text-indigo-400" />
                  {idea.validation.targetAudience}
                </div>
              </div>
            </div>

            <div className="space-y-4">
               <div>
                  <h4 className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] mb-3 flex items-center gap-2">
                    <LucideQuote className="w-3 h-3" /> Live Evidence
                  </h4>
                  <div className="grid grid-cols-1 gap-3">
                    {idea.validation.quotes.slice(0, 2).map((quote, i) => (
                      <div key={i} className="text-xs text-gray-500 italic bg-white/[0.01] rounded-xl p-3 border border-white/[0.03]">
                        &ldquo;{quote}&rdquo;
                      </div>
                    ))}
                  </div>
               </div>
               
               {idea.sourceSubreddits && idea.sourceSubreddits.length > 0 && (
                <div className="flex items-center gap-2 pt-2">
                  <span className="text-[9px] font-bold text-gray-600 uppercase">Signals Found:</span>
                  <div className="flex items-center gap-2 flex-wrap">
                    {idea.sourceSubreddits.map((sub, i) => (
                      <span key={i} className="px-2 py-0.5 bg-orange-500/5 text-orange-400/70 border border-orange-500/10 rounded font-mono text-[9px]">r/{sub}</span>
                    ))}
                  </div>
                </div>
               )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
});
