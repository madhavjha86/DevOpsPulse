import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  BarChart2,
  Box,
  Compass,
  DollarSign,
  GitBranch,
  Layers,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

interface FeatureModule {
  id: string;
  title: string;
  description: string;
  route: string;
  status: 'Available' | 'Partial + Roadmap';
  icon: React.ComponentType<{ className?: string }>;
  accent: string;
  spanClass: string;
  details: string[];
  visualType: 'bars' | 'spark' | 'cost' | 'pulse' | 'nodes' | 'grid' | 'chat';
}

const FEATURES: FeatureModule[] = [
  {
    id: 'cicd',
    title: 'Intelligent CI/CD',
    description: 'GitHub integration, pipeline orchestration, build history and deployment management.',
    route: '/workflows',
    status: 'Available',
    icon: GitBranch,
    accent: 'from-cyan-500/20 to-blue-600/20 text-cyan-300 border-cyan-500/30',
    spanClass: 'lg:col-span-2',
    details: [
      'Sync GitHub Actions workflows and Jenkins servers into one pipeline timeline.',
      'Trigger PulseCI multi-stage runs and inspect step-by-step execution logs.',
      'Track historical deployment records across environments.',
    ],
    visualType: 'bars',
  },
  {
    id: 'observability',
    title: 'AI-Powered Observability',
    description: 'Centralized logs, metrics, traces, infrastructure visibility and AI-assisted troubleshooting.',
    route: '/observability/telemetry',
    status: 'Available',
    icon: Activity,
    accent: 'from-blue-500/20 to-indigo-600/20 text-blue-300 border-blue-500/30',
    spanClass: 'lg:col-span-2',
    details: [
      'Unified log search, distributed traces, service topology, and APM view.',
      'Pre-wired Prometheus /metrics exporter and embedded Grafana dashboard container.',
      'Pair telemetry anomalies directly with AI Root Cause Analysis.',
    ],
    visualType: 'spark',
  },
  {
    id: 'finops',
    title: 'FinOps Cost Optimizer',
    description: 'Cloud cost analysis, spending forecasts, budget management and resource optimization recommendations.',
    route: '/infrastructure/cost',
    status: 'Available',
    icon: DollarSign,
    accent: 'from-emerald-500/20 to-teal-600/20 text-emerald-300 border-emerald-500/30',
    spanClass: 'lg:col-span-2',
    details: [
      'AWS Cost Explorer integration gated strictly by connected cloud credentials.',
      'Budget threshold tracking, cost spike alerts, and idle resource identification.',
      'Transparent separation between verified billing data and illustrative forecasts.',
    ],
    visualType: 'cost',
  },
  {
    id: 'reliability',
    title: 'Cloud Reliability',
    description: 'Infrastructure health monitoring, incident management, recovery workflows and reliability analytics.',
    route: '/uptime',
    status: 'Partial + Roadmap',
    icon: Compass,
    accent: 'from-purple-500/20 to-fuchsia-600/20 text-purple-300 border-purple-500/30',
    spanClass: 'lg:col-span-1',
    details: [
      'Endpoint uptime probing, SLO error budget views, and on-call alert rules.',
      'Incident lifecycle tracking with team assignment and post-mortem drafts.',
      'Human-approved remediation proposals with automated self-healing on roadmap.',
    ],
    visualType: 'pulse',
  },
  {
    id: 'docker',
    title: 'Docker Management',
    description: 'Container monitoring, logs, resource utilization and lifecycle management.',
    route: '/infrastructure/docker',
    status: 'Available',
    icon: Box,
    accent: 'from-sky-500/20 to-cyan-600/20 text-sky-300 border-sky-500/30',
    spanClass: 'lg:col-span-1',
    details: [
      'Inspect Docker host containers, images, CPU/memory metrics, and live stdout logs.',
      'Execute container start, stop, and restart actions from the control plane.',
    ],
    visualType: 'grid',
  },
  {
    id: 'k8s',
    title: 'Kubernetes Management',
    description: 'Cluster visibility, node monitoring, pod status, deployment management and scaling controls.',
    route: '/infrastructure/kubernetes',
    status: 'Available',
    icon: Layers,
    accent: 'from-indigo-500/20 to-blue-600/20 text-indigo-300 border-indigo-500/30',
    spanClass: 'lg:col-span-2',
    details: [
      'Monitor cluster nodes, namespace pod health, and live pod logs.',
      'Adjust deployment replica counts and combine with GitOps Canary splits.',
    ],
    visualType: 'nodes',
  },
  {
    id: 'iac',
    title: 'Infrastructure as Code',
    description: 'Terraform configuration generation and infrastructure provisioning workflows.',
    route: '/infrastructure/canvas',
    status: 'Partial + Roadmap',
    icon: Layers,
    accent: 'from-violet-500/20 to-purple-600/20 text-violet-300 border-violet-500/30',
    spanClass: 'lg:col-span-1',
    details: [
      'Visual Cloud Canvas topology editor that generates Terraform HCL definitions.',
      'Developer Portal workspace plan/apply & drift tracking workflows.',
      'Live unattended multi-region AWS provisioning is on the planned roadmap.',
    ],
    visualType: 'nodes',
  },
  {
    id: 'security',
    title: 'Security & Governance',
    description: 'Security findings, SBOM reporting, role-based access control and audit logging.',
    route: '/security',
    status: 'Available',
    icon: ShieldCheck,
    accent: 'from-rose-500/20 to-orange-600/20 text-rose-300 border-rose-500/30',
    spanClass: 'lg:col-span-1',
    details: [
      'SAST/dependency findings, CycloneDX & SPDX 2.3 SBOM generation & export.',
      '6-role organization RBAC matrix, encrypted Secrets Vault, and audit trails.',
    ],
    visualType: 'grid',
  },
  {
    id: 'copilot',
    title: 'AI DevOps Copilot',
    description: 'Conversational assistance for troubleshooting, infrastructure queries and operational recommendations.',
    route: '/ai/copilot',
    status: 'Available',
    icon: Sparkles,
    accent: 'from-cyan-500/20 to-purple-600/20 text-cyan-300 border-cyan-500/30',
    spanClass: 'lg:col-span-2',
    details: [
      'Context-aware conversational assistant for logs, CI failures, and K8s debugging.',
      'Companion AI Code Reviewer (PR risk scoring) and AI Token Governance quotas.',
    ],
    visualType: 'chat',
  },
  {
    id: 'dr',
    title: 'Disaster Recovery',
    description: 'Backup management, recovery planning and reliability workflows.',
    route: '/disaster-recovery',
    status: 'Partial + Roadmap',
    icon: RefreshCw,
    accent: 'from-amber-500/20 to-orange-600/20 text-amber-300 border-amber-500/30',
    spanClass: 'lg:col-span-1',
    details: [
      'Snapshot/backup management, simulated DR drills, and RPO/RTO tracking.',
      'Platform API key lifecycle and revocation governance.',
    ],
    visualType: 'pulse',
  },
  {
    id: 'analytics',
    title: 'Developer Analytics',
    description: 'DORA metrics, developer productivity, deployment frequency and incident analytics.',
    route: '/dora',
    status: 'Available',
    icon: BarChart2,
    accent: 'from-teal-500/20 to-emerald-600/20 text-teal-300 border-teal-500/30',
    spanClass: 'lg:col-span-1',
    details: [
      'Tracks Deployment Frequency, Lead Time, Change Failure Rate, and MTTR.',
      'Engineering team velocity and PR review throughput insights.',
    ],
    visualType: 'bars',
  },
];

