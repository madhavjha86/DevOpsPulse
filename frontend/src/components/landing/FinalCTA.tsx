import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, LayoutDashboard } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

export const FinalCTA: React.FC = () => {
  const navigate = useNavigate();

  return (
    <section className="relative overflow-hidden py-20 sm:py-24 border-t border-white/10">
      {/* Animated Cloud Grid & Glow Backdrop */}
      <div aria-hidden="true" className="absolute inset-0 bg-cyber-grid opacity-70 -z-10" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 mx-auto h-72 w-[700px] rounded-full bg-gradient-to-r from-cyan-500/20 via-blue-600/20 to-purple-600/20 blur-[120px] -z-10"
      />

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <ScrollReveal>
          <span className="inline-block rounded-full border border-cyan-400/30 bg-cyan-500/10 px-4 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-cyan-300 mb-5">
            From Code to Cloud, Automatically.
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
            Your Code. Your Cloud. One Intelligent Platform.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Simplify DevOps operations, gain visibility into infrastructure and build a more reliable cloud environment.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => navigate('/register')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 px-7 py-3.5 text-sm font-bold text-white shadow-xl shadow-cyan-500/25 hover:brightness-110 transition-all"
            >
              <span>Get Started</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => navigate('/dashboard')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-7 py-3.5 text-sm font-bold text-white hover:bg-white/10 hover:border-cyan-400/40 transition-all"
            >
              <LayoutDashboard className="h-4 w-4 text-cyan-400" />
              <span>Explore Dashboard</span>
            </button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
