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
  { label: 'Application Failure', sub: 'Latency spike or pod crash', icon: AlertTriangle, color: 'text-rose-600 border-rose-200 bg-rose-50' },
  { label: 'Monitoring Alert', sub: 'Threshold or SLO rule fires', icon: Bell, color: 'text-amber-700 border-amber-200 bg-amber-50' },
  { label: 'Incident Detection', sub: 'Tracked in Incident Control', icon: Activity, color: 'text-orange-600 border-orange-200 bg-orange-50' },
  { label: 'AI-Assisted Diagnosis', sub: 'Root cause context surfaced', icon: Sparkles, color: 'text-[#7C3AED] border-purple-200 bg-[#EDE9FE]' },
  { label: 'Policy-Based Recovery', sub: 'Operator-approved remediation', icon: SlidersHorizontal, color: 'text-indigo-600 border-indigo-200 bg-indigo-50' },
  { label: 'Health Verification', sub: 'Uptime probe confirms recovery', icon: CheckCircle2, color: 'text-emerald-700 border-emerald-200 bg-emerald-50' },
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
    <section id="reliability" className="py-20 sm:py-24 border-y border-slate-200/80 bg-white/75 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="max-w-3xl mx-auto text-center mb-12">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#7C3AED]">
              SRE &amp; Resilience Architecture
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Built for Resilient Infrastructure.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              Conceptual incident detection and policy-gated recovery loop designed to shorten investigation cycles while maintaining human governance.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div className="glass-dark-card rounded-3xl p-5 sm:p-7 mb-10">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
              <span className="text-xs font-bold uppercase tracking-wider text-[#7C3AED]">
                Conceptual Recovery Workflow
              </span>
              <span className="text-[11px] text-slate-500 font-mono">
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
                        ? 'border-[#7C3AED] bg-[#F5F3FF] shadow-md shadow-purple-500/10 scale-[1.02]'
                        : 'border-slate-200 bg-white hover:border-purple-200'
                    }`}
                  >
                    <div className="flex w-full items-center justify-between mb-3">
                      <div className={`flex h-9 w-9 items-center justify-center rounded-xl border ${step.color}`}>
                        <Icon className="h-4 w-4" />
                      </div>
                      {idx < RECOVERY_STEPS.length - 1 && (
                        <ArrowRight
                          className={`hidden lg:block h-4 w-4 ${
                            active ? 'text-[#7C3AED] animate-pulse' : 'text-slate-300'
                          }`}
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <div className="text-xs font-bold text-slate-900">{step.label}</div>
                    <div className="mt-1 text-[11px] text-slate-500">{step.sub}</div>
                  </button>
                );
              })}
            </div>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {RELIABILITY_CAPABILITIES.map((cap, idx) => {
            const Icon = cap.icon;
            return (
              <ScrollReveal
                key={cap.title}
                delayMs={idx * 40}
                className={idx === RELIABILITY_CAPABILITIES.length - 1 ? 'sm:col-span-2 lg:col-span-2' : ''}
              >
                <div className="glass-dark-card rounded-2xl p-5 h-full hover:border-purple-300 transition-colors">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EDE9FE] border border-purple-200 text-[#7C3AED]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold border ${
                        cap.badge === 'Active'
                          ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                          : 'border-purple-200 bg-[#EDE9FE] text-[#7C3AED]'
                      }`}
                    >
                      {cap.badge}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-slate-900">{cap.title}</h3>
                  <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">{cap.desc}</p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
