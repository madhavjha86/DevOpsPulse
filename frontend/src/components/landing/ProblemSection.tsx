import React from 'react';
import {
  AlertOctagon,
  ArrowRight,
  Clock,
  DollarSign,
  Layers,
  SearchCheck,
  ShieldAlert,
  Wrench,
} from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

interface ProblemItem {
  title: string;
  challenge: string;
  solution: string;
  icon: React.ComponentType<{ className?: string }>;
}

const PROBLEMS: ProblemItem[] = [
  {
    title: 'Fragmented DevOps Tools',
    challenge: 'Switching constantly across GitHub, container consoles, Grafana, cost dashboards, and incident trackers slows engineering teams down.',
    solution: 'DevOpsPulse unifies repositories, pipelines, telemetry, security scans, and FinOps views inside one multi-tenant workspace.',
    icon: Layers,
  },
  {
    title: 'Manual Deployment Workflows',
    challenge: 'Hand-written scripts and disconnected release checklists increase deployment friction and human configuration errors.',
    solution: 'PulseCI and GitOps Canary workflows standardize multi-stage pipelines, automated tracking, and structured release logs.',
    icon: Wrench,
  },
  {
    title: 'Unexpected Cloud Expenses',
    challenge: 'Idle compute nodes, unmonitored cloud services, and missing budget thresholds drive surprise monthly cloud bills.',
    solution: 'AWS Cost Explorer integration, budget utilization tracking, anomaly detection, and FinOps recommendations surface waste early.',
    icon: DollarSign,
  },
  {
    title: 'Infrastructure Downtime',
    challenge: 'Silent service degradation and delayed outage detection affect application availability and user trust.',
    solution: 'Synthetic uptime monitors, SLO error-budget tracking, and real-time alerting keep reliability metrics visible continuously.',
    icon: Clock,
  },
  {
    title: 'Complex Troubleshooting',
    challenge: 'Correlating container logs, distributed traces, and failed pipeline outputs manually delays incident resolution.',
    solution: 'AI-assisted Root Cause Analysis and Copilot correlate logs, metrics, and deployment context into clear investigation steps.',
    icon: SearchCheck,
  },
  {
    title: 'Security Vulnerabilities',
    challenge: 'Leaked credentials, outdated dependencies, and inconsistent access controls expose infrastructure to avoidable risk.',
    solution: 'SBOM reporting (CycloneDX/SPDX), vulnerability scanning, encrypted Secrets Vault, and 6-role RBAC enforce strict boundaries.',
    icon: ShieldAlert,
  },
  {
    title: 'Excessive Operational Overhead',
    challenge: 'Platform and development teams spend too much engineering time maintaining glue scripts instead of shipping features.',
    solution: 'Self-service Developer Portal IaC templates, Web Terminal auditing, and policy-based automation streamline daily operations.',
    icon: AlertOctagon,
  },
];

export const ProblemSection: React.FC = () => {
  return (
    <section className="py-20 sm:py-24 relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="max-w-3xl mx-auto text-center mb-14">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#7C3AED]">
              Why Unified Operations Matter
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Modern Infrastructure Shouldn&apos;t Be This Complicated.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              Instead of stitching together separate dashboards, scripts, and alerts, DevOpsPulse connects core engineering workflows under one operational layer.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {PROBLEMS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <ScrollReveal
                key={item.title}
                delayMs={idx * 50}
                className={idx === PROBLEMS.length - 1 ? 'md:col-span-2 lg:col-span-3' : ''}
              >
                <div className="glass-dark-card rounded-2xl p-6 h-full hover:border-purple-300 hover:shadow-lg transition-all duration-300 group">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-50 border border-rose-200 text-rose-600 group-hover:scale-105 transition-transform">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-base font-bold text-slate-900">{item.title}</h3>
                  </div>

                  <div className="space-y-3 text-xs leading-relaxed">
                    <div className="rounded-xl border border-rose-200/80 bg-rose-50/70 p-3 text-slate-700">
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-rose-600 mb-1">
                        Operational Friction
                      </span>
                      {item.challenge}
                    </div>

                    <div className="flex justify-center text-[#7C3AED]" aria-hidden="true">
                      <ArrowRight className="h-3.5 w-3.5 rotate-90" />
                    </div>

                    <div className="rounded-xl border border-purple-200/80 bg-[#F5F3FF] p-3 text-slate-700">
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-[#7C3AED] mb-1">
                        How DevOpsPulse Addresses It
                      </span>
                      {item.solution}
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
