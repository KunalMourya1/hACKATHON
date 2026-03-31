'use client';

import { useEffect, useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { LucideFlame, LucideTrendingUp, LucideClock, LucideSparkles } from 'lucide-react';
import { useAppStore } from '@/lib/store';
import { IdeaCard } from '@/components/ui/IdeaCard';
import type { EnhancedIdea } from '@/lib/types';

export default function Trending() {
  const { ideas, setIdeas } = useAppStore();
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'hot' | 'emerging' | 'top'>('hot');

  useEffect(() => {
    if (ideas.length > 0) {
      setLoading(false);
      return;
    }

    fetch('/api/ideas')
      .then(res => res.json())
      .then(data => {
        if (data.success && data.ideas) {
          setIdeas(data.ideas);
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    let result = [...ideas];

    if (activeTab === 'hot') {
      result.sort((a, b) => (b.trendScore?.score || 0) - (a.trendScore?.score || 0));
    } else if (activeTab === 'emerging') {
      result = result.filter(i => i.trendScore?.growth === 'rising');
      result.sort((a, b) => (a.trendScore?.recency || 30) - (b.trendScore?.recency || 30));
    } else {
      result.sort((a, b) => (b.trendScore?.engagement || 0) - (a.trendScore?.engagement || 0));
    }

    return result;
  }, [ideas, activeTab]);

  const tabs = [
    { id: 'hot' as const, label: 'Trending Now', icon: LucideFlame, color: 'text-orange-400' },
    { id: 'emerging' as const, label: 'Newly Emerging', icon: LucideTrendingUp, color: 'text-emerald-400' },
    { id: 'top' as const, label: 'Most Engaged', icon: LucideSparkles, color: 'text-indigo-400' },
  ];

  return (
    <div className="min-h-[calc(100vh-56px)] bg-[#050508] bg-noise text-white page-enter">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-2">
            <LucideFlame className="w-6 h-6 text-orange-400" />
            <h1 className="text-3xl font-extrabold tracking-tight">Hot Trends</h1>
          </div>
          <p className="text-sm text-gray-500">Real-time trending problems and emerging opportunities from social data.</p>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-1 bg-white/[0.02] rounded-lg p-1 border border-white/[0.04] mb-8 max-w-fit">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative flex items-center gap-1.5 px-4 py-2 rounded-md text-xs font-medium transition-all ${
                  activeTab === tab.id
                    ? 'text-white'
                    : 'text-gray-500 hover:text-gray-300'
                }`}
              >
                {activeTab === tab.id && (
                  <motion.div
                    layoutId="trending-tab"
                    className="absolute inset-0 bg-white/[0.06] rounded-md border border-white/[0.08]"
                    transition={{ type: 'spring', bounce: 0.15, duration: 0.5 }}
                  />
                )}
                <Icon className={`w-3.5 h-3.5 relative z-10 ${activeTab === tab.id ? tab.color : ''}`} />
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Content */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="h-80 skeleton rounded-2xl" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-32 text-center"
          >
            <div className="w-16 h-16 rounded-2xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-center mb-4">
              <LucideFlame className="w-7 h-7 text-gray-600" />
            </div>
            <h2 className="text-xl font-bold text-gray-300 mb-2">No trends yet</h2>
            <p className="text-sm text-gray-500 mb-6">Generate ideas first to see trending data.</p>
            <a href="/" className="px-5 py-2.5 bg-white text-black rounded-lg font-medium text-sm hover:bg-gray-200 transition-colors btn-press inline-block">
              Scan Market
            </a>
          </motion.div>
        ) : (
          <>
            {/* Top 3 Highlight */}
            {activeTab === 'hot' && filtered.length >= 3 && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                {filtered.slice(0, 3).map((idea, i) => (
                  <motion.div
                    key={idea.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className={`relative glass border rounded-xl p-5 card-hover ${
                      i === 0 ? 'border-amber-500/20 glow-brand' : 'border-white/[0.06]'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className={`text-2xl font-black ${i === 0 ? 'text-amber-400' : i === 1 ? 'text-gray-300' : 'text-amber-600'}`}>
                        #{i + 1}
                      </span>
                      <span className="text-lg font-bold font-mono text-indigo-400">
                        🔥 {idea.trendScore?.score || 0}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-white mb-1">{idea.title}</h3>
                    <p className="text-xs text-gray-500 line-clamp-2">{idea.problem}</p>
                    <div className="flex items-center gap-2 mt-3">
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/15">
                        {idea.category}
                      </span>
                      <span className={`text-[10px] font-medium capitalize ${
                        idea.trendScore?.growth === 'rising' ? 'text-emerald-400' : 'text-gray-500'
                      }`}>
                        📈 {idea.trendScore?.growth}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}

            {/* Full Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {(activeTab === 'hot' ? filtered.slice(3) : filtered).map((idea, idx) => (
                <IdeaCard key={idea.id} idea={idea} index={idx} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
