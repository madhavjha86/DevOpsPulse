import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, LayoutDashboard } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

export const FinalCTA: React.FC = () => {
  const navigate = useNavigate();

  return (
    <section className="relative overflow-hidden py-20 sm:py-24 bg-gradient-to-tr from-[#7C3AED] via-[#6D28D9] to-[#4F46E5] text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20 bg-cyber-grid"
      />

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <ScrollReveal>
          <span className="inline-block rounded-full border border-white/25 bg-white/10 px-4 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-purple-100 mb-5">
            From Code to Cloud, Automatically.
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
            Your Code. Your Cloud. One Intelligent Platform.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-purple-100 max-w-2xl mx-auto leading-relaxed font-medium">
            Simplify DevOps operations, gain visibility into infrastructure and build a more reliable cloud environment.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => navigate('/register')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-white px-7 py-3.5 text-sm font-extrabold text-[#7C3AED] shadow-xl hover:bg-purple-50 transition-all"
            >
              <span>Get Started</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => navigate('/dashboard')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-purple-200/50 bg-white/10 px-7 py-3.5 text-sm font-extrabold text-white hover:bg-white/20 transition-all"
            >
              <LayoutDashboard className="h-4 w-4" />
              <span>Explore Dashboard</span>
            </button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
