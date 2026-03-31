'use client';

import { motion } from 'framer-motion';
import { LucideMap, LucideClock, LucideArrowRight, LucideZap, LucideCheckCircle2 } from 'lucide-react';
import type { EnhancedIdea } from '@/lib/types';
import Link from 'next/link';
import { cn } from '@/lib/utils';

const DIFFICULTY_COLORS = {
  easy: 'text-emerald-400 border-emerald-400/20 bg-emerald-400/5',
  medium: 'text-amber-400 border-amber-400/20 bg-amber-400/5',
  hard: 'text-red-400 border-red-400/20 bg-red-400/5',
};

export function RoadmapPreviewCard({ idea, index = 0 }: { idea: EnhancedIdea; index?: number }) {
  if (!idea.roadmap) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="group relative bg-[#0c0c14] border border-white/[0.06] rounded-2xl overflow-hidden hover:border-white/[0.12] transition-all card-hover"
    >
      {/* Progress Gradient Line */}
      <div className="h-1 w-full bg-gradient-to-r from-indigo-500/40 via-purple-500/40 to-cyan-500/40" />

      <div className="p-5 md:p-6 flex flex-col h-full">
        <div className="flex items-start justify-between mb-4">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/15">
            <LucideMap className="w-5 h-5 text-indigo-400" />
          </div>
          <div className={cn("px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider border", DIFFICULTY_COLORS[idea.difficulty] || DIFFICULTY_COLORS.medium)}>
            {idea.difficulty}
          </div>
        </div>

        <h3 className="text-lg font-bold text-white mb-2 group-hover:text-indigo-100 transition-colors line-clamp-1">
          {idea.title} Master Plan
        </h3>
        
        <p className="text-xs text-gray-500 mb-6 line-clamp-2 leading-relaxed">
          {idea.solution}
        </p>

        {/* Roadmap Stats */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.04]">
            <div className="flex items-center gap-1.5 text-gray-500 mb-1">
              <LucideClock className="w-3 h-3" />
              <span className="text-[10px] font-bold uppercase tracking-tighter">Timeline</span>
            </div>
            <span className="text-xs text-white font-semibold">{idea.roadmap.estimatedTotalTime}</span>
          </div>
          <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.04]">
            <div className="flex items-center gap-1.5 text-gray-500 mb-1">
              <LucideCheckCircle2 className="w-3 h-3" />
              <span className="text-[10px] font-bold uppercase tracking-tighter">Phases</span>
            </div>
            <span className="text-xs text-white font-semibold">{idea.roadmap.steps.length} Phases</span>
          </div>
        </div>

        {/* Tech Stack Preview */}
        <div className="flex flex-wrap gap-1.5 mb-6 opacity-60">
          {idea.techStack.slice(0, 3).map((tech, i) => (
            <span key={i} className="text-[9px] font-mono text-gray-400">#{tech.toLowerCase().replace(/\s+/g, '')}</span>
          ))}
        </div>

        {/* Action */}
        <Link
          href={`/roadmap/${idea.id}`}
          className="mt-auto flex items-center justify-center gap-2 w-full py-2.5 bg-white/[0.03] hover:bg-indigo-500 rounded-xl text-xs font-bold text-gray-300 hover:text-white border border-white/5 hover:border-indigo-500 transition-all group/btn"
        >
          Continue Building
          <LucideArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
        </Link>
      </div>
    </motion.div>
  );
}
