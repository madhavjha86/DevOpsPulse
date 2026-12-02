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
    accent: 'bg-slate-100 border-slate-300 text-slate-700',
    detail: 'Commit & Pull Request events trigger workflow synchronization.',
  },
  {
    id: 'devopspulse',
    label: 'DevOpsPulse',
    sublabel: 'Control Plane',
    status: 'Orchestrator',
    icon: Cpu,
    accent: 'bg-[#EDE9FE] border-purple-300 text-[#7C3AED]',
    detail: 'Analyzes repository metadata, tenant RBAC policies, and target environment.',
  },
  {
    id: 'cicd',
    label: 'CI/CD',
    sublabel: 'PulseCI Engine',
    status: 'Build & Scan',
    icon: Workflow,
    accent: 'bg-indigo-50 border-indigo-200 text-indigo-600',
    detail: 'Runs automated tests, vulnerability scans, and SBOM generation.',
  },
  {
    id: 'docker',
    label: 'Docker',
    sublabel: 'Container Image',
    status: 'Image Packaging',
    icon: Box,
    accent: 'bg-sky-50 border-sky-200 text-sky-600',
    detail: 'Packages application artifacts into versioned OCI container images.',
  },
  {
    id: 'aws',
    label: 'AWS',
    sublabel: 'Cloud & FinOps',
    status: 'Infra & Cost',
    icon: Cloud,
    accent: 'bg-amber-50 border-amber-200 text-amber-700',
    detail: 'Targets cloud compute, Terraform provisioning roadmap, and Cost Explorer tracking.',
  },
  {
    id: 'k8s',
    label: 'Kubernetes',
    sublabel: 'Cluster Rollout',
    status: 'Pod Scaling',
    icon: Layers,
    accent: 'bg-blue-50 border-blue-200 text-blue-600',
    detail: 'Coordinates cluster deployments, pod visibility, and replica controls.',
  },
  {
    id: 'monitoring',
    label: 'Monitoring',
    sublabel: 'Observability Hub',
    status: 'Telemetry Active',
    icon: Activity,
    accent: 'bg-emerald-50 border-emerald-200 text-emerald-700',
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
    <div className="relative rounded-3xl border border-slate-200 bg-white/95 p-5 sm:p-6 shadow-xl shadow-purple-500/10 backdrop-blur-md">
      {/* Header strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#7C3AED] animate-ping" />
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#7C3AED]">
            Target Automation Workflow
          </span>
        </div>
        <span className="rounded-full border border-purple-200 bg-[#EDE9FE] px-2.5 py-0.5 text-[10px] font-bold text-[#7C3AED]">
          Architectural Blueprint
        </span>
      </div>

      {/* Interactive Pipeline Diagram */}
      <div className="mt-5 relative">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 relative z-10">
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
                    ? 'border-[#7C3AED] bg-[#F5F3FF] shadow-md shadow-purple-500/10 scale-[1.01]'
                    : 'border-slate-200 bg-slate-50/70 hover:border-purple-200 hover:bg-white'
                } ${idx === NODES.length - 1 ? 'sm:col-span-2' : ''}`}
              >
                <div
                  className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${node.accent}`}
                >
                  <Icon className="h-4 w-4" />
                  {isActive && (
                    <span className="absolute -inset-1 rounded-xl border border-purple-400/60 animate-pulse" />
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-slate-900 truncate">
                      {idx + 1}. {node.label}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 text-[10px] font-mono px-1.5 py-0.5 rounded ${
                        isActive
                          ? 'bg-[#EDE9FE] text-[#7C3AED] font-bold'
                          : 'bg-white text-slate-500 border border-slate-200'
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          isActive ? 'bg-[#7C3AED]' : 'bg-slate-400'
                        }`}
                      />
                      {node.status}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-500 truncate mt-0.5">
                    {node.sublabel}
                  </div>
                </div>

                {idx < NODES.length - 1 && (
                  <span
                    aria-hidden="true"
                    className={`hidden sm:inline-block text-[10px] font-mono ${
                      isActive ? 'text-[#7C3AED] animate-pulse' : 'text-slate-400'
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
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3">
          <div className="flex items-center justify-between text-[10px] font-mono text-slate-500 mb-2">
            <span>DATA PACKET FLOW</span>
            <span className="text-[#7C3AED] font-bold">
              Active Stage: {activeNode.label} ({activeIndex + 1}/{NODES.length})
            </span>
          </div>

          <svg viewBox="0 0 600 28" className="w-full h-7 overflow-visible" aria-hidden="true">
            <defs>
              <linearGradient id="packetTrackGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#7C3AED" />
                <stop offset="50%" stopColor="#4F46E5" />
                <stop offset="100%" stopColor="#3B82F6" />
              </linearGradient>
            </defs>
            <line
              x1="12"
              y1="14"
              x2="588"
              y2="14"
              stroke="#E2E8F0"
              strokeWidth="2.5"
            />
            <line
              x1="12"
              y1="14"
              x2="588"
              y2="14"
              stroke="url(#packetTrackGrad)"
              strokeWidth="2.5"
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
                  fill={isCurr ? '#7C3AED' : '#6366F1'}
                  stroke="#FFFFFF"
                  strokeWidth="2"
                />
              );
            })}
            <circle
              cx={12 + (576 / (NODES.length - 1)) * activeIndex}
              cy="14"
              r="9.5"
              fill="rgba(124, 58, 237, 0.2)"
            />
          </svg>

          <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
            <strong className="text-[#7C3AED]">{activeNode.label}:</strong> {activeNode.detail}
          </p>
        </div>
      </div>
    </div>
  );
};
