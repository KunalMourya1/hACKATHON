'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LucideBookmark, LucidePlus, LucideX, LucideFolder, LucideSparkles } from 'lucide-react';
import { useAppStore } from '@/lib/store';
import { IdeaCard } from '@/components/ui/IdeaCard';
import { cn } from '@/lib/utils';

const COLLECTION_COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#06b6d4', '#a855f7', '#ec4899', '#14b8a6'];
const COLLECTION_ICONS = ['⭐', '🚀', '⚡', '🎯', '💡', '🔥', '🏆', '📌'];

export default function Saved() {
  const { ideas, savedIdeas, collections, createCollection, deleteCollection } = useAppStore();
  const [activeCollection, setActiveCollection] = useState<string>('all');
  const [showCreate, setShowCreate] = useState(false);
  const [newName, setNewName] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [selectedColor, setSelectedColor] = useState(COLLECTION_COLORS[0]);
  const [selectedIcon, setSelectedIcon] = useState(COLLECTION_ICONS[0]);

  const savedIdeaObjects = useMemo(() => {
    const savedIds = savedIdeas.map(s => s.ideaId);
    return ideas.filter(i => savedIds.includes(i.id));
  }, [ideas, savedIdeas]);

  const displayedIdeas = useMemo(() => {
    if (activeCollection === 'all') return savedIdeaObjects;
    const col = collections.find(c => c.id === activeCollection);
    if (!col) return savedIdeaObjects;
    return ideas.filter(i => col.ideaIds.includes(i.id));
  }, [activeCollection, savedIdeaObjects, collections, ideas]);

  const handleCreate = () => {
    if (!newName.trim()) return;
    createCollection(newName, newDesc, selectedColor, selectedIcon);
    setNewName('');
    setNewDesc('');
    setShowCreate(false);
  };

  return (
    <div className="min-h-[calc(100vh-56px)] bg-[#050508] bg-noise text-white page-enter">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-8">
        {/* Header */}
        <div className="flex items-start justify-between mb-8">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <LucideBookmark className="w-6 h-6 text-indigo-400" />
              <h1 className="text-3xl font-extrabold tracking-tight">Saved Ideas</h1>
            </div>
            <p className="text-sm text-gray-500">
              {savedIdeaObjects.length} idea{savedIdeaObjects.length !== 1 ? 's' : ''} saved across {collections.length} collection{collections.length !== 1 ? 's' : ''}
            </p>
          </div>
          <button
            onClick={() => setShowCreate(!showCreate)}
            className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 hover:bg-indigo-500/20 transition-all btn-press"
          >
            <LucidePlus className="w-3.5 h-3.5" />
            New Collection
          </button>
        </div>

        {/* Create Collection Modal */}
        <AnimatePresence>
          {showCreate && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-6 overflow-hidden"
            >
              <div className="glass border border-white/[0.06] rounded-xl p-5 max-w-md">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-semibold text-white">Create Collection</h3>
                  <button onClick={() => setShowCreate(false)} className="text-gray-500 hover:text-gray-300">
                    <LucideX className="w-4 h-4" />
                  </button>
                </div>

                <input
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="Collection name"
                  className="w-full bg-white/[0.03] border border-white/[0.06] rounded-lg px-3 py-2 text-sm text-white outline-none placeholder:text-gray-600 focus:border-indigo-500/30 transition-colors mb-3"
                />
                <input
                  type="text"
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  placeholder="Description (optional)"
                  className="w-full bg-white/[0.03] border border-white/[0.06] rounded-lg px-3 py-2 text-sm text-white outline-none placeholder:text-gray-600 focus:border-indigo-500/30 transition-colors mb-4"
                />

                {/* Color selector */}
                <div className="mb-3">
                  <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block mb-2">Color</label>
                  <div className="flex gap-2">
                    {COLLECTION_COLORS.map(color => (
                      <button
                        key={color}
                        onClick={() => setSelectedColor(color)}
                        className={cn(
                          'w-6 h-6 rounded-full transition-all',
                          selectedColor === color ? 'ring-2 ring-white ring-offset-2 ring-offset-black scale-110' : 'hover:scale-110'
                        )}
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>

                {/* Icon selector */}
                <div className="mb-4">
                  <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block mb-2">Icon</label>
                  <div className="flex gap-2">
                    {COLLECTION_ICONS.map(icon => (
                      <button
                        key={icon}
                        onClick={() => setSelectedIcon(icon)}
                        className={cn(
                          'w-8 h-8 rounded-lg text-base flex items-center justify-center transition-all border',
                          selectedIcon === icon
                            ? 'bg-white/[0.08] border-white/[0.15]'
                            : 'bg-white/[0.02] border-white/[0.04] hover:bg-white/[0.05]'
                        )}
                      >
                        {icon}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  onClick={handleCreate}
                  disabled={!newName.trim()}
                  className="w-full py-2.5 bg-white text-black rounded-lg font-medium text-sm hover:bg-gray-200 transition-colors disabled:opacity-30 btn-press"
                >
                  Create Collection
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Collection Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-8">
          <button
            onClick={() => setActiveCollection('all')}
            className={cn(
              'flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border transition-all whitespace-nowrap btn-press',
              activeCollection === 'all'
                ? 'bg-white/[0.06] text-white border-white/[0.1]'
                : 'bg-white/[0.02] text-gray-500 border-white/[0.04] hover:text-gray-300'
            )}
          >
            <LucideBookmark className="w-3.5 h-3.5" />
            All Saved ({savedIdeaObjects.length})
          </button>
          {collections.map(col => (
            <button
              key={col.id}
              onClick={() => setActiveCollection(col.id)}
              className={cn(
                'flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border transition-all whitespace-nowrap btn-press group',
                activeCollection === col.id
                  ? 'bg-white/[0.06] text-white border-white/[0.1]'
                  : 'bg-white/[0.02] text-gray-500 border-white/[0.04] hover:text-gray-300'
              )}
            >
              <span>{col.icon}</span>
              {col.name} ({col.ideaIds.length})
              {col.id !== 'default' && col.id !== 'startup' && col.id !== 'hackathon' && (
                <button
                  onClick={(e) => { e.stopPropagation(); deleteCollection(col.id); setActiveCollection('all'); }}
                  className="ml-1 opacity-0 group-hover:opacity-100 text-gray-600 hover:text-red-400 transition-all"
                  title="Delete collection"
                >
                  <LucideX className="w-3 h-3" />
                </button>
              )}
            </button>
          ))}
        </div>

        {/* Ideas Grid */}
        {displayedIdeas.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-32 text-center"
          >
            <div className="w-16 h-16 rounded-2xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-center mb-4">
              <LucideBookmark className="w-7 h-7 text-gray-600" />
            </div>
            <h2 className="text-xl font-bold text-gray-300 mb-2">No saved ideas</h2>
            <p className="text-sm text-gray-500 mb-6 max-w-sm">
              Bookmark ideas from the results page to save them here.
            </p>
            <a href="/results" className="px-5 py-2.5 bg-white text-black rounded-lg font-medium text-sm hover:bg-gray-200 transition-colors btn-press inline-block">
              Browse Ideas
            </a>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {displayedIdeas.map((idea, idx) => (
              <IdeaCard key={idea.id} idea={idea} index={idx} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
