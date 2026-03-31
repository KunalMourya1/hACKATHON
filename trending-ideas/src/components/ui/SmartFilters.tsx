'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { LucideFilter, LucideX, LucideRotateCcw } from 'lucide-react';
import { useAppStore } from '@/lib/store';
import { useState } from 'react';
import { cn } from '@/lib/utils';

const CATEGORIES = ['AI & ML', 'Productivity', 'Finance', 'Health & Fitness', 'Developer Tools', 'Education', 'E-Commerce', 'Social', 'Marketing', 'Analytics'];
const DIFFICULTIES = ['easy', 'medium', 'hard'];
const BUILD_TIMES = ['1 week', '2 weeks', '1 month', '2+ months'];
const SORT_OPTIONS = [
  { value: 'trendScore', label: 'Trend Score' },
  { value: 'recency', label: 'Most Recent' },
  { value: 'title', label: 'Alphabetical' },
];

export function SmartFilters() {
  const [isOpen, setIsOpen] = useState(false);
  const { filters, setFilter, resetFilters } = useAppStore();

  const activeCount = [
    filters.category,
    filters.difficulty,
    filters.buildTime,
    filters.minTrendScore > 0 ? 'score' : null,
  ].filter(Boolean).length;

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          'flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium transition-all border btn-press',
          isOpen || activeCount > 0
            ? 'bg-indigo-500/10 text-indigo-300 border-indigo-500/20'
            : 'bg-white/[0.02] text-gray-400 border-white/[0.06] hover:bg-white/[0.04] hover:text-gray-300'
        )}
      >
        <LucideFilter className="w-3.5 h-3.5" />
        Filters
        {activeCount > 0 && (
          <span className="w-4 h-4 rounded-full bg-indigo-500 text-[9px] text-white flex items-center justify-center font-bold">
            {activeCount}
          </span>
        )}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute top-full left-0 mt-2 w-[340px] md:w-[400px] bg-[#0c0c14] border border-white/[0.06] rounded-xl shadow-2xl shadow-black/50 z-50 overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.06]">
              <span className="text-sm font-semibold text-white">Smart Filters</span>
              <div className="flex items-center gap-1">
                {activeCount > 0 && (
                  <button
                    onClick={resetFilters}
                    className="flex items-center gap-1 px-2 py-1 rounded-md text-[10px] font-medium text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
                  >
                    <LucideRotateCcw className="w-3 h-3" /> Reset
                  </button>
                )}
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 rounded-md hover:bg-white/5 text-gray-500 transition-colors"
                >
                  <LucideX className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="p-4 space-y-5 max-h-[400px] overflow-y-auto">
              {/* Category */}
              <div>
                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-2 block">Topic</label>
                <div className="flex flex-wrap gap-1.5">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setFilter('category', filters.category === cat ? null : cat)}
                      className={cn(
                        'px-2.5 py-1 rounded-md text-[11px] font-medium border transition-all',
                        filters.category === cat
                          ? 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30'
                          : 'bg-white/[0.02] text-gray-500 border-white/[0.05] hover:text-gray-300 hover:bg-white/[0.04]'
                      )}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Difficulty */}
              <div>
                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-2 block">Difficulty</label>
                <div className="flex gap-2">
                  {DIFFICULTIES.map((d) => {
                    const colors = d === 'easy' ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                      : d === 'medium' ? 'bg-amber-500/15 text-amber-300 border-amber-500/30'
                      : 'bg-red-500/15 text-red-300 border-red-500/30';
                    return (
                      <button
                        key={d}
                        onClick={() => setFilter('difficulty', filters.difficulty === d ? null : d)}
                        className={cn(
                          'flex-1 py-1.5 rounded-lg text-xs font-medium border transition-all capitalize',
                          filters.difficulty === d
                            ? colors
                            : 'bg-white/[0.02] text-gray-500 border-white/[0.05] hover:bg-white/[0.04]'
                        )}
                      >
                        {d}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Build Time */}
              <div>
                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-2 block">Build Time</label>
                <div className="flex flex-wrap gap-1.5">
                  {BUILD_TIMES.map((bt) => (
                    <button
                      key={bt}
                      onClick={() => setFilter('buildTime', filters.buildTime === bt ? null : bt)}
                      className={cn(
                        'px-2.5 py-1 rounded-md text-[11px] font-medium border transition-all',
                        filters.buildTime === bt
                          ? 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30'
                          : 'bg-white/[0.02] text-gray-500 border-white/[0.05] hover:text-gray-300 hover:bg-white/[0.04]'
                      )}
                    >
                      {bt}
                    </button>
                  ))}
                </div>
              </div>

              {/* Min Trend Score */}
              <div>
                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-2 block">
                  Min Trend Score: <span className="text-indigo-400">{filters.minTrendScore}</span>
                </label>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={filters.minTrendScore}
                  onChange={(e) => setFilter('minTrendScore', parseInt(e.target.value))}
                  className="w-full h-1 bg-white/10 rounded-full appearance-none cursor-pointer accent-indigo-500"
                />
                <div className="flex justify-between text-[10px] text-gray-600 mt-1">
                  <span>0</span>
                  <span>100</span>
                </div>
              </div>

              {/* Sort */}
              <div>
                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-2 block">Sort By</label>
                <div className="flex gap-1.5">
                  {SORT_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => setFilter('sortBy', opt.value as any)}
                      className={cn(
                        'flex-1 py-1.5 rounded-lg text-[11px] font-medium border transition-all',
                        filters.sortBy === opt.value
                          ? 'bg-white/[0.06] text-white border-white/[0.1]'
                          : 'bg-white/[0.02] text-gray-500 border-white/[0.05] hover:bg-white/[0.04]'
                      )}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
