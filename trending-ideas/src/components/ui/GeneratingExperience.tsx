'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LucideSearch, LucideLoader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useRouter } from 'next/navigation';

const CHIPS = ['Fitness', 'Productivity tools', 'Personal Finance', 'B2B SaaS', 'Developers'];

export function GeneratingExperience() {
  const [topic, setTopic] = useState('');
  const [loading, setLoading] = useState(false);
  const [loadingState, setLoadingState] = useState('');
  const router = useRouter();

  const handleGenerate = async () => {
    if (!topic.trim()) return;
    setLoading(true);

    try {
      setLoadingState('Acquiring live social signals...');
      const fetchRes = await fetch(`/api/fetch-data?topic=${encodeURIComponent(topic)}`);
      const data = await fetchRes.json();

      setLoadingState('Processing algorithmic sentiment constraints...');
      const analyzeRes = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ data: data.data }),
      });
      const analysis = await analyzeRes.json();

      setLoadingState('AI is thinking... structuring ideas...');
      const ideasRes = await fetch('/api/generate-ideas', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ analysis: analysis.analysis, topic }),
      });
      await ideasRes.json();

      setLoadingState('Bridging dimensions...');
      router.push('/results');
    } catch {
      setLoadingState('System error detected.');
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto px-4 z-20 relative -mt-8">
      {/* Central Glassmorphism Search Input */}
      <motion.div 
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="glass rounded-2xl p-2 md:p-3 flex flex-col md:flex-row items-center gap-4 relative overflow-hidden group shadow-2xl shadow-cyan-900/10"
      >
        {/* Subtle glow on hover */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000 -rotate-45 scale-150 pointer-events-none" />

        <div className="flex w-full relative">
          <LucideSearch className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-400" />
          <input
            autoFocus
            type="text"
            value={topic}
            placeholder="Enter a sector (e.g. AI tools...)"
            disabled={loading}
            onChange={(e) => setTopic(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
            className="w-full bg-transparent w-full rounded-xl py-6 pl-16 pr-6 text-2xl text-white outline-none placeholder:text-gray-600 focus:bg-white/5 transition-all"
          />
        </div>

        <button
          onClick={handleGenerate}
          disabled={loading || !topic.trim()}
          className="w-full md:w-auto px-10 py-5 rounded-xl bg-white text-black font-semibold text-lg hover:bg-gray-200 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] whitespace-nowrap overflow-hidden relative"
        >
          {loading ? (
            <>
              <LucideLoader2 className="w-5 h-5 animate-spin" />
              <span>Initializing</span>
            </>
          ) : (
             <span>Generate Ideas</span>
          )}
        </button>
      </motion.div>

      {/* Chips */}
      <AnimatePresence>
        {!loading && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -10 }}
            className="mt-8 flex flex-wrap justify-center gap-3"
          >
            {CHIPS.map((chip, i) => (
              <button
                key={chip}
                onClick={() => setTopic(chip)}
                className="px-4 py-2 rounded-full glass text-sm font-medium text-gray-400 hover:text-white hover:border-cyan-500/50 transition-colors"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                {chip}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Loading Shimmer State */}
      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="mt-12 space-y-4 max-w-xl mx-auto overflow-hidden text-center"
          >
            <motion.p 
              key={loadingState}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-cyan-400 text-sm tracking-widest uppercase font-mono"
            >
              {loadingState}
            </motion.p>
            <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-gradient-to-r from-transparent via-cyan-400 to-transparent w-full"
                animate={{ x: ['-100%', '100%'] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-10">
               {[1,2,3,4].map(i => (
                 <div key={i} className="glass h-32 rounded-xl animate-pulse bg-white/5 border border-white/5"></div>
               ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
