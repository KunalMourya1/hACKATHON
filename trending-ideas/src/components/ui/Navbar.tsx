'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import {
  LucideHome, LucideBarChart3, LucideFlame, LucideBookmark,
  LucideSparkles, LucideSearch, LucideLogOut, LucideUser
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { supabase } from '@/lib/supabase';
import type { User } from '@supabase/supabase-js';

const NAV_ITEMS = [
  { href: '/', label: 'Home', icon: LucideHome },
  { href: '/results', label: 'Ideas', icon: LucideSparkles },
  { href: '/dashboard', label: 'Insights', icon: LucideBarChart3 },
  { href: '/trending', label: 'Hot', icon: LucideFlame },
  { href: '/saved', label: 'Saved', icon: LucideBookmark },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  useEffect(() => {
    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });

    // Listen for auth state changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    await supabase.auth.signOut();
    setIsLoggingOut(false);
    router.push('/');
  };

  const userEmail = user?.email ?? '';
  const userInitial = userEmail ? userEmail[0].toUpperCase() : '?';
  const userName = user?.user_metadata?.full_name ?? userEmail;

  return (
    <nav className="fixed top-0 w-full z-50 bg-black/40 backdrop-blur-xl border-b border-white/[0.08] px-4 md:px-6 mb-9">
      <div className="max-w-[1400px] mx-auto flex items-center justify-between h-[86px]">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-8.5 h-8.5 rounded-xl bg-gradient-to-br from-indigo-500 via-purple-500 to-cyan-500 flex items-center justify-center relative overflow-hidden shadow-lg shadow-indigo-500/10">
            <div className="w-3.5 h-3.5 bg-black rounded-md relative z-10" />
            <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
          <div className="flex flex-col -gap-1">
            <span className="font-bold tracking-tight text-base text-white leading-tight">FoundrSignal</span>
            <span className="text-[10px] font-mono text-indigo-400 font-medium">Market Intel AI</span>
          </div>
        </Link>

        {/* Center Nav */}
        <div className="hidden md:flex items-center gap-2 bg-white/[0.02] rounded-xl p-1.5 border border-white/[0.04]">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'relative flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200',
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
                <Icon className="w-4 h-4 relative z-10" />
                <span className="relative z-10">{item.label}</span>
              </Link>
            );
          })}
        </div>

        {/* Right — Auth Area */}
        <div className="flex items-center gap-2 md:gap-4">
          {user ? (
            // Logged in: show avatar + logout
            <div className="hidden sm:flex items-center gap-3">
              <div className="flex items-center gap-2.5 px-3 py-1.5 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-[10px] font-bold text-white shrink-0">
                  {userInitial}
                </div>
                <span className="text-sm text-gray-300 font-medium max-w-[120px] truncate">{userName}</span>
              </div>
              <button
                onClick={handleLogout}
                disabled={isLoggingOut}
                className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/[0.02] border border-white/[0.05] text-sm font-semibold text-gray-400 hover:text-red-400 hover:border-red-500/20 hover:bg-red-500/5 transition-all disabled:opacity-50"
              >
                {isLoggingOut ? (
                  <span className="w-4 h-4 border-2 border-gray-500/40 border-t-gray-400 rounded-full animate-spin" />
                ) : (
                  <LucideLogOut className="w-4 h-4" />
                )}
                Log out
              </button>
            </div>
          ) : (
            // Logged out: show login + signup
            <div className="hidden sm:flex items-center gap-4">
              <Link href="/auth/login" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">
                Log in
              </Link>
              <Link href="/auth/signup" className="px-4 py-2 rounded-xl bg-indigo-500 text-white text-sm font-bold hover:bg-indigo-400 transition-all shadow-lg shadow-indigo-500/20 active:scale-95">
                Sign up
              </Link>
            </div>
          )}
          <button className="md:hidden p-2 rounded-lg hover:bg-white/5 text-gray-400 transition-colors">
            <LucideSearch className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Mobile Bottom Nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-black/40 backdrop-blur-xl border-t border-white/[0.08] px-2 py-2">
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
          {user && (
            <button
              onClick={handleLogout}
              className="flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-lg text-gray-600 hover:text-red-400 transition-all"
            >
              <LucideLogOut className="w-4 h-4" />
              <span className="text-[10px] font-medium">Logout</span>
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}

