import React, { useEffect, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  Bell,
  CheckCircle2,
  DatabaseBackup,
  RotateCcw,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

const RECOVERY_STEPS = [
  { label: 'Application Failure', sub: 'Latency spike or pod crash', icon: AlertTriangle, color: 'text-rose-400 border-rose-500/40 bg-rose-500/10' },
  { label: 'Monitoring Alert', sub: 'Threshold or SLO rule fires', icon: Bell, color: 'text-amber-300 border-amber-500/40 bg-amber-500/10' },
  { label: 'Incident Detection', sub: 'Tracked in Incident Control', icon: Activity, color: 'text-orange-300 border-orange-500/40 bg-orange-500/10' },
  { label: 'AI-Assisted Diagnosis', sub: 'Root cause context surfaced', icon: Sparkles, color: 'text-cyan-300 border-cyan-500/40 bg-cyan-500/10' },
  { label: 'Policy-Based Recovery', sub: 'Operator-approved remediation', icon: SlidersHorizontal, color: 'text-purple-300 border-purple-500/40 bg-purple-500/10' },
  { label: 'Health Verification', sub: 'Uptime probe confirms recovery', icon: CheckCircle2, color: 'text-emerald-300 border-emerald-500/40 bg-emerald-500/10' },
];

const RELIABILITY_CAPABILITIES = [
  {
    title: 'Continuous Monitoring',
    desc: 'Prometheus metrics scraping, Grafana dashboards, and container health telemetry.',
    badge: 'Active',
    icon: Activity,
  },
  {
    title: 'Incident Management',
    desc: 'Structured open-to-resolved incident lifecycle with assignment, timelines, and post-mortems.',
    badge: 'Active',
    icon: Bell,
  },
  {
    title: 'Application Health Checks',
    desc: 'Synthetic HTTP endpoint monitors and SLO error budget monitoring.',
    badge: 'Active',
    icon: CheckCircle2,
  },
  {
    title: 'Controlled Remediation',
    desc: 'AI remediation proposals require explicit operator approval before execution.',
    badge: 'Active',
    icon: ShieldCheck,
  },
  {
    title: 'Automatic Scaling Roadmap',
    desc: 'Policy-driven replica and budget-aware auto-scaling policies under active development.',
    badge: 'Roadmap',
    icon: SlidersHorizontal,
  },
  {
    title: 'Deployment Rollback Roadmap',
    desc: 'Automated canary failure detection and instant version rollback automation.',
    badge: 'Roadmap',
    icon: RotateCcw,
  },
  {
    title: 'Backup & Recovery',
    desc: 'Snapshot orchestration and DR drill verification tracking RPO/RTO targets.',
    badge: 'Active + Roadmap',
    icon: DatabaseBackup,
  },
];

export const ReliabilitySection: React.FC = () => {
  const [stepIndex, setStepIndex] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    const timer = setInterval(() => {
      setStepIndex((prev) => (prev + 1) % RECOVERY_STEPS.length);
    }, 1600);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="reliability" className="py-20 sm:py-24 border-t border-white/10 bg-[#060B1A]/70">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="max-w-3xl mx-auto text-center mb-12">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-cyan-400">
              SRE &amp; Resilience Architecture
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-black text-white tracking-tight">
              Built for Resilient Infrastructure.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-400 leading-relaxed">
              Conceptual incident detection and policy-gated recovery loop designed to shorten investigation cycles while maintaining human governance.
            </p>
          </div>
        </ScrollReveal>

        {/* Conceptual Recovery Loop */}
        <ScrollReveal>
          <div className="glass-dark-card rounded-3xl p-5 sm:p-7 mb-10">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
              <span className="text-xs font-bold uppercase tracking-wider text-cyan-300">
                Conceptual Recovery Workflow
              </span>
              <span className="text-[11px] text-slate-400 font-mono">
                Step {stepIndex + 1}/{RECOVERY_STEPS.length}: {RECOVERY_STEPS[stepIndex].label}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
              {RECOVERY_STEPS.map((step, idx) => {
                const Icon = step.icon;
                const active = idx === stepIndex;
                return (
                  <button
                    key={step.label}
                    type="button"
                    onClick={() => setStepIndex(idx)}
                    className={`relative flex flex-col items-start rounded-2xl border p-4 text-left transition-all ${
                      active
                        ? 'border-cyan-400/70 bg-cyan-500/15 shadow-lg shadow-cyan-500/15 scale-[1.02]'
                        : 'border-white/10 bg-white/[0.02] hover:border-white/20'
                    }`}
                  >
                    <div className="flex w-full items-center justify-between mb-3">
                      <div className={`flex h-9 w-9 items-center justify-center rounded-xl border ${step.color}`}>
                        <Icon className="h-4 w-4" />
                      </div>
                      {idx < RECOVERY_STEPS.length - 1 && (
                        <ArrowRight
                          className={`hidden lg:block h-4 w-4 ${
                            active ? 'text-cyan-300 animate-pulse' : 'text-slate-600'
                          }`}
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <div className="text-xs font-bold text-white">{step.label}</div>
                    <div className="mt-1 text-[11px] text-slate-400">{step.sub}</div>
                  </button>
                );
              })}
            </div>
          </div>
        </ScrollReveal>

        {/* Reliability Capabilities Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {RELIABILITY_CAPABILITIES.map((cap, idx) => {
            const Icon = cap.icon;
            return (
              <ScrollReveal
                key={cap.title}
                delayMs={idx * 40}
                className={idx === RELIABILITY_CAPABILITIES.length - 1 ? 'sm:col-span-2 lg:col-span-2' : ''}
              >
                <div className="glass-dark-card rounded-2xl p-5 h-full hover:border-cyan-400/40 transition-colors">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-500/10 border border-cyan-500/25 text-cyan-300">
                      <Icon className="h-4 w-4" />
                    </div>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold border ${
                        cap.badge === 'Active'
                          ? 'border-emerald-400/30 bg-emerald-500/10 text-emerald-300'
                          : 'border-purple-400/30 bg-purple-500/10 text-purple-200'
                      }`}
                    >
                      {cap.badge}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-white">{cap.title}</h3>
                  <p className="mt-1.5 text-xs text-slate-400 leading-relaxed">{cap.desc}</p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
