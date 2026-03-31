'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LucideSearch, LucideLoader2, LucideSparkles, LucideArrowRight, LucideTrendingUp, LucideZap, LucideShield } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useAppStore } from '@/lib/store';

const CHIPS = ['AI Tools', 'Fitness Tech', 'Personal Finance', 'B2B SaaS', 'Developer Tools', 'Education', 'E-Commerce', 'Health Tech'];

const FEATURES = [
  { icon: LucideTrendingUp, title: 'Trend Scoring', desc: 'Every idea scored 0-100 with growth indicators' },
  { icon: LucideZap, title: 'Real-Time Data', desc: 'Sourced from live Reddit conversations' },
  { icon: LucideShield, title: 'Validated Ideas', desc: 'Evidence-backed with real user quotes' },
];

export default function Home() {
  const [topic, setTopic] = useState('');
  const [loading, setLoading] = useState(false);
  const [loadingState, setLoadingState] = useState('');
  const router = useRouter();
  const { addSearchHistory, setIdeas, setIsGenerating, setLoadingMessage } = useAppStore();

  const handleGenerate = async () => {
    if (!topic.trim()) return;
    setLoading(true);
    addSearchHistory(topic);

    try {
      setLoadingState('Scanning live social signals...');
      const fetchRes = await fetch(`/api/fetch-data?topic=${encodeURIComponent(topic)}`);
      const data = await fetchRes.json();

      setLoadingState('Analyzing pain points & computing trend scores...');
      const analyzeRes = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ data: data.data }),
      });
      const analysis = await analyzeRes.json();

      setLoadingState('Generating validated startup ideas...');
      const ideasRes = await fetch('/api/generate-ideas', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ analysis: analysis.analysis, topic }),
      });
      const result = await ideasRes.json();

      if (result.success && result.ideas) {
        setIdeas(result.ideas);
      }

      setLoadingState('Preparing your intelligence briefing...');
      await new Promise(resolve => setTimeout(resolve, 400));
      router.push('/results');
    } catch {
      setLoadingState('Error connecting to data source.');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-56px)] bg-[#050508] bg-noise text-white relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2 }}
          className="absolute top-[15%] left-[20%] w-[600px] h-[600px] bg-indigo-600/8 rounded-full blur-[150px]"
        />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2, delay: 0.3 }}
          className="absolute bottom-[10%] right-[15%] w-[500px] h-[500px] bg-purple-600/8 rounded-full blur-[130px]"
        />
        <div className="absolute inset-0 dot-grid opacity-30" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-[calc(100vh-56px)] px-4">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.06] mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
          <span className="text-[11px] font-medium text-gray-400 tracking-wide">Market Intelligence Engine — v2.0</span>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tighter text-center leading-[1.05] mb-6 max-w-5xl"
        >
          Build What People{' '}
          <br className="hidden md:block" />
          <span className="text-gradient">Actually Need</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-base md:text-lg text-gray-500 max-w-2xl text-center mb-10 leading-relaxed font-light"
        >
          TrendIdea AI scans real conversations across Reddit, identifies validated pain points, 
          and generates startup ideas with trend scores, market validation, and build estimates.
        </motion.p>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="w-full max-w-2xl"
        >
          <div className="glass-elevated rounded-2xl p-1.5 flex items-center gap-2 relative overflow-hidden group shadow-2xl shadow-indigo-500/5 glow-brand">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-indigo-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none" />

            <div className="flex-1 flex items-center relative">
              <LucideSearch className="absolute left-4 w-5 h-5 text-gray-500" />
              <input
                autoFocus
                type="text"
                value={topic}
                placeholder="Enter a market (e.g. AI productivity tools)..."
                disabled={loading}
                onChange={(e) => setTopic(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
                className="w-full bg-transparent rounded-xl py-4 pl-12 pr-4 text-base md:text-lg text-white outline-none placeholder:text-gray-600 focus:placeholder:text-gray-500 transition-colors"
                id="search-input"
              />
            </div>

            <button
              onClick={handleGenerate}
              disabled={loading || !topic.trim()}
              className="px-6 py-3.5 rounded-xl bg-white text-black font-semibold text-sm hover:bg-gray-100 transition-all disabled:opacity-30 disabled:cursor-not-allowed flex items-center gap-2 whitespace-nowrap btn-press"
              id="generate-btn"
            >
              {loading ? (
                <>
                  <LucideLoader2 className="w-4 h-4 animate-spin" />
                  <span>Scanning...</span>
                </>
              ) : (
                <>
                  <LucideSparkles className="w-4 h-4" />
                  <span>Generate Ideas</span>
                </>
              )}
            </button>
          </div>
        </motion.div>

        {/* Chips */}
        <AnimatePresence>
          {!loading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ delay: 0.4 }}
              className="mt-6 flex flex-wrap justify-center gap-2"
            >
              {CHIPS.map((chip) => (
                <button
                  key={chip}
                  onClick={() => setTopic(chip)}
                  className="px-3 py-1.5 rounded-lg bg-white/[0.02] border border-white/[0.05] text-xs font-medium text-gray-500 hover:text-gray-300 hover:bg-white/[0.04] hover:border-white/[0.08] transition-all"
                >
                  {chip}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Loading State */}
        <AnimatePresence>
          {loading && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mt-10 text-center overflow-hidden"
            >
              <motion.p
                key={loadingState}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-indigo-400 text-sm tracking-wide font-mono mb-4"
              >
                {loadingState}
              </motion.p>
              <div className="w-64 mx-auto h-1 bg-white/[0.06] rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 w-full"
                  animate={{ x: ['-100%', '100%'] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Feature Cards */}
        {!loading && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-4 max-w-3xl w-full"
          >
            {FEATURES.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <div
                  key={i}
                  className="glass border border-white/[0.04] rounded-xl p-5 hover:border-white/[0.08] transition-all card-hover"
                >
                  <Icon className="w-5 h-5 text-indigo-400 mb-3" />
                  <h3 className="text-sm font-semibold text-white mb-1">{feature.title}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed">{feature.desc}</p>
                </div>
              );
            })}
          </motion.div>
        )}
      </div>
    </div>
  );
}
