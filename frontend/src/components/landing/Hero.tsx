import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Compass, PlayCircle, Sparkles } from 'lucide-react';
import { InfrastructureAnimation } from './InfrastructureAnimation';

export const Hero: React.FC = () => {
  const navigate = useNavigate();

  return (
    <section
      id="top"
      className="relative overflow-hidden pt-12 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Copy & CTAs */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 rounded-full border border-purple-200 bg-white/90 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#7C3AED] shadow-xs backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-[#7C3AED] shrink-0" />
              <span>THE INTELLIGENT DEVOPS PLATFORM</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 leading-[1.08]">
              From Code to Cloud.
              <br />
              <span className="bg-gradient-to-r from-[#7C3AED] via-indigo-600 to-blue-600 bg-clip-text text-transparent animate-gradient-x">
                Automatically.
              </span>
            </h1>

            {/* Full Project Title Banner */}
            <p className="text-xs sm:text-sm font-bold text-[#6D28D9] tracking-wide">
              DevOpsPulse: Autonomous AI-Powered Observability, FinOps Cost Optimizer &amp; Cloud Reliability Platform
            </p>

            {/* Supporting Description */}
            <p className="max-w-xl mx-auto lg:mx-0 text-sm sm:text-base text-slate-600 leading-relaxed font-medium">
              Unify software delivery, AI-powered observability, cloud cost optimization and infrastructure
              reliability into one intelligent DevOps platform.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
              <button
                type="button"
                onClick={() => navigate('/register')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#7C3AED] via-indigo-600 to-blue-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-purple-500/25 hover:brightness-110 active:scale-[0.99] transition-all"
              >
                <span>Get Started</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => navigate('/dashboard')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-bold text-slate-800 shadow-xs hover:bg-[#F5F3FF] hover:border-purple-300 transition-all"
              >
                <Compass className="h-4 w-4 text-[#7C3AED]" />
                <span>Explore Platform</span>
              </button>

              <a
                href="#preview"
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-bold text-[#7C3AED] hover:text-[#6D28D9] transition-colors"
              >
                <PlayCircle className="h-4 w-4" />
                <span>View Live Demo</span>
              </a>
            </div>

            {/* Scope transparency strip matching dashboard badges */}
            <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-3 text-[11px] font-semibold text-slate-600">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-emerald-700">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Active Core Modules Ready
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EDE9FE] border border-purple-200 px-3 py-1 text-[#7C3AED]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#7C3AED]" />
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
