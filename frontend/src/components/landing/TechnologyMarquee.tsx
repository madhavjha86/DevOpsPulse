import React from 'react';
import {
  Activity,
  BarChart3,
  Box,
  Cloud,
  Code2,
  Cpu,
  Database,
  Flame,
  GitBranch,
  Layers,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

interface TechItem {
  name: string;
  category: string;
  color: string;
  icon: React.ComponentType<{ className?: string }>;
}

const TECHNOLOGIES: TechItem[] = [
  { name: 'GitHub', category: 'SCM & Actions', color: 'text-slate-100', icon: GitBranch },
  { name: 'Docker', category: 'Containers', color: 'text-sky-400', icon: Box },
  { name: 'Kubernetes', category: 'Orchestration', color: 'text-blue-400', icon: Layers },
  { name: 'AWS', category: 'Cloud & Cost API', color: 'text-amber-400', icon: Cloud },
  { name: 'Prometheus', category: 'Metrics Engine', color: 'text-orange-400', icon: Flame },
  { name: 'Grafana', category: 'Dashboards', color: 'text-orange-300', icon: BarChart3 },
  { name: 'Terraform', category: 'IaC Workflows', color: 'text-purple-400', icon: Cpu },
  { name: 'SonarCloud', category: 'Code Quality', color: 'text-cyan-400', icon: ShieldCheck },
  { name: 'Python', category: 'Backend Core', color: 'text-yellow-300', icon: Code2 },
  { name: 'FastAPI', category: 'Async API', color: 'text-emerald-400', icon: Zap },
  { name: 'PostgreSQL', category: 'Relational DB', color: 'text-indigo-300', icon: Database },
  { name: 'Redis', category: 'Cache & Queue', color: 'text-rose-400', icon: Activity },
];

export const TechnologyMarquee: React.FC = () => {
  return (
    <section id="integrations" className="relative py-14 border-y border-white/10 bg-[#060B1A]/75 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-8">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-cyan-400">
              Ecosystem Compatibility
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Built Around the DevOps Ecosystem
            </h2>
            <p className="mt-2 text-xs text-slate-400 max-w-2xl mx-auto">
              Supported tooling, runtime stack, and telemetry adapters integrated inside DevOpsPulse. No official vendor partnership or certification is implied.
            </p>
          </div>
        </ScrollReveal>
      </div>

      {/* Horizontal Marquee Track (Reduced-motion falls back to wrapped grid) */}
      <div className="relative overflow-hidden motion-reduce:hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-[#060B1A] to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-[#060B1A] to-transparent z-10" />

        <div className="flex w-max animate-marquee gap-4 px-4">
          {[...TECHNOLOGIES, ...TECHNOLOGIES].map((tech, index) => {
            const Icon = tech.icon;
            return (
              <div
                key={`${tech.name}-${index}`}
                className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-3 backdrop-blur-md hover:border-cyan-400/40 hover:bg-white/[0.07] transition-all shrink-0"
              >
                <div className={`flex h-9 w-9 items-center justify-center rounded-xl bg-white/5 ${tech.color}`}>
                  <Icon className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white">{tech.name}</div>
                  <div className="text-[10px] text-slate-400">{tech.category}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Static Accessible Grid when prefers-reduced-motion is enabled */}
      <div className="hidden motion-reduce:grid mx-auto max-w-6xl px-4 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
        {TECHNOLOGIES.map((tech) => {
          const Icon = tech.icon;
          return (
            <div
              key={tech.name}
              className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] p-3"
            >
              <Icon className={`h-4 w-4 shrink-0 ${tech.color}`} />
              <div>
                <div className="text-xs font-bold text-white">{tech.name}</div>
                <div className="text-[10px] text-slate-400">{tech.category}</div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
