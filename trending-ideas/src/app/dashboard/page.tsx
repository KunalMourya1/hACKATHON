'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { LucideBarChart3, LucideTrendingUp, LucideSparkles, LucideFlame, LucideArrowUpRight, LucideArrowDownRight, LucideMinus } from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line, CartesianGrid, Area, AreaChart
} from 'recharts';

interface DashboardState {
  topProblems: { name: string; count: number }[];
  categoryDistribution: { name: string; value: number; color: string }[];
  trendOverTime: { date: string; ideas: number; score: number }[];
  topTopics: { name: string; count: number; growth: string; category: string }[];
  totalIdeas: number;
  avgTrendScore: number;
  risingCount: number;
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload) return null;
  return (
    <div className="bg-[#0c0c14] border border-white/[0.08] rounded-lg px-3 py-2 shadow-xl">
      <p className="text-xs text-gray-400 mb-1">{label}</p>
      {payload.map((p: any, i: number) => (
        <p key={i} className="text-xs font-medium" style={{ color: p.color }}>
          {p.name}: {p.value}
        </p>
      ))}
    </div>
  );
};

export default function Dashboard() {
  const [data, setData] = useState<DashboardState | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/dashboard')
      .then(res => res.json())
      .then(res => {
        if (res.success) {
          setData(res.dashboard);
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const StatCard = ({ icon: Icon, label, value, sub, color }: any) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass border border-white/[0.04] rounded-xl p-5 card-hover"
    >
      <div className="flex items-start justify-between mb-3">
        <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${color}`}>
          <Icon className="w-4.5 h-4.5" />
        </div>
      </div>
      <p className="text-2xl font-bold text-white tracking-tight">{value}</p>
      <p className="text-xs text-gray-500 mt-0.5">{label}</p>
      {sub && <p className="text-[10px] text-gray-600 mt-1">{sub}</p>}
    </motion.div>
  );

  if (loading) {
    return (
      <div className="min-h-[calc(100vh-56px)] bg-[#050508] bg-noise p-8">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            {[1, 2, 3].map(i => <div key={i} className="h-28 skeleton rounded-xl" />)}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[1, 2, 3, 4].map(i => <div key={i} className="h-72 skeleton rounded-xl" />)}
          </div>
        </div>
      </div>
    );
  }

  if (!data || data.totalIdeas === 0) {
    return (
      <div className="min-h-[calc(100vh-56px)] bg-[#050508] bg-noise flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center px-6"
        >
          <div className="w-16 h-16 rounded-2xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-center mb-4 mx-auto">
            <LucideBarChart3 className="w-7 h-7 text-gray-600" />
          </div>
          <h2 className="text-xl font-bold text-gray-300 mb-2">No Data Yet</h2>
          <p className="text-sm text-gray-500 mb-6 max-w-sm">Generate some ideas first to see your market intelligence dashboard.</p>
          <a href="/" className="px-5 py-2.5 bg-white text-black rounded-lg font-medium text-sm hover:bg-gray-200 transition-colors btn-press inline-block">
            Generate Ideas
          </a>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-56px)] bg-[#050508] bg-noise text-white page-enter">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold tracking-tight mb-2">Insight Dashboard</h1>
          <p className="text-sm text-gray-500">Market intelligence overview from your generated data.</p>
        </div>

        {/* Stat Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <StatCard
            icon={LucideSparkles}
            label="Total Ideas"
            value={data.totalIdeas}
            sub="From all scans"
            color="bg-indigo-500/10 text-indigo-400"
          />
          <StatCard
            icon={LucideFlame}
            label="Avg Trend Score"
            value={data.avgTrendScore}
            sub="Out of 100"
            color="bg-amber-500/10 text-amber-400"
          />
          <StatCard
            icon={LucideTrendingUp}
            label="Rising Trends"
            value={data.risingCount}
            sub="Growing demand"
            color="bg-emerald-500/10 text-emerald-400"
          />
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Trend Over Time */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="glass border border-white/[0.04] rounded-xl p-5"
          >
            <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
              <LucideTrendingUp className="w-4 h-4 text-indigo-400" />
              Trend Activity
            </h3>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data.trendOverTime}>
                  <defs>
                    <linearGradient id="gradientScore" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#6366f1" stopOpacity={0.3} />
                      <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
                  <XAxis dataKey="date" tick={{ fill: '#5c5c70', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#5c5c70', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Area type="monotone" dataKey="score" stroke="#6366f1" strokeWidth={2} fill="url(#gradientScore)" name="Score" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Category Distribution */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass border border-white/[0.04] rounded-xl p-5"
          >
            <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
              <LucideBarChart3 className="w-4 h-4 text-purple-400" />
              Category Distribution
            </h3>
            <div className="h-56 flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={data.categoryDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={80}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {data.categoryDistribution.map((entry, i) => (
                      <Cell key={i} fill={entry.color} stroke="transparent" />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex flex-wrap gap-2 mt-2">
              {data.categoryDistribution.map((cat, i) => (
                <div key={i} className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: cat.color }} />
                  <span className="text-[10px] text-gray-500">{cat.name} ({cat.value})</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Top Ideas by Score */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass border border-white/[0.04] rounded-xl p-5"
          >
            <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
              <LucideFlame className="w-4 h-4 text-amber-400" />
              Top Ideas by Trend Score
            </h3>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data.topProblems} layout="vertical" barSize={12}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" horizontal={false} />
                  <XAxis type="number" tick={{ fill: '#5c5c70', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis type="category" dataKey="name" tick={{ fill: '#8b8b9e', fontSize: 10 }} axisLine={false} tickLine={false} width={100} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="count" fill="#6366f1" radius={[0, 4, 4, 0]} name="Score" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Trending Topics */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="glass border border-white/[0.04] rounded-xl p-5"
          >
            <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
              <LucideTrendingUp className="w-4 h-4 text-emerald-400" />
              Topic Trends
            </h3>
            <div className="space-y-2">
              {data.topTopics.map((topic, i) => {
                const GrowthIcon = topic.growth === 'rising' ? LucideArrowUpRight
                  : topic.growth === 'declining' ? LucideArrowDownRight
                  : LucideMinus;
                const growthColor = topic.growth === 'rising' ? 'text-emerald-400'
                  : topic.growth === 'declining' ? 'text-red-400'
                  : 'text-gray-500';

                return (
                  <div key={i} className="flex items-center justify-between py-2.5 px-3 rounded-lg hover:bg-white/[0.02] transition-colors">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-mono text-gray-600 w-5">{i + 1}</span>
                      <span className="text-sm font-medium text-gray-300">{topic.name}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-gray-500 font-mono">{topic.count} ideas</span>
                      <div className={`flex items-center gap-0.5 ${growthColor}`}>
                        <GrowthIcon className="w-3.5 h-3.5" />
                        <span className="text-[10px] font-medium capitalize">{topic.growth}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
