import React, { useEffect, useState } from 'react';
import {
  Activity,
  Box,
  CheckCircle2,
  Cloud,
  Cpu,
  DollarSign,
  GitBranch,
  GitCommit,
  Pause,
  Play,
  RefreshCw,
  Rocket,
  ShieldCheck,
} from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

interface WorkflowStage {
  step: number;
  title: string;
  scope: 'Module Active' | 'Planned Automation';
  detail: string;
  icon: React.ComponentType<{ className?: string }>;
}

const STAGES: WorkflowStage[] = [
  { step: 1, title: 'Connect GitHub', scope: 'Module Active', detail: 'Authorize repository access and configure branch webhook events inside DevOpsPulse.', icon: GitBranch },
  { step: 2, title: 'Push Your Code', scope: 'Module Active', detail: 'Developer pushes commits or opens a pull request to initiate pipeline tracking.', icon: GitCommit },
  { step: 3, title: 'Detect Application Technology', scope: 'Planned Automation', detail: 'Inspect Dockerfiles, runtime manifests, and dependency graphs to select pipeline templates.', icon: Cpu },
  { step: 4, title: 'Run Automated Tests', scope: 'Module Active', detail: 'Execute backend/frontend test suites and capture build durations inside PulseCI.', icon: CheckCircle2 },
  { step: 5, title: 'Perform Security Checks', scope: 'Module Active', detail: 'Run vulnerability scans, secret leak checks, and CycloneDX/SPDX SBOM generation.', icon: ShieldCheck },
  { step: 6, title: 'Build Docker Image', scope: 'Module Active', detail: 'Build and inspect container images linked to the commit digest.', icon: Box },
  { step: 7, title: 'Provision Cloud Infrastructure', scope: 'Planned Automation', detail: 'Generate Terraform blueprints on Cloud Canvas with automated multi-region AWS provisioning planned.', icon: Cloud },
  { step: 8, title: 'Deploy Application', scope: 'Planned Automation', detail: 'Coordinate Kubernetes pod rollouts and progressive canary traffic shifts under policy rules.', icon: Rocket },
  { step: 9, title: 'Monitor Performance', scope: 'Module Active', detail: 'Ingest Prometheus metrics, Grafana dashboards, logs, traces, and synthetic uptime checks.', icon: Activity },
  { step: 10, title: 'Optimize Cloud Costs', scope: 'Module Active', detail: 'Analyze AWS Cost Explorer utilization, track budgets, and highlight waste reduction actions.', icon: DollarSign },
  { step: 11, title: 'Recover from Failures', scope: 'Planned Automation', detail: 'Pair AI Root Cause Analysis with policy-gated remediation and future closed-loop rollback.', icon: RefreshCw },
];

export const WorkflowSection: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !isPlaying) return;
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % STAGES.length);
    }, 1700);
    return () => clearInterval(timer);
  }, [isPlaying]);

  const current = STAGES[activeStep];

  return (
    <section id="how-it-works" className="py-20 sm:py-24 border-t border-white/10 bg-[#060B1A]/65 relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-3xl">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-cyan-400">
                Planned End-to-End Automation Experience
              </span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-black text-white tracking-tight">
                One Code Push. An Entire DevOps Workflow.
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-400 leading-relaxed">
                This 11-stage pipeline illustrates the target autonomous workflow being built across DevOpsPulse. Individual modules for CI/CD, security, containers, observability, and cost visibility are active today, while full zero-touch cloud provisioning and self-healing are in ongoing development.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              className="self-start md:self-auto inline-flex items-center gap-2 rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 text-xs font-bold text-cyan-300 hover:bg-cyan-500/20 transition-colors shrink-0"
            >
              {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              <span>{isPlaying ? 'Pause Simulation' : 'Resume Simulation'}</span>
            </button>
          </div>
        </ScrollReveal>

        {/* Desktop Horizontal Pipeline */}
        <div className="hidden lg:block glass-dark-card rounded-3xl p-6">
          <div className="relative flex items-center justify-between gap-2 pb-6">
            {/* Progress Track Line */}
            <div className="absolute left-6 right-6 top-6 h-0.5 bg-white/10" aria-hidden="true" />
            <div
              className="absolute left-6 top-6 h-0.5 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 transition-all duration-500"
              style={{ width: `calc(${(activeStep / (STAGES.length - 1)) * 100}% - 1.5rem)` }}
              aria-hidden="true"
            />

            {STAGES.map((stage, idx) => {
              const Icon = stage.icon;
              const isCurrent = idx === activeStep;
              const isDone = idx < activeStep;
              return (
                <button
                  key={stage.step}
                  type="button"
                  onClick={() => {
                    setActiveStep(idx);
                    setIsPlaying(false);
                  }}
                  className="relative z-10 flex flex-col items-center w-24 group focus:outline-none"
                >
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl border transition-all duration-300 ${
                      isCurrent
                        ? 'border-cyan-300 bg-gradient-to-br from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/35 scale-110'
                        : isDone
                        ? 'border-cyan-500/40 bg-cyan-950/70 text-cyan-300'
                        : 'border-white/15 bg-[#0A1124] text-slate-400 group-hover:border-cyan-500/40 group-hover:text-white'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <span
                    className={`mt-2.5 text-[11px] font-semibold text-center leading-tight line-clamp-2 ${
                      isCurrent ? 'text-cyan-300 font-bold' : 'text-slate-400'
                    }`}
                  >
                    {stage.step}. {stage.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Stage Details Strip */}
          <div className="mt-2 rounded-2xl border border-cyan-500/20 bg-[#050816]/85 p-5 flex items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-cyan-500/15 border border-cyan-400/30 text-cyan-300 font-black">
                {current.step}
              </div>
              <div>
                <div className="flex items-center gap-2.5">
                  <h3 className="text-base font-bold text-white">{current.title}</h3>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold border ${
                      current.scope === 'Module Active'
                        ? 'border-emerald-400/30 bg-emerald-500/10 text-emerald-300'
                        : 'border-purple-400/30 bg-purple-500/10 text-purple-200'
                    }`}
                  >
                    {current.scope}
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-300">{current.detail}</p>
              </div>
            </div>
            <span className="text-[11px] font-mono text-slate-500 shrink-0">
              Stage {current.step} / {STAGES.length}
            </span>
          </div>
        </div>

        {/* Mobile / Tablet Vertical Timeline */}
        <div className="lg:hidden space-y-3">
          {STAGES.map((stage, idx) => {
            const Icon = stage.icon;
            const isCurrent = idx === activeStep;
            return (
              <button
                key={stage.step}
                type="button"
                onClick={() => {
                  setActiveStep(idx);
                  setIsPlaying(false);
                }}
                className={`w-full flex items-start gap-3.5 rounded-2xl border p-4 text-left transition-all ${
                  isCurrent
                    ? 'border-cyan-400/60 bg-cyan-500/10'
                    : 'border-white/10 bg-[#080F24]/80'
                }`}
              >
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${
                    isCurrent
                      ? 'border-cyan-300 bg-cyan-500 text-white'
                      : 'border-white/10 bg-white/5 text-slate-400'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold text-white">
                      {stage.step}. {stage.title}
                    </span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                        stage.scope === 'Module Active'
                          ? 'bg-emerald-500/15 text-emerald-300'
                          : 'bg-purple-500/15 text-purple-200'
                      }`}
                    >
                      {stage.scope}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-400 leading-relaxed">{stage.detail}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
