'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LucideBookmark, LucidePlus, LucideX, LucideFolder, LucideSparkles,
  LucideLayoutGrid, LucideMap 
} from 'lucide-react';
import { useAppStore } from '@/lib/store';
import { IdeaCard } from '@/components/ui/IdeaCard';
import { cn } from '@/lib/utils';
import { RoadmapPreviewCard } from '@/components/ui/RoadmapPreviewCard';
import type { EnhancedIdea, Collection, SavedIdea } from '@/lib/types';

const COLLECTION_COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#06b6d4', '#a855f7', '#ec4899', '#14b8a6'];
const COLLECTION_ICONS = ['⭐', '🚀', '⚡', '🎯', '💡', '🔥', '🏆', '📌'];

export default function Saved() {
  // Use granular selectors for 60FPS performance
  const ideas = useAppStore(s => s.ideas);
  const savedIdeas = useAppStore(s => s.savedIdeas);
  const collections = useAppStore(s => s.collections);
  const createCollection = useAppStore(s => s.createCollection);
  const deleteCollection = useAppStore(s => s.deleteCollection);

  const [activeCollection, setActiveCollection] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'ideas' | 'roadmaps'>('ideas');
  const [showCreate, setShowCreate] = useState(false);
  const [newName, setNewName] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [selectedColor, setSelectedColor] = useState(COLLECTION_COLORS[0]);
  const [selectedIcon, setSelectedIcon] = useState(COLLECTION_ICONS[0]);

  const savedIdeaObjects = useMemo(() => {
    const savedIds = savedIdeas.map((s: SavedIdea) => s.ideaId);
    return ideas.filter((i: EnhancedIdea) => savedIds.includes(i.id));
  }, [ideas, savedIdeas]);

  const displayedIdeas = useMemo(() => {
    if (activeCollection === 'all') return savedIdeaObjects;
    const col = collections.find((c: Collection) => c.id === activeCollection);
    if (!col) return savedIdeaObjects;
    return ideas.filter((i: EnhancedIdea) => col.ideaIds.includes(i.id));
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
          <div className="flex flex-col items-end gap-3">
            <div className="flex p-1 bg-white/[0.04] border border-white/[0.06] rounded-xl">
              <button
                onClick={() => setViewMode('ideas')}
                className={cn(
                  'flex items-center gap-2 px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all',
                  viewMode === 'ideas' 
                    ? 'bg-white text-black shadow-lg' 
                    : 'text-gray-500 hover:text-gray-300'
                )}
              >
                <LucideLayoutGrid className="w-3 h-3" />
                Ideas
              </button>
              <button
                onClick={() => setViewMode('roadmaps')}
                className={cn(
                  'flex items-center gap-2 px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all',
                  viewMode === 'roadmaps' 
                    ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/20' 
                    : 'text-gray-500 hover:text-gray-300'
                )}
              >
                <LucideMap className="w-3 h-3" />
                Roadmaps
              </button>
            </div>
            
            <button
              onClick={() => setShowCreate(!showCreate)}
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 hover:bg-indigo-500/20 transition-all btn-press"
            >
              <LucidePlus className="w-3.5 h-3.5" />
              New Collection
            </button>
          </div>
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
          {collections.map((col: Collection) => (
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

        {/* Content Section */}
        <AnimatePresence mode="wait">
          {viewMode === 'ideas' ? (
            <motion.div
              key="ideas-view"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {displayedIdeas.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-32 text-center">
                  <div className="w-16 h-16 rounded-2xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-center mb-4">
                    <LucideBookmark className="w-7 h-7 text-gray-600" />
                  </div>
                  <h2 className="text-xl font-bold text-gray-300 mb-2">No saved ideas</h2>
                  <p className="text-sm text-gray-500 mb-6 max-w-sm">Bookmark ideas from the results page to save them here.</p>
                  <a href="/results" className="px-5 py-2.5 bg-white text-black rounded-lg font-medium text-sm hover:bg-gray-200 transition-colors btn-press inline-block">Browse Ideas</a>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-6">
                  {displayedIdeas.map((idea: EnhancedIdea, idx: number) => (
                    <IdeaCard key={idea.id} idea={idea} index={idx} />
                  ))}
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="roadmaps-view"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {displayedIdeas.filter((i: EnhancedIdea) => !!i.roadmap).length === 0 ? (
                <div className="flex flex-col items-center justify-center py-32 text-center">
                  <div className="w-20 h-20 rounded-3xl bg-indigo-500/5 border border-indigo-500/10 flex items-center justify-center mb-6">
                    <LucideMap className="w-8 h-8 text-indigo-500/50" />
                  </div>
                  <h2 className="text-2xl font-bold text-white mb-2">Build your first roadmap</h2>
                  <p className="text-sm text-gray-500 mb-8 max-w-sm">Save ideas and open their roadmaps to see them listed here for quick access.</p>
                  <a href="/" className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-bold shadow-xl shadow-indigo-500/20 hover:bg-indigo-500 transition-all">Discover Trends</a>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-8">
                  {displayedIdeas
                    .filter((i: EnhancedIdea) => !!i.roadmap)
                    .map((idea: EnhancedIdea, idx: number) => (
                      <RoadmapPreviewCard key={idea.id} idea={idea} index={idx} />
                    ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
