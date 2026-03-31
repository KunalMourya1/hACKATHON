import fs from 'fs';
import path from 'path';
import os from 'os';
import type { EnhancedIdea } from './types';

const dbPath = path.join(os.tmpdir(), 'ideas-db.json');

export const getIdeas = (): EnhancedIdea[] => {
  if (!fs.existsSync(dbPath)) return [];
  const data = fs.readFileSync(dbPath, 'utf8');
  try {
    return JSON.parse(data);
  } catch {
    return [];
  }
};

export const saveIdea = (idea: Omit<EnhancedIdea, 'id' | 'createdAt'>): EnhancedIdea => {
  const ideas = getIdeas();
  const newIdea: EnhancedIdea = {
    ...idea,
    id: Math.random().toString(36).substring(2, 9),
    createdAt: new Date().toISOString(),
  };
  ideas.push(newIdea);
  fs.writeFileSync(dbPath, JSON.stringify(ideas, null, 2));
  return newIdea;
};

export const saveIdeas = (newIdeas: Omit<EnhancedIdea, 'id' | 'createdAt'>[]): EnhancedIdea[] => {
  const existing = getIdeas();
  const saved: EnhancedIdea[] = newIdeas.map((idea) => ({
    ...idea,
    id: Math.random().toString(36).substring(2, 9),
    createdAt: new Date().toISOString(),
  }));
  const all = [...existing, ...saved];
  fs.writeFileSync(dbPath, JSON.stringify(all, null, 2));
  return saved;
};

export const clearIdeas = (): void => {
  fs.writeFileSync(dbPath, JSON.stringify([], null, 2));
};
