'use client';

import { motion } from 'framer-motion';
import {
  LucideBookmark, LucideBookmarkCheck, LucideMessageCircle,
  LucideExternalLink, LucideTarget, LucideQuote, LucideUsers,
  LucideClock, LucideZap
} from 'lucide-react';
import { useAppStore } from '@/lib/store';
import { TrendScoreBadge } from './TrendScoreBadge';
import type { EnhancedIdea } from '@/lib/types';
import { useState } from 'react';

const DIFFICULTY_CONFIG = {
  easy: { color: 'text-emerald-400', bg: 'bg-emerald-400/10', border: 'border-emerald-400/20', label: 'Easy' },
  medium: { color: 'text-amber-400', bg: 'bg-amber-400/10', border: 'border-amber-400/20', label: 'Medium' },
  hard: { color: 'text-red-400', bg: 'bg-red-400/10', border: 'border-red-400/20', label: 'Hard' },
};

export function IdeaCard({ idea, index = 0 }: { idea: EnhancedIdea; index?: number }) {
  const [showValidation, setShowValidation] = useState(false);
  const { saveIdea, unsaveIdea, isIdeaSaved, setChatOpen, setChatIdeaContext } = useAppStore();
  const saved = isIdeaSaved(idea.id);
  const diff = DIFFICULTY_CONFIG[idea.difficulty] || DIFFICULTY_CONFIG.medium;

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
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, type: 'spring', bounce: 0.3 }}
      className="group relative flex flex-col glass border border-white/[0.04] hover:border-white/[0.1] rounded-2xl overflow-hidden card-hover bg-[#0a0a0f]"
    >
      {/* Top Accent Line */}
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-indigo-500/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

      <div className="p-5 md:p-6 flex flex-col flex-1">
        {/* Header: Score + Category + Difficulty */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-2 flex-wrap">
            <TrendScoreBadge trendScore={idea.trendScore} size="small" />
            <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/15">
              {idea.category}
            </span>
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={handleSave}
              className={`p-1.5 rounded-lg transition-all ${
                saved
                  ? 'bg-indigo-500/20 text-indigo-400'
                  : 'hover:bg-white/5 text-gray-600 hover:text-gray-300'
              }`}
              title={saved ? 'Remove from saved' : 'Save idea'}
            >
              {saved ? <LucideBookmarkCheck className="w-4 h-4" /> : <LucideBookmark className="w-4 h-4" />}
            </button>
            <button
              onClick={handleChat}
              className="p-1.5 rounded-lg hover:bg-white/5 text-gray-600 hover:text-indigo-400 transition-all"
              title="Discuss with AI"
            >
              <LucideMessageCircle className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Title */}
        <h3 className="text-lg font-bold text-white mb-3 tracking-tight leading-snug group-hover:text-indigo-100 transition-colors">
          {idea.title}
        </h3>

        {/* Problem */}
        <div className="mb-3">
          <div className="flex items-center gap-1.5 mb-1.5">
            <span className="w-1 h-1 rounded-full bg-red-400" />
            <span className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider">Pain Point</span>
          </div>
          <p className="text-sm text-gray-400 leading-relaxed line-clamp-2 border-l-2 border-white/[0.06] pl-3">
            &ldquo;{idea.problem}&rdquo;
          </p>
        </div>

        {/* Solution */}
        <div className="mb-4">
          <div className="flex items-center gap-1.5 mb-1.5">
            <span className="w-1 h-1 rounded-full bg-indigo-400" />
            <span className="text-[10px] font-semibold text-indigo-400 uppercase tracking-wider">Solution</span>
          </div>
          <p className="text-sm text-gray-300 leading-relaxed line-clamp-2">
            {idea.solution}
          </p>
        </div>

        {/* Metadata Row */}
        <div className="flex items-center gap-3 mb-4 text-[11px] text-gray-500">
          <span className={`flex items-center gap-1 px-2 py-0.5 rounded-full ${diff.bg} ${diff.border} border ${diff.color}`}>
            <LucideZap className="w-3 h-3" /> {diff.label}
          </span>
          <span className="flex items-center gap-1">
            <LucideClock className="w-3 h-3" /> {idea.buildTime}
          </span>
          <span className="flex items-center gap-1">
            <LucideUsers className="w-3 h-3" /> {idea.validation?.mentionCount || 0} mentions
          </span>
        </div>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {idea.techStack.map((tech, i) => (
            <span
              key={i}
              className="px-2 py-0.5 bg-white/[0.03] text-[10px] font-medium rounded-md text-gray-400 border border-white/[0.05]"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Validation Toggle */}
        <button
          onClick={() => setShowValidation(!showValidation)}
          className="flex items-center gap-1.5 text-[11px] font-medium text-indigo-400 hover:text-indigo-300 transition-colors mt-auto"
        >
          <LucideTarget className="w-3 h-3" />
          {showValidation ? 'Hide' : 'Show'} Validation
        </button>

        {/* Validation Panel */}
        {showValidation && idea.validation && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-3 pt-3 border-t border-white/[0.05] space-y-3"
          >
            {/* Why Valid */}
            <div className="bg-emerald-500/5 border border-emerald-500/10 rounded-lg p-3">
              <h4 className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider mb-1 flex items-center gap-1">
                <LucideTarget className="w-3 h-3" /> Why This Idea is Valid
              </h4>
              <p className="text-xs text-gray-400 leading-relaxed">{idea.validation.whyValid}</p>
            </div>

            {/* Target Audience */}
            <div className="flex items-center gap-2">
              <LucideUsers className="w-3.5 h-3.5 text-indigo-400" />
              <span className="text-xs text-gray-300">{idea.validation.targetAudience}</span>
            </div>

            {/* Real Quotes */}
            {idea.validation.quotes.length > 0 && (
              <div className="space-y-2">
                <h4 className="text-[10px] font-bold text-gray-500 uppercase tracking-wider flex items-center gap-1">
                  <LucideQuote className="w-3 h-3" /> Real User Evidence
                </h4>
                {idea.validation.quotes.slice(0, 2).map((quote, i) => (
                  <div key={i} className="text-xs text-gray-500 italic bg-white/[0.02] rounded-lg p-2.5 border border-white/[0.04]">
                    &ldquo;{quote}&rdquo;
                  </div>
                ))}
              </div>
            )}

            {/* Source Subreddits */}
            {idea.sourceSubreddits && idea.sourceSubreddits.length > 0 && (
              <div className="flex items-center gap-2 flex-wrap">
                <LucideExternalLink className="w-3 h-3 text-gray-500" />
                {idea.sourceSubreddits.map((sub, i) => (
                  <span key={i} className="text-[10px] text-orange-400/80 font-mono">r/{sub}</span>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
