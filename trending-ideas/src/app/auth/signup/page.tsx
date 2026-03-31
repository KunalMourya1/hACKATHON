'use client';

import { motion } from 'framer-motion';
import { LucideMail, LucideLock, LucideUser, LucideArrowRight, LucideGlobe, LucideAlertCircle, LucideCheckCircle2 } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';

const GithubIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.8c0-1.2-.4-2.4-1.2-3.2 3.3-.4 6.8-1.7 6.8-7.3 0-1.6-.6-3-1.6-4-.2-.5-.7-2-.1-4 0 0-1.2-.4-4 1.5-3.2-.9-6.8-.9-10 0-2.8-1.9-4-1.5-4-1.5.6 2 .1 3.5-.1 4-1 1-1.6 2.4-1.6 4 0 5.6 3.5 6.9 6.8 7.3-.8.8-1.1 2-1.2 3.2V21" />
  </svg>
);

const GoogleIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
  </svg>
);

export default function SignupPage() {
  const router = useRouter();
  const [isFocused, setIsFocused] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    const { data, error: authError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: name },
      },
    });

    setIsLoading(false);

    if (authError) {
      setError(authError.message);
      return;
    }

    // Check if email confirmation is needed
    if (data.user && data.user.identities && data.user.identities.length === 0) {
      setError('An account with this email already exists. Please log in instead.');
      return;
    }

    // Success — show confirmation or redirect
    if (data.session) {
      // Auto-confirmed (email confirmation off in Supabase settings)
      router.push('/');
    } else {
      // Confirmation email sent
      setSuccess(true);
    }
  };

  const handleGithubSignup = async () => {
    await supabase.auth.signInWithOAuth({
      provider: 'github',
      options: { redirectTo: `${window.location.origin}/` },
    });
  };

  const handleGoogleSignup = async () => {
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: `${window.location.origin}/` },
    });
  };

  if (success) {
    return (
      <div className="relative min-h-[calc(100vh-122px)] flex items-center justify-center p-4 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-600/10 rounded-full blur-[120px] pointer-events-none" />
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-md text-center bg-[#0c0c14]/80 backdrop-blur-2xl rounded-[24px] border border-white/[0.05] p-10 shadow-2xl shadow-black/50"
        >
          <div className="w-16 h-16 mx-auto rounded-3xl bg-emerald-500/10 flex items-center justify-center mb-6 border border-emerald-500/20">
            <LucideCheckCircle2 className="w-8 h-8 text-emerald-400" />
          </div>
          <h2 className="text-2xl font-extrabold text-white mb-3">Check your email</h2>
          <p className="text-gray-400 text-sm mb-8 leading-relaxed">
            We've sent a confirmation link to <span className="text-white font-semibold">{email}</span>. Click the link to activate your account and start building.
          </p>
          <Link href="/auth/login" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-500 text-white text-sm font-bold hover:bg-indigo-400 transition-all shadow-lg shadow-indigo-500/25">
            Go to Login
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="relative min-h-[calc(100vh-122px)] flex items-center justify-center p-4 overflow-hidden mb-10">
      {/* Background Ambience */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/4 -translate-y-1/2 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="w-full max-w-md relative z-10"
      >
        <div className="absolute -inset-[1px] bg-gradient-to-b from-purple-500/20 via-transparent to-transparent rounded-[24px] pointer-events-none" />

        <div className="bg-[#0c0c14]/80 backdrop-blur-2xl rounded-[24px] border border-white/[0.05] p-8 md:p-10 shadow-2xl shadow-black/50">

          <div className="text-center mb-8">
            <div className="w-12 h-12 mx-auto rounded-2xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-purple-500/20 mb-6">
              <LucideGlobe className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-3xl font-extrabold text-white tracking-tight mb-2">Create Account</h1>
            <p className="text-gray-400 text-sm font-medium">Join 5,000+ builders on FoundrSignal AI</p>
          </div>

          {/* Error Banner */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-3 p-4 mb-6 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm"
            >
              <LucideAlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </motion.div>
          )}

          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={handleGithubSignup}
                className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white/[0.02] border border-white/[0.05] text-sm font-semibold text-gray-300 hover:bg-white/[0.06] hover:text-white transition-all"
              >
                <GithubIcon className="w-4 h-4" />
                GitHub
              </button>
              <button
                onClick={handleGoogleSignup}
                className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white/[0.02] border border-white/[0.05] text-sm font-semibold text-gray-300 hover:bg-white/[0.06] hover:text-white transition-all"
              >
                <GoogleIcon className="w-4 h-4" />
                Google
              </button>
            </div>

            <div className="relative flex items-center py-2">
              <div className="flex-grow border-t border-white/[0.04]"></div>
              <span className="flex-shrink-0 mx-4 text-xs tracking-widest text-gray-500 uppercase font-semibold">Or sign up with email</span>
              <div className="flex-grow border-t border-white/[0.04]"></div>
            </div>

            <form className="space-y-4" onSubmit={handleSignup}>
              <div className="space-y-1.5 relative">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest pl-1">Full Name</label>
                <div className="relative group">
                  <LucideUser className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 group-focus-within:text-cyan-400 transition-colors" />
                  <input
                    type="text"
                    placeholder="John Doe"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    onFocus={() => setIsFocused('name')}
                    onBlur={() => setIsFocused(null)}
                    className="w-full bg-[#050508]/50 border border-white/[0.05] rounded-xl py-3 pl-11 pr-4 text-white text-sm focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all placeholder:text-gray-600"
                  />
                  {isFocused === 'name' && (
                    <motion.div layoutId="input-glow" className="absolute -inset-[1px] rounded-xl bg-cyan-500/20 blur-sm -z-10" />
                  )}
                </div>
              </div>

              <div className="space-y-1.5 relative">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest pl-1">Email Address</label>
                <div className="relative group">
                  <LucideMail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 group-focus-within:text-indigo-400 transition-colors" />
                  <input
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onFocus={() => setIsFocused('email')}
                    onBlur={() => setIsFocused(null)}
                    required
                    className="w-full bg-[#050508]/50 border border-white/[0.05] rounded-xl py-3 pl-11 pr-4 text-white text-sm focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all placeholder:text-gray-600"
                  />
                  {isFocused === 'email' && (
                    <motion.div layoutId="input-glow" className="absolute -inset-[1px] rounded-xl bg-indigo-500/20 blur-sm -z-10" />
                  )}
                </div>
              </div>

              <div className="space-y-1.5 relative">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest pl-1">Choose Password</label>
                <div className="relative group">
                  <LucideLock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 group-focus-within:text-purple-400 transition-colors" />
                  <input
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onFocus={() => setIsFocused('password')}
                    onBlur={() => setIsFocused(null)}
                    required
                    minLength={6}
                    className="w-full bg-[#050508]/50 border border-white/[0.05] rounded-xl py-3 pl-11 pr-4 text-white text-sm focus:outline-none focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/50 transition-all placeholder:text-gray-600"
                  />
                  {isFocused === 'password' && (
                    <motion.div layoutId="input-glow" className="absolute -inset-[1px] rounded-xl bg-purple-500/20 blur-sm -z-10" />
                  )}
                </div>
                <p className="text-[11px] text-gray-600 pl-1">Minimum 6 characters</p>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex items-center justify-center gap-2 py-3.5 mt-4 rounded-xl bg-purple-600 text-white text-sm font-bold tracking-wide hover:bg-purple-500 transition-all shadow-lg shadow-purple-500/25 active:scale-95 group disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    Create Account
                    <LucideArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </form>
          </div>

          <div className="mt-8 text-center">
            <p className="text-sm text-gray-500">
              Already have an account?{' '}
              <Link href="/auth/login" className="text-white hover:text-purple-400 font-bold transition-colors">
                Log in
              </Link>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
