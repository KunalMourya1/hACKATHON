'use client';

import { useEffect, useState, useMemo } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { LucideArrowLeft, LucideBarChart3, LucideSparkles } from 'lucide-react';
import { useAppStore } from '@/lib/store';
import { IdeaCard } from '@/components/ui/IdeaCard';
import { SmartFilters } from '@/components/ui/SmartFilters';
import type { EnhancedIdea } from '@/lib/types';

export default function Results() {
  // Use granular selectors for performance
  const ideas = useAppStore(s => s.ideas);
  const setIdeas = useAppStore(s => s.setIdeas);
  const filters = useAppStore(s => s.filters);
  
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // If store already has ideas, use them
    if (ideas.length > 0) {
      setLoading(false);
      return;
    }

    // Otherwise fetch from API
    fetch('/api/ideas')
      .then(res => res.json())
      .then(data => {
        if (data.success && data.ideas) {
          setIdeas(data.ideas.reverse());
        }
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, []);

  // Apply filters and sorting
  const filteredIdeas = useMemo(() => {
    let result = [...ideas];

    if (filters.category) {
      result = result.filter(i => i.category === filters.category);
    }
    if (filters.difficulty) {
      result = result.filter(i => i.difficulty === filters.difficulty);
    }
    if (filters.buildTime) {
      result = result.filter(i => i.buildTime === filters.buildTime);
    }
    if (filters.minTrendScore > 0) {
      result = result.filter(i => (i.trendScore?.score || 0) >= filters.minTrendScore);
    }

    // Sort
    result.sort((a, b) => {
      if (filters.sortBy === 'trendScore') {
        return (filters.sortOrder === 'desc' ? -1 : 1) * ((a.trendScore?.score || 0) - (b.trendScore?.score || 0));
      }
      if (filters.sortBy === 'recency') {
        return (filters.sortOrder === 'desc' ? -1 : 1) * (new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
      }
      return (filters.sortOrder === 'desc' ? -1 : 1) * a.title.localeCompare(b.title);
    });

    return result;
  }, [ideas, filters]);

  return (
    <div className="min-h-[calc(100vh-56px)] bg-[#050508] bg-noise text-white page-enter">
      {/* Background Glows */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[700px] h-[700px] bg-indigo-900/5 rounded-full blur-[60px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-purple-900/5 rounded-full blur-[40px]" />
      </div>

      <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-8 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <Link
                href="/"
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-gray-500 hover:text-white hover:bg-white/5 transition-all"
              >
                <LucideArrowLeft className="w-3.5 h-3.5" />
                New Scan
              </Link>
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white mb-2">
              Intelligence Report
            </h1>
            <p className="text-gray-500 text-sm max-w-lg">
              {filteredIdeas.length} validated idea{filteredIdeas.length !== 1 ? 's' : ''} generated from live social data.
              Each scored and validated with real evidence.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <SmartFilters />
            <Link
              href="/dashboard"
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium bg-white/[0.02] text-gray-400 border border-white/[0.06] hover:bg-white/[0.04] hover:text-gray-300 transition-all btn-press"
            >
              <LucideBarChart3 className="w-3.5 h-3.5" />
              Insights
            </Link>
          </div>
        </div>

        {/* Content */}
        {loading ? (
          <div className="grid grid-cols-1 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-64 w-full rounded-2xl skeleton border border-white/[0.04]" />
            ))}
          </div>
        ) : filteredIdeas.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center py-32 text-center"
          >
            <div className="w-16 h-16 rounded-2xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-center mb-6">
              <LucideSparkles className="w-7 h-7 text-gray-600" />
            </div>
            <h2 className="text-xl font-bold mb-2 text-gray-300">No ideas match your filters</h2>
            <p className="text-gray-500 text-sm mb-6 max-w-sm">
              {ideas.length === 0
                ? 'Run a scan from the home page to generate ideas.'
                : 'Try adjusting your filters to see more results.'}
            </p>
            <Link
              href="/"
              className="px-5 py-2.5 bg-white text-black rounded-lg font-medium text-sm hover:bg-gray-200 transition-colors btn-press"
            >
              Generate Ideas
            </Link>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 gap-6">
            {filteredIdeas.map((idea, idx) => (
              <IdeaCard key={idea.id} idea={idea} index={idx} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