const MiniVisual: React.FC<{ type: FeatureModule['visualType'] }> = ({ type }) => {
  if (type === 'bars') {
    const heights = [45, 72, 58, 88, 64, 92, 76];
    return (
      <div className="flex items-end gap-1.5 h-10 pt-2">
        {heights.map((h, i) => (
          <div
            key={i}
            style={{ height: `${h}%` }}
            className="flex-1 rounded-t bg-gradient-to-t from-cyan-500/30 to-cyan-400/80 group-hover:from-blue-500/50 group-hover:to-cyan-300 transition-all duration-300"
          />
        ))}
      </div>
    );
  }
  if (type === 'spark') {
    return (
      <svg viewBox="0 0 180 38" className="w-full h-10" aria-hidden="true">
        <path
          d="M2 30 Q 24 26, 40 16 T 82 22 T 124 10 T 178 14"
          fill="none"
          stroke="#22D3EE"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <circle cx="124" cy="10" r="3" fill="#A78BFA" />
      </svg>
    );
  }
  if (type === 'cost') {
    return (
      <div className="space-y-1.5 pt-2">
        <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
          <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400" />
        </div>
        <div className="flex justify-between text-[10px] font-mono text-slate-400">
          <span>Demo Budget Util</span>
          <span className="text-emerald-300">Tracked</span>
        </div>
      </div>
    );
  }
  if (type === 'nodes') {
    return (
      <div className="flex items-center justify-between gap-2 pt-2">
        {['node-1', 'node-2', 'node-3'].map((n) => (
          <div
            key={n}
            className="flex-1 rounded-lg border border-blue-400/30 bg-blue-500/10 py-1.5 text-center text-[10px] font-mono text-blue-200"
          >
            {n}
          </div>
        ))}
      </div>
    );
  }
  if (type === 'chat') {
    return (
      <div className="space-y-1.5 pt-1 text-[10px] font-mono">
        <div className="rounded-lg bg-white/5 px-2.5 py-1 text-slate-300 truncate">
          &gt; Diagnose elevated pod latency
        </div>
        <div className="rounded-lg bg-cyan-500/10 border border-cyan-500/20 px-2.5 py-1 text-cyan-200 truncate">
          AI: Inspect pool saturation &amp; CPU throttling
        </div>
      </div>
    );
  }
  return (
    <div className="grid grid-cols-4 gap-1.5 pt-2">
      {[0, 1, 2, 3].map((cell) => (
        <div
          key={cell}
          className="h-4 rounded border border-white/10 bg-white/5 group-hover:border-cyan-400/40 transition-colors"
        />
      ))}
    </div>
  );
};

