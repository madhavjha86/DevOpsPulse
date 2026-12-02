import React from 'react';
import {
  Building,
  Cloud,
  Code2,
  Compass,
  Cpu,
  GitBranch,
  Layers,
  ServerCog,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

const SOLUTIONS = [
  {
    role: 'Software Developers',
    benefit: 'Focus on coding while tracking repository builds, pull request intelligence, DORA metrics, and Golden Path IaC templates from one portal.',
    icon: Code2,
  },
  {
    role: 'DevOps Engineers',
    benefit: 'Orchestrate PulseCI pipelines, GitHub Actions, Jenkins sync, Docker hosts, and Kubernetes rollouts without juggling disjointed CLI tabs.',
    icon: GitBranch,
  },
  {
    role: 'Cloud Engineers',
    benefit: 'Design Terraform architectures on Cloud Canvas, track multi-cloud telemetry, and monitor AWS Cost Explorer spending trends.',
    icon: Cloud,
  },
  {
    role: 'Site Reliability Engineers',
    benefit: 'Monitor synthetic endpoint uptime, SLO burn rates, structured logs, Prometheus/Grafana metrics, and AI-assisted incident post-mortems.',
    icon: Compass,
  },
  {
    role: 'Startups',
    benefit: 'Adopt an integrated open-source operational stack early without assembling dozens of expensive single-purpose SaaS tools.',
    icon: Sparkles,
  },
  {
    role: 'Software Development Teams',
    benefit: 'Share unified visibility across deployments, incidents, engineering velocity analytics, and multi-tenant organization workspaces.',
    icon: Users,
  },
  {
    role: 'IT Administrators',
    benefit: 'Enforce 6-role RBAC permissions, encrypted credential storage in Secrets Vault, and auditable Web Terminal access.',
    icon: ServerCog,
  },
];

const VALUE_PROPS = [
  { title: 'Centralized DevOps Management', desc: 'Bring repositories, pipelines, runtime monitoring, and cost tracking into one interface.', icon: Layers },
  { title: 'Integrated Delivery & Telemetry', desc: 'Link commits and pipeline runs directly to container metrics and incident timelines.', icon: GitBranch },
  { title: 'AI-Assisted Operational Intelligence', desc: 'Use conversational diagnostics and Root Cause Analysis to speed up log investigation.', icon: Cpu },
  { title: 'Cloud Cost Visibility', desc: 'Monitor connected AWS Cost Explorer data alongside budget alerts and waste checks.', icon: Building },
  { title: 'Customizable Automation Policies', desc: 'Configure human-approved remediation rules and role-scoped workflows.', icon: ShieldCheck },
  { title: 'Infrastructure Reliability & Dev UX', desc: 'Combine SLO health monitoring, Web Terminal auditing, and developer self-service.', icon: Compass },
];

export const SolutionsSection: React.FC = () => {
  return (
    <section id="solutions" className="py-20 sm:py-24 relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Solutions by Role */}
        <div>
          <ScrollReveal>
            <div className="max-w-3xl mx-auto text-center mb-12">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-cyan-400">
                Built For Engineering Roles
              </span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-black text-white tracking-tight">
                Tailored Solutions Across Every Team
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-400 leading-relaxed">
                Centralized DevOps visibility empowers individual builders, platform operators, and infrastructure leaders alike.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SOLUTIONS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <ScrollReveal
                  key={item.role}
                  delayMs={idx * 40}
                  className={idx === SOLUTIONS.length - 1 ? 'sm:col-span-2 lg:col-span-2' : ''}
                >
                  <div className="glass-dark-card rounded-2xl p-5 h-full hover:border-cyan-400/40 transition-all">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/15 border border-blue-400/30 text-cyan-300 mb-3">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-sm font-bold text-white">{item.role}</h3>
                    <p className="mt-1.5 text-xs text-slate-400 leading-relaxed">{item.benefit}</p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>

        {/* Why DevOpsPulse */}
        <div id="why-devopspulse" className="rounded-3xl border border-cyan-500/20 bg-gradient-to-br from-[#081028] to-[#050816] p-6 sm:p-10">
          <ScrollReveal>
            <div className="max-w-3xl mx-auto text-center mb-10">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-purple-300">
                Architectural Approach
              </span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-black text-white tracking-tight">
                One Platform. Connected Operations.
              </h2>
              <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                Many established enterprise tools provide overlapping capabilities individually. DevOpsPulse focuses on simplified open-source integration, extensible customization, and a research-oriented automation architecture uniting delivery, observability, and cost awareness.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {VALUE_PROPS.map((prop, idx) => {
              const Icon = prop.icon;
              return (
                <ScrollReveal key={prop.title} delayMs={idx * 35}>
                  <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 h-full">
                    <Icon className="h-5 w-5 text-cyan-400 mb-3" />
                    <h3 className="text-sm font-bold text-white">{prop.title}</h3>
                    <p className="mt-1.5 text-xs text-slate-400 leading-relaxed">{prop.desc}</p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
