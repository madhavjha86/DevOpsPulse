import React from 'react';
import {
  Building2,
  CloudCog,
  FileSearch,
  KeyRound,
  Lock,
  Shield,
  Sliders,
  Users,
} from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

const SECURITY_CONTROLS = [
  {
    title: 'Authentication',
    desc: 'JWT access and refresh token authentication paired with bcrypt password hashing and optional GitHub OAuth sign-in.',
    icon: KeyRound,
  },
  {
    title: 'Role-Based Access Control',
    desc: 'Multi-tenant 6-role RBAC permission model governing workspace resources across Owners, Admins, SREs, Developers, and Viewers.',
    icon: Users,
  },
  {
    title: 'Credential Protection',
    desc: 'Zero-Trust Secrets Vault with encrypted secret storage, reveal controls, leak scanning, and Kubernetes secret synchronization.',
    icon: Lock,
  },
  {
    title: 'API Security',
    desc: 'FastAPI schema validation, SlowAPI endpoint rate limiting, structured exception handlers, and configurable CORS policies.',
    icon: Shield,
  },
  {
    title: 'Audit Logging',
    desc: 'Chronological audit records capturing organization activity and Web Terminal command executions per user and session.',
    icon: FileSearch,
  },
  {
    title: 'Organization Isolation',
    desc: 'Tenant-scoped API requests enforced via active organization headers so workspace data stays cleanly separated.',
    icon: Building2,
  },
  {
    title: 'Secure Cloud Connectivity',
    desc: 'Dedicated AWS/cloud credential configuration endpoints designed for scoped least-privilege access.',
    icon: CloudCog,
  },
  {
    title: 'Controlled Automation',
    desc: 'Terminal safety guardrails block destructive patterns (`rm -rf /`, fork bombs), and AI remediation proposals require human approval.',
    icon: Sliders,
  },
];

export const SecuritySection: React.FC = () => {
  return (
    <section id="security" className="py-20 sm:py-24 border-y border-slate-200/80 bg-white/75 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="max-w-3xl mx-auto text-center mb-14">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#7C3AED]">
              Platform Security Controls
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Security at Every Layer.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              Practical application-level safeguards built into DevOpsPulse authentication, multi-tenant APIs, secret management, and audited remote execution.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {SECURITY_CONTROLS.map((ctrl, idx) => {
            const Icon = ctrl.icon;
            return (
              <ScrollReveal key={ctrl.title} delayMs={idx * 35}>
                <div className="glass-dark-card rounded-2xl p-5 h-full hover:border-purple-300 transition-colors">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EDE9FE] border border-purple-200 text-[#7C3AED] mb-3">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-sm font-bold text-slate-900">{ctrl.title}</h3>
                  <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">{ctrl.desc}</p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
