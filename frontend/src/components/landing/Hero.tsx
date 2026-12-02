import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Compass, PlayCircle, Sparkles } from 'lucide-react';
import { InfrastructureAnimation } from './InfrastructureAnimation';

export const Hero: React.FC = () => {
  const navigate = useNavigate();

  return (
    <section
      id="top"
      className="relative overflow-hidden pt-12 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      {/* Subtle Ambient Blue / Cyan / Purple Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 left-1/4 -z-10 h-[460px] w-[620px] -translate-x-1/2 rounded-full bg-cyan-500/15 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 right-0 -z-10 h-[420px] w-[520px] rounded-full bg-purple-600/15 blur-[140px]"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Copy & CTAs */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-cyan-300 backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-cyan-400 shrink-0" />
              <span>THE INTELLIGENT DEVOPS PLATFORM</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.08]">
              From Code to Cloud.
              <br />
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent animate-gradient-x">
                Automatically.
              </span>
            </h1>

            {/* Full Project Title Banner */}
            <p className="text-xs sm:text-sm font-semibold text-cyan-200/90 tracking-wide">
              DevOpsPulse: Autonomous AI-Powered Observability, FinOps Cost Optimizer &amp; Cloud Reliability Platform
            </p>

            {/* Supporting Description */}
            <p className="max-w-xl mx-auto lg:mx-0 text-sm sm:text-base text-slate-300 leading-relaxed">
              Unify software delivery, AI-powered observability, cloud cost optimization and infrastructure
              reliability into one intelligent DevOps platform.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
              <button
                type="button"
                onClick={() => navigate('/register')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 px-6 py-3.5 text-sm font-bold text-white shadow-xl shadow-cyan-500/20 hover:brightness-110 active:scale-[0.99] transition-all"
              >
                <span>Get Started</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => navigate('/dashboard')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-bold text-slate-100 hover:bg-white/10 hover:border-cyan-400/40 transition-all"
              >
                <Compass className="h-4 w-4 text-cyan-400" />
                <span>Explore Platform</span>
              </button>

              <a
                href="#preview"
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-semibold text-cyan-300 hover:text-cyan-200 transition-colors"
              >
                <PlayCircle className="h-4 w-4" />
                <span>View Live Demo</span>
              </a>
            </div>

            {/* Scope transparency note */}
            <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2 text-[11px] text-slate-400">
              <span className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Active Core Modules Ready
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-purple-400" />
                Autonomous Loop Roadmap Included
              </span>
            </div>
          </div>

          {/* Right Column: Interactive Target Infrastructure Diagram */}
          <div className="lg:col-span-6">
            <InfrastructureAnimation />
          </div>
        </div>
      </div>
    </section>
  );
};
