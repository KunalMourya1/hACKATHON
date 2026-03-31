import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { EnhancedIdea, Collection, SavedIdea, ChatMessage, FilterState, UserPreferences, DashboardData } from './types';

interface AppState {
  // Ideas
  ideas: EnhancedIdea[];
  setIdeas: (ideas: EnhancedIdea[]) => void;
  addIdeas: (ideas: EnhancedIdea[]) => void;

  // Saved & Collections
  savedIdeas: SavedIdea[];
  collections: Collection[];
  saveIdea: (ideaId: string, collectionId?: string) => void;
  unsaveIdea: (ideaId: string) => void;
  isIdeaSaved: (ideaId: string) => boolean;
  createCollection: (name: string, description: string, color: string, icon: string) => void;
  deleteCollection: (id: string) => void;
  addToCollection: (ideaId: string, collectionId: string) => void;
  removeFromCollection: (ideaId: string, collectionId: string) => void;

  // Chat
  chatMessages: ChatMessage[];
  chatOpen: boolean;
  chatIdeaContext: EnhancedIdea | null;
  setChatOpen: (open: boolean) => void;
  setChatIdeaContext: (idea: EnhancedIdea | null) => void;
  addChatMessage: (msg: ChatMessage) => void;
  clearChat: () => void;

  // Filters
  filters: FilterState;
  setFilter: <K extends keyof FilterState>(key: K, value: FilterState[K]) => void;
  resetFilters: () => void;

  // User Preferences
  preferences: UserPreferences;
  addSearchHistory: (topic: string) => void;
  toggleFavoriteTopic: (topic: string) => void;

  // Dashboard
  dashboardData: DashboardData | null;
  setDashboardData: (data: DashboardData) => void;

  // Loading
  isGenerating: boolean;
  setIsGenerating: (val: boolean) => void;
  loadingMessage: string;
  setLoadingMessage: (msg: string) => void;
}

const defaultFilters: FilterState = {
  category: null,
  difficulty: null,
  buildTime: null,
  minTrendScore: 0,
  sortBy: 'trendScore',
  sortOrder: 'desc',
};

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Ideas
      ideas: [],
      setIdeas: (ideas) => set({ ideas }),
      addIdeas: (newIdeas) => set((s) => ({ ideas: [...newIdeas, ...s.ideas] })),

      // Saved
      savedIdeas: [],
      collections: [
        { id: 'default', name: 'All Saved', description: 'All bookmarked ideas', ideaIds: [], createdAt: new Date().toISOString(), color: '#6366f1', icon: '⭐' },
        { id: 'startup', name: 'Startup Ideas', description: 'Potential startup concepts', ideaIds: [], createdAt: new Date().toISOString(), color: '#10b981', icon: '🚀' },
        { id: 'hackathon', name: 'Hackathon', description: 'Quick build ideas', ideaIds: [], createdAt: new Date().toISOString(), color: '#f59e0b', icon: '⚡' },
      ],
      saveIdea: (ideaId, collectionId) =>
        set((s) => {
          const already = s.savedIdeas.find((si) => si.ideaId === ideaId);
          if (already) return s;
          const newSaved: SavedIdea = { ideaId, savedAt: new Date().toISOString(), collectionId };
          const updatedCollections = collectionId
            ? s.collections.map((c) =>
                c.id === collectionId ? { ...c, ideaIds: [...c.ideaIds, ideaId] } : c
              )
            : s.collections.map((c) =>
                c.id === 'default' ? { ...c, ideaIds: [...c.ideaIds, ideaId] } : c
              );
          return { savedIdeas: [...s.savedIdeas, newSaved], collections: updatedCollections };
        }),
      unsaveIdea: (ideaId) =>
        set((s) => ({
          savedIdeas: s.savedIdeas.filter((si) => si.ideaId !== ideaId),
          collections: s.collections.map((c) => ({
            ...c,
            ideaIds: c.ideaIds.filter((id) => id !== ideaId),
          })),
        })),
      isIdeaSaved: (ideaId) => get().savedIdeas.some((si) => si.ideaId === ideaId),
      createCollection: (name, description, color, icon) =>
        set((s) => ({
          collections: [
            ...s.collections,
            {
              id: Math.random().toString(36).substring(7),
              name,
              description,
              ideaIds: [],
              createdAt: new Date().toISOString(),
              color,
              icon,
            },
          ],
        })),
      deleteCollection: (id) =>
        set((s) => ({ collections: s.collections.filter((c) => c.id !== id) })),
      addToCollection: (ideaId, collectionId) =>
        set((s) => ({
          collections: s.collections.map((c) =>
            c.id === collectionId && !c.ideaIds.includes(ideaId)
              ? { ...c, ideaIds: [...c.ideaIds, ideaId] }
              : c
          ),
        })),
      removeFromCollection: (ideaId, collectionId) =>
        set((s) => ({
          collections: s.collections.map((c) =>
            c.id === collectionId ? { ...c, ideaIds: c.ideaIds.filter((id) => id !== ideaId) } : c
          ),
        })),

      // Chat
      chatMessages: [],
      chatOpen: false,
      chatIdeaContext: null,
      setChatOpen: (open) => set({ chatOpen: open }),
      setChatIdeaContext: (idea) => set({ chatIdeaContext: idea }),
      addChatMessage: (msg) => set((s) => ({ chatMessages: [...s.chatMessages, msg] })),
      clearChat: () => set({ chatMessages: [], chatIdeaContext: null }),

      // Filters
      filters: defaultFilters,
      setFilter: (key, value) => set((s) => ({ filters: { ...s.filters, [key]: value } })),
      resetFilters: () => set({ filters: defaultFilters }),

      // User Preferences
      preferences: {
        favoriteTopics: [],
        pastSearches: [],
        savedIdeaIds: [],
        collections: [],
      },
      addSearchHistory: (topic) =>
        set((s) => ({
          preferences: {
            ...s.preferences,
            pastSearches: [topic, ...s.preferences.pastSearches.filter((t) => t !== topic)].slice(0, 20),
          },
        })),
      toggleFavoriteTopic: (topic) =>
        set((s) => ({
          preferences: {
            ...s.preferences,
            favoriteTopics: s.preferences.favoriteTopics.includes(topic)
              ? s.preferences.favoriteTopics.filter((t) => t !== topic)
              : [...s.preferences.favoriteTopics, topic],
          },
        })),

      // Dashboard
      dashboardData: null,
      setDashboardData: (data) => set({ dashboardData: data }),

      // Loading
      isGenerating: false,
      setIsGenerating: (val) => set({ isGenerating: val }),
      loadingMessage: '',
      setLoadingMessage: (msg) => set({ loadingMessage: msg }),
    }),
    {
      name: 'foundrsignal-storage',
      partialize: (state) => ({
        savedIdeas: state.savedIdeas,
        collections: state.collections,
        preferences: state.preferences,
        ideas: state.ideas,
      }),
    }
  )
);
