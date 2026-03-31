'use client';

import { LucideTrendingUp, LucideTrendingDown, LucideMinus } from 'lucide-react';
import type { TrendScore } from '@/lib/types';

export function TrendScoreBadge({ trendScore, size = 'default' }: { trendScore: TrendScore; size?: 'small' | 'default' | 'large' }) {
  const score = trendScore.score;

  const getColor = () => {
    if (score >= 75) return { text: 'text-emerald-400', bg: 'bg-emerald-400', ring: 'border-emerald-500/30', glow: 'shadow-emerald-500/20' };
    if (score >= 50) return { text: 'text-amber-400', bg: 'bg-amber-400', ring: 'border-amber-500/30', glow: 'shadow-amber-500/20' };
    if (score >= 25) return { text: 'text-orange-400', bg: 'bg-orange-400', ring: 'border-orange-500/30', glow: 'shadow-orange-500/20' };
    return { text: 'text-gray-400', bg: 'bg-gray-400', ring: 'border-gray-500/30', glow: 'shadow-gray-500/20' };
  };

  const GrowthIcon = trendScore.growth === 'rising' ? LucideTrendingUp
    : trendScore.growth === 'declining' ? LucideTrendingDown
    : LucideMinus;

  const growthColor = trendScore.growth === 'rising' ? 'text-emerald-400'
    : trendScore.growth === 'declining' ? 'text-red-400'
    : 'text-gray-400';

  const colors = getColor();

  if (size === 'small') {
    return (
      <div className="flex items-center gap-1.5">
        <span className={`text-xs font-bold font-mono ${colors.text}`}>
          🔥 {score}
        </span>
        <GrowthIcon className={`w-3 h-3 ${growthColor}`} />
      </div>
    );
  }

  if (size === 'large') {
    return (
      <div className="flex flex-col items-center gap-2">
        <div className={`relative w-20 h-20 rounded-2xl border-2 ${colors.ring} flex items-center justify-center bg-black/40 shadow-lg ${colors.glow}`}>
          <span className={`text-2xl font-black font-mono ${colors.text}`}>{score}</span>
          <span className="absolute -top-1 -right-1 text-xs">🔥</span>
        </div>
        <div className={`flex items-center gap-1 ${growthColor}`}>
          <GrowthIcon className="w-3.5 h-3.5" />
          <span className="text-xs font-medium capitalize">{trendScore.growth}</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-2 px-2.5 py-1 rounded-lg border ${colors.ring} bg-black/40`}>
      <span className={`text-sm font-bold font-mono ${colors.text}`}>🔥 {score}</span>
      <div className={`flex items-center gap-0.5 ${growthColor}`}>
        <GrowthIcon className="w-3 h-3" />
        <span className="text-[10px] font-medium capitalize">{trendScore.growth}</span>
      </div>
    </div>
  );
}
