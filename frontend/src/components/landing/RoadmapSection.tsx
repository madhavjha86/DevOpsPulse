import React from 'react';
import { CheckCircle2, Clock } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

const AVAILABLE_INTEGRATIONS = [
  'GitHub repository management & webhook sync',
  'Docker container monitoring & lifecycle actions',
  'Kubernetes cluster, pod visibility & replica scaling',
  'AWS Cost Explorer integration & spend tracking',
  'AI Copilot, Root Cause Analysis & PR Code Intelligence',
  'Incident management with human-approved remediation proposals',
  'Prometheus /metrics instrumentation, Grafana & uptime monitors',
  'Developer analytics (DORA metrics & team productivity)',
];

const IN_DEVELOPMENT_PLANNED = [
  'Real autonomous multi-cloud pipeline execution',
  'Automatic AWS infrastructure provisioning via live Terraform runs',
  'Zero-touch end-to-end cloud deployment from Git push',
  'Advanced closed-loop self-healing recovery',
  'Automated canary metric-triggered deployment rollback',
  'Budget-aware automatic compute scaling policies',
  'Cross-region automated disaster recovery failover',
];

export const RoadmapSection: React.FC = () => {
  return (
    <section id="roadmap" className="py-20 sm:py-24 relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="max-w-3xl mx-auto text-center mb-14">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#7C3AED]">
              Transparent Engineering Scope
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Platform Roadmap &amp; Current Capabilities
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              Verified directly against the DevOpsPulse repository so teams know what is operational today and which autonomous loops remain under development.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ScrollReveal>
            <div className="glass-dark-card rounded-3xl p-6 sm:p-7 h-full border border-emerald-200">
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-slate-100 mb-5">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                  <h3 className="text-lg font-extrabold text-slate-900">Available Integrations</h3>
                </div>
                <span className="rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                  Implemented
                </span>
              </div>

              <ul className="space-y-3">
                {AVAILABLE_INTEGRATIONS.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-xs sm:text-sm text-slate-700">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>

          <ScrollReveal delayMs={100}>
            <div className="glass-dark-card rounded-3xl p-6 sm:p-7 h-full border border-purple-200">
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-slate-100 mb-5">
                <div className="flex items-center gap-2.5">
                  <Clock className="h-5 w-5 text-[#7C3AED]" />
                  <h3 className="text-lg font-extrabold text-slate-900">In Development / Planned</h3>
                </div>
                <span className="rounded-full bg-[#EDE9FE] border border-purple-200 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#7C3AED]">
                  Roadmap
                </span>
              </div>

              <ul className="space-y-3">
                {IN_DEVELOPMENT_PLANNED.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-xs sm:text-sm text-slate-700">
                    <Clock className="h-4 w-4 text-[#7C3AED] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