export const FeaturesBento: React.FC = () => {
  const navigate = useNavigate();
  const [selectedFeature, setSelectedFeature] = useState<FeatureModule | null>(null);

  return (
    <section id="features" className="py-20 sm:py-24 relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="max-w-3xl mx-auto text-center mb-14">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-cyan-400">
              Platform Capabilities
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-black text-white tracking-tight">
              Eleven Connected Modules in One Control Plane
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-400 leading-relaxed">
              Built cleanly across software delivery, observability, infrastructure orchestration, security governance, and AI-assisted diagnostics.
            </p>
          </div>
        </ScrollReveal>

        {/* Bento Grid (6-column responsive layout) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
          {FEATURES.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <ScrollReveal key={feature.id} delayMs={idx * 35} className={feature.spanClass}>
                <div className="glass-dark-card group relative flex h-full flex-col justify-between rounded-2xl p-5 hover:border-cyan-400/45 hover:-translate-y-0.5 transition-all duration-300">
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-xl border bg-gradient-to-br ${feature.accent}`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-semibold border ${
                          feature.status === 'Available'
                            ? 'border-emerald-400/30 bg-emerald-500/10 text-emerald-300'
                            : 'border-amber-400/30 bg-amber-500/10 text-amber-200'
                        }`}
                      >
                        {feature.status}
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-white group-hover:text-cyan-200 transition-colors">
                      {feature.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-slate-400 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>

                  {/* Mini Visualization + Learn More */}
                  <div className="mt-4 pt-3 border-t border-white/5 space-y-3">
                    <MiniVisual type={feature.visualType} />

                    <button
                      type="button"
                      onClick={() => setSelectedFeature(feature)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-300 hover:text-cyan-200 transition-colors"
                    >
                      <span>Learn More</span>
                      <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>

      {/* Feature Detail Drawer / Modal */}
      {selectedFeature && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="feature-modal-title"
          onClick={() => setSelectedFeature(null)}
        >
          <div
            className="w-full max-w-lg rounded-3xl border border-cyan-500/30 bg-[#0A1128] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-xl border bg-gradient-to-br ${selectedFeature.accent}`}
                >
                  <selectedFeature.icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 id="feature-modal-title" className="text-lg font-extrabold text-white">
                    {selectedFeature.title}
                  </h3>
                  <span className="text-[11px] font-semibold text-cyan-300">
                    Status: {selectedFeature.status}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedFeature(null)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-4 text-sm text-slate-300 leading-relaxed">
              {selectedFeature.description}
            </p>

            <ul className="mt-4 space-y-2.5 border-t border-white/10 pt-4">
              {selectedFeature.details.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-xs text-slate-300">
                  <span className="mt-1 h-1.5 w-1.5 rounded-full bg-cyan-400 shrink-0" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedFeature(null)}
                className="rounded-xl border border-white/15 px-4 py-2 text-xs font-semibold text-slate-300 hover:bg-white/5"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  const target = selectedFeature.route;
                  setSelectedFeature(null);
                  navigate(target);
                }}
                className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-2 text-xs font-bold text-white hover:brightness-110"
              >
                <span>Open Module Route</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
