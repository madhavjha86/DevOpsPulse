import React, { useEffect, useState } from 'react';
import {
  Activity,
  Box,
  Cloud,
  Cpu,
  GitBranch,
  Layers,
  Workflow,
} from 'lucide-react';

interface InfraNode {
  id: string;
  label: string;
  sublabel: string;
  status: string;
  icon: React.ComponentType<{ className?: string }>;
  accent: string;
  detail: string;
}

const NODES: InfraNode[] = [
  {
    id: 'github',
    label: 'GitHub',
    sublabel: 'Git Push Event',
    status: 'Webhook Ready',
    icon: GitBranch,
    accent: 'from-slate-600 to-slate-800 border-slate-500/40 text-slate-200',
    detail: 'Commit & Pull Request events trigger workflow synchronization.',
  },
  {
    id: 'devopspulse',
    label: 'DevOpsPulse',
    sublabel: 'Control Plane',
    status: 'Orchestrator',
    icon: Cpu,
    accent: 'from-cyan-500/30 to-blue-600/30 border-cyan-400/50 text-cyan-300',
    detail: 'Analyzes repository metadata, tenant RBAC policies, and target environment.',
  },
  {
    id: 'cicd',
    label: 'CI/CD',
    sublabel: 'PulseCI Engine',
    status: 'Build & Scan',
    icon: Workflow,
    accent: 'from-purple-500/25 to-indigo-600/25 border-purple-400/40 text-purple-300',
    detail: 'Runs automated tests, vulnerability scans, and SBOM generation.',
  },
  {
    id: 'docker',
    label: 'Docker',
    sublabel: 'Container Image',
    status: 'Image Packaging',
    icon: Box,
    accent: 'from-sky-500/25 to-cyan-600/25 border-sky-400/40 text-sky-300',
    detail: 'Packages application artifacts into versioned OCI container images.',
  },
  {
    id: 'aws',
    label: 'AWS',
    sublabel: 'Cloud & FinOps',
    status: 'Infra & Cost',
    icon: Cloud,
    accent: 'from-amber-500/20 to-orange-600/20 border-amber-400/40 text-amber-300',
    detail: 'Targets cloud compute, Terraform provisioning roadmap, and Cost Explorer tracking.',
  },
  {
    id: 'k8s',
    label: 'Kubernetes',
    sublabel: 'Cluster Rollout',
    status: 'Pod Scaling',
    icon: Layers,
    accent: 'from-blue-500/25 to-indigo-600/25 border-blue-400/40 text-blue-300',
    detail: 'Coordinates cluster deployments, pod visibility, and replica controls.',
  },
  {
    id: 'monitoring',
    label: 'Monitoring',
    sublabel: 'Observability Hub',
    status: 'Telemetry Active',
    icon: Activity,
    accent: 'from-emerald-500/25 to-teal-600/25 border-emerald-400/40 text-emerald-300',
    detail: 'Collects Prometheus metrics, Grafana dashboards, logs, and AI RCA alerts.',
  },
];

export const InfrastructureAnimation: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % NODES.length);
    }, 1800);
    return () => clearInterval(timer);
  }, []);

  const activeNode = NODES[activeIndex];

  return (
    <div className="relative rounded-3xl border border-cyan-500/20 bg-[#080F24]/90 p-5 sm:p-6 shadow-2xl shadow-cyan-950/40 backdrop-blur-xl">
      {/* Header strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/10">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-cyan-400 animate-ping" />
          <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-300">
            Target Automation Workflow
          </span>
        </div>
        <span className="rounded-full border border-purple-400/30 bg-purple-500/10 px-2.5 py-0.5 text-[10px] font-semibold text-purple-200">
          Architectural Blueprint
        </span>
      </div>

      {/* Interactive Pipeline Diagram */}
      <div className="mt-5 relative">
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-2 gap-3 relative z-10">
          {NODES.map((node, idx) => {
            const Icon = node.icon;
            const isActive = idx === activeIndex;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`group relative flex items-center gap-3 rounded-2xl border p-3 text-left transition-all duration-300 ${
                  isActive
                    ? 'border-cyan-400/70 bg-gradient-to-r from-cyan-500/15 via-blue-600/15 to-purple-600/10 shadow-lg shadow-cyan-500/15 scale-[1.01]'
                    : 'border-white/10 bg-white/[0.03] hover:border-cyan-500/30 hover:bg-white/[0.06]'
                } ${idx === NODES.length - 1 ? 'sm:col-span-2' : ''}`}
              >
                {/* Step index & animated packet pulse */}
                <div
                  className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border bg-gradient-to-br ${node.accent}`}
                >
                  <Icon className="h-4 w-4" />
                  {isActive && (
                    <span className="absolute -inset-1 rounded-xl border border-cyan-400/60 animate-pulse" />
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-white truncate">
                      {idx + 1}. {node.label}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 text-[10px] font-mono px-1.5 py-0.5 rounded ${
                        isActive
                          ? 'bg-cyan-500/20 text-cyan-300'
                          : 'bg-white/5 text-slate-400'
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          isActive ? 'bg-cyan-400' : 'bg-slate-500'
                        }`}
                      />
                      {node.status}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-400 truncate mt-0.5">
                    {node.sublabel}
                  </div>
                </div>

                {/* Flow direction pill on active node */}
                {idx < NODES.length - 1 && (
                  <span
                    aria-hidden="true"
                    className={`hidden sm:inline-block text-[10px] font-mono ${
                      isActive ? 'text-cyan-300 animate-pulse' : 'text-slate-600'
                    }`}
                  >
                    &rarr;
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* SVG Animated Packet Connection Ribbon */}
        <div className="mt-4 rounded-xl border border-white/10 bg-[#050816]/80 p-3">
          <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 mb-2">
            <span>DATA PACKET FLOW</span>
            <span className="text-cyan-300">
              Active Stage: {activeNode.label} ({activeIndex + 1}/{NODES.length})
            </span>
          </div>

          <svg viewBox="0 0 600 28" className="w-full h-7 overflow-visible" aria-hidden="true">
            <defs>
              <linearGradient id="packetTrackGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#06B6D4" />
                <stop offset="50%" stopColor="#3B82F6" />
                <stop offset="100%" stopColor="#8B5CF6" />
              </linearGradient>
            </defs>
            <line
              x1="12"
              y1="14"
              x2="588"
              y2="14"
              stroke="rgba(148, 163, 184, 0.25)"
              strokeWidth="2"
            />
            <line
              x1="12"
              y1="14"
              x2="588"
              y2="14"
              stroke="url(#packetTrackGrad)"
              strokeWidth="2"
              className="animate-dash-flow"
            />
            {NODES.map((n, i) => {
              const cx = 12 + (576 / (NODES.length - 1)) * i;
              const isCurr = i === activeIndex;
              return (
                <circle
                  key={n.id}
                  cx={cx}
                  cy="14"
                  r={isCurr ? 6 : 3.5}
                  fill={isCurr ? '#22D3EE' : '#3B82F6'}
                  stroke="#050816"
                  strokeWidth="2"
                />
              );
            })}
            {/* Highlight packet dot synced to active node */}
            <circle
              cx={12 + (576 / (NODES.length - 1)) * activeIndex}
              cy="14"
              r="9"
              fill="rgba(34, 211, 238, 0.22)"
            />
          </svg>

          <p className="mt-1.5 text-xs text-slate-300 leading-relaxed">
            <strong className="text-cyan-300">{activeNode.label}:</strong> {activeNode.detail}
          </p>
        </div>
      </div>
    </div>
  );
};
