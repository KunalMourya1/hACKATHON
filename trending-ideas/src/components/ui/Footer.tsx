'use client';

import { LucideMessageCircle, LucideMail, LucideExternalLink, LucideGlobe } from 'lucide-react';
import Link from 'next/link';

const TwitterIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

const LinkedinIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const GithubIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.8c0-1.2-.4-2.4-1.2-3.2 3.3-.4 6.8-1.7 6.8-7.3 0-1.6-.6-3-1.6-4-.2-.5-.7-2-.1-4 0 0-1.2-.4-4 1.5-3.2-.9-6.8-.9-10 0-2.8-1.9-4-1.5-4-1.5.6 2 .1 3.5-.1 4-1 1-1.6 2.4-1.6 4 0 5.6 3.5 6.9 6.8 7.3-.8.8-1.1 2-1.2 3.2V21" />
  </svg>
);

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative mt-[30px] overflow-hidden border-t border-white/20 bg-[#050508] pt-20 pb-10">
      {/* Background Accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-[1px] bg-gradient-to-r from-transparent via-indigo-500/20 to-transparent" />
      <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-indigo-600/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-[1400px] mx-auto px-4 md:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-20">
          {/* Mission & Brand */}
          <div className="space-y-6">
            <div className="flex items-center gap-2.5 group">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20 group-hover:rotate-12 transition-transform">
                <LucideGlobe className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-black tracking-tighter text-white">FoundrSignal <span className="text-indigo-400">AI</span></span>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed font-light max-w-xs">
              Every great startup begins with a real problem. We use live social signals to help you identify validated opportunities worth building.
            </p>
            <div className="flex items-center gap-4">
              <Link href="#" className="p-2 rounded-lg bg-white/[0.02] border border-white/[0.05] text-gray-500 hover:text-white hover:bg-white/[0.05] transition-all">
                <TwitterIcon className="w-4 h-4" />
              </Link>
              <Link href="#" className="p-2 rounded-lg bg-white/[0.02] border border-white/[0.05] text-gray-500 hover:text-white hover:bg-white/[0.05] transition-all">
                <LinkedinIcon className="w-4 h-4" />
              </Link>
              <Link href="#" className="p-2 rounded-lg bg-white/[0.02] border border-white/[0.05] text-gray-500 hover:text-white hover:bg-white/[0.05] transition-all">
                <GithubIcon className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Connect Us */}
          <div className="space-y-6">
            <h4 className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Connect Us</h4>
            <ul className="space-y-4">
              <li>
                <Link href="#" className="group flex items-center gap-3 text-sm text-gray-400 hover:text-white transition-colors">
                  <LucideMail className="w-4 h-4 text-indigo-400" />
                  <span>support@foundrsignal.ai</span>
                  <LucideExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              </li>
              <li>
                <Link href="#" className="group flex items-center gap-3 text-sm text-gray-400 hover:text-white transition-colors">
                  <LucideMessageCircle className="w-4 h-4 text-indigo-400" />
                  <span>Direct Feedback Hub</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Join Builder Community */}
          <div className="space-y-6">
            <h4 className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Join Community</h4>
            <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.04] space-y-4">
              <p className="text-xs text-gray-500 leading-relaxed">
                Connect with 5,000+ builders daily to discuss hot trends and find co-founders.
              </p>
              <button className="w-full py-2.5 rounded-xl bg-indigo-500/10 text-indigo-400 text-xs font-bold border border-indigo-500/20 hover:bg-indigo-500 hover:text-white transition-all shadow-xl shadow-indigo-500/5">
                JOIN THE BUILDER HUB
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Platform</h4>
            <ul className="grid grid-cols-2 gap-4">
              <li><Link href="/" className="text-xs text-gray-500 hover:text-white transition-colors">Generate</Link></li>
              <li><Link href="/trending" className="text-xs text-gray-500 hover:text-white transition-colors">Trending</Link></li>
              <li><Link href="/saved" className="text-xs text-gray-500 hover:text-white transition-colors">My Savings</Link></li>
              <li><Link href="/dashboard" className="text-xs text-gray-500 hover:text-white transition-colors">Insights</Link></li>
              <li><Link href="#" className="text-xs text-gray-500 hover:text-white transition-colors">API Docs</Link></li>
              <li><Link href="#" className="text-xs text-gray-500 hover:text-white transition-colors">Mission</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/[0.04] flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-[10px] text-gray-600 font-medium">
            &copy; {currentYear} FOUNDRSIGNAL AI. ALL RIGHTS RESERVED.
          </p>
          <div className="flex items-center gap-8">
            <Link href="#" className="text-[10px] text-gray-600 hover:text-gray-400 uppercase tracking-widest font-bold">Privacy Policy</Link>
            <Link href="#" className="text-[10px] text-gray-600 hover:text-gray-400 uppercase tracking-widest font-bold">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
