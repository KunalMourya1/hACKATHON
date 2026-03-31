'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  LucideHome, LucideBarChart3, LucideFlame, LucideBookmark,
  LucideSparkles, LucideSearch
} from 'lucide-react';
import { cn } from '@/lib/utils';

const NAV_ITEMS = [
  { href: '/', label: 'Home', icon: LucideHome },
  { href: '/results', label: 'Ideas', icon: LucideSparkles },
  { href: '/dashboard', label: 'Insights', icon: LucideBarChart3 },
  { href: '/trending', label: 'Hot', icon: LucideFlame },
  { href: '/saved', label: 'Saved', icon: LucideBookmark },
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="fixed top-0 w-full z-50 glass-elevated border-b border-white/[0.04] px-4 md:px-6">
      <div className="max-w-[1400px] mx-auto flex items-center justify-between h-14">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-500 via-purple-500 to-cyan-500 flex items-center justify-center relative overflow-hidden">
            <div className="w-2.5 h-2.5 bg-black rounded-sm relative z-10" />
            <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
          <span className="font-bold tracking-tight text-sm text-white">TrendIdea</span>
          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 font-medium">AI</span>
        </Link>

        {/* Center Nav */}
        <div className="hidden md:flex items-center gap-1 bg-white/[0.02] rounded-lg p-1 border border-white/[0.04]">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'relative flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-200',
                  isActive
                    ? 'text-white'
                    : 'text-gray-500 hover:text-gray-300'
                )}
              >
                {isActive && (
                  <motion.div
                    layoutId="navbar-active"
                    className="absolute inset-0 bg-white/[0.06] rounded-md border border-white/[0.08]"
                    transition={{ type: 'spring', bounce: 0.15, duration: 0.5 }}
                  />
                )}
                <Icon className="w-3.5 h-3.5 relative z-10" />
                <span className="relative z-10">{item.label}</span>
                {item.label === 'Hot' && (
                  <span className="relative z-10 w-1.5 h-1.5 rounded-full bg-orange-400 animate-pulse" />
                )}
              </Link>
            );
          })}
        </div>

        {/* Right */}
        <div className="flex items-center gap-3">
          <div className="hidden lg:flex items-center gap-2 text-[11px] text-gray-500 font-mono">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>Live Streams</span>
          </div>
          <button className="md:hidden p-2 rounded-lg hover:bg-white/5 text-gray-400 transition-colors">
            <LucideSearch className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Mobile Bottom Nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 glass-elevated border-t border-white/[0.04] px-2 py-2">
        <div className="flex items-center justify-around">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-lg transition-all',
                  isActive ? 'text-indigo-400' : 'text-gray-600'
                )}
              >
                <Icon className="w-4 h-4" />
                <span className="text-[10px] font-medium">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
