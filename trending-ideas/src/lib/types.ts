// Core enhanced types for FoundrSignal AI Market Intelligence Platform

export interface TrendScore {
  score: number; // 0-100
  growth: 'rising' | 'stable' | 'declining';
  mentions: number;
  recency: number; // days since most recent mention
  engagement: number; // average upvotes
}

export interface ValidationEvidence {
  quotes: string[];
  mentionCount: number;
  targetAudience: string;
  whyValid: string;
}

export interface RoadmapStep {
  id: string;
  title: string;
  description: string;
  duration: string;
  phase: 'planning' | 'development' | 'launch';
  milestones: string[];
  techStack?: string[];
}

export interface Roadmap {
  steps: RoadmapStep[];
  estimatedTotalTime: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface EnhancedIdea {
  id: string;
  title: string;
  problem: string;
  solution: string;
  techStack: string[];
  createdAt: string;
  // New fields
  trendScore: TrendScore;
  category: string;
  difficulty: 'easy' | 'medium' | 'hard';
  buildTime: '1 week' | '2 weeks' | '1 month' | '2+ months';
  validation: ValidationEvidence;
  sourceSubreddits: string[];
  tags: string[];
  roadmap?: Roadmap;
}

export interface Collection {
  id: string;
  name: string;
  description: string;
  ideaIds: string[];
  createdAt: string;
  color: string;
  icon: string;
}

export interface SavedIdea {
  ideaId: string;
  savedAt: string;
  collectionId?: string;
  notes?: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  ideaContext?: string; // ID of idea being discussed
}

export interface UserPreferences {
  favoriteTopics: string[];
  pastSearches: string[];
  savedIdeaIds: string[];
  collections: Collection[];
}

export interface TrendingTopic {
  name: string;
  count: number;
  growth: 'rising' | 'stable' | 'declining';
  category: string;
}

export interface DashboardData {
  topProblems: { name: string; count: number }[];
  categoryDistribution: { name: string; value: number; color: string }[];
  trendOverTime: { date: string; ideas: number; score: number }[];
  topTopics: TrendingTopic[];
}

export type FilterState = {
  category: string | null;
  difficulty: string | null;
  buildTime: string | null;
  minTrendScore: number;
  sortBy: 'trendScore' | 'recency' | 'title';
  sortOrder: 'asc' | 'desc';
};
