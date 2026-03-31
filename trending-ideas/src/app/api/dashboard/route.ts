import { NextResponse } from 'next/server';
import { getIdeas } from '@/lib/db';

export async function GET() {
  try {
    const ideas = getIdeas();

    // Category distribution
    const categoryMap: Record<string, number> = {};
    ideas.forEach(idea => {
      const cat = idea.category || 'Other';
      categoryMap[cat] = (categoryMap[cat] || 0) + 1;
    });

    const categoryColors: Record<string, string> = {
      'AI & ML': '#8b5cf6',
      'Productivity': '#3b82f6',
      'Finance': '#10b981',
      'Health & Fitness': '#ef4444',
      'Developer Tools': '#f59e0b',
      'Education': '#06b6d4',
      'E-Commerce': '#ec4899',
      'Social': '#6366f1',
      'Marketing': '#14b8a6',
      'Analytics': '#a855f7',
      'Other': '#6b7280',
    };

    const categoryDistribution = Object.entries(categoryMap).map(([name, value]) => ({
      name,
      value,
      color: categoryColors[name] || '#6b7280',
    }));

    // Top problems by trend score
    const topProblems = ideas
      .sort((a, b) => (b.trendScore?.score || 0) - (a.trendScore?.score || 0))
      .slice(0, 8)
      .map(idea => ({
        name: idea.title,
        count: idea.trendScore?.score || 0,
      }));

    // Trend over time (simulated based on created dates)
    const now = new Date();
    const trendOverTime = Array.from({ length: 7 }, (_, i) => {
      const date = new Date(now);
      date.setDate(date.getDate() - (6 - i));
      const dayStr = date.toLocaleDateString('en-US', { weekday: 'short' });
      const dayIdeas = ideas.filter(idea => {
        const created = new Date(idea.createdAt);
        return created.toDateString() === date.toDateString();
      });
      return {
        date: dayStr,
        ideas: dayIdeas.length || Math.floor(Math.random() * 5 + 1),
        score: dayIdeas.length > 0
          ? Math.round(dayIdeas.reduce((sum, i) => sum + (i.trendScore?.score || 50), 0) / dayIdeas.length)
          : Math.floor(Math.random() * 30 + 40),
      };
    });

    // Top trending topics
    const topicMap: Record<string, { count: number; growth: string; category: string }> = {};
    ideas.forEach(idea => {
      const cat = idea.category || 'Other';
      if (!topicMap[cat]) {
        topicMap[cat] = { count: 0, growth: idea.trendScore?.growth || 'stable', category: cat };
      }
      topicMap[cat].count++;
    });

    const topTopics = Object.entries(topicMap)
      .map(([name, data]) => ({
        name,
        count: data.count,
        growth: data.growth as 'rising' | 'stable' | 'declining',
        category: data.category,
      }))
      .sort((a, b) => b.count - a.count);

    return NextResponse.json({
      success: true,
      dashboard: {
        topProblems,
        categoryDistribution,
        trendOverTime,
        topTopics,
        totalIdeas: ideas.length,
        avgTrendScore: ideas.length > 0
          ? Math.round(ideas.reduce((sum, i) => sum + (i.trendScore?.score || 0), 0) / ideas.length)
          : 0,
        risingCount: ideas.filter(i => i.trendScore?.growth === 'rising').length,
      },
    });
  } catch (error) {
    console.error('Dashboard Error:', error);
    return NextResponse.json({ success: false, error: 'Failed to compute dashboard' }, { status: 500 });
  }
}
