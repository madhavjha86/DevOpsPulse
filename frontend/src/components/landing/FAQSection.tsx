import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

const FAQS = [
  {
    q: 'What is DevOpsPulse?',
    a: 'DevOpsPulse is a centralized DevOps, observability, cloud cost intelligence (FinOps), security, and reliability management platform built with React, TypeScript, FastAPI, PostgreSQL, and Redis.',
  },
  {
    q: 'How does DevOpsPulse work?',
    a: 'Teams sign in, organize workspaces using multi-tenant RBAC, connect GitHub repositories, configure monitoring/Docker/Kubernetes or AWS Cost Explorer credentials, and manage pipelines, logs, incidents, and security scans from one control plane.',
  },
  {
    q: 'Which cloud platforms are supported?',
    a: 'AWS Cost Explorer integration and multi-cloud telemetry adapters (AWS, GCP, Azure) are available in the platform, with live spend calculations strictly gated on connected provider credentials.',
  },
  {
    q: 'Can I connect my GitHub repository?',
    a: 'Yes. DevOpsPulse supports GitHub repository importing, synchronization, commits/PR/issues inspection, GitHub OAuth sign-in, and GitHub Actions workflow tracking.',
  },
  {
    q: 'Does DevOpsPulse support Docker and Kubernetes?',
    a: 'Yes. Dedicated Docker Containers and Kubernetes Clusters modules let operators monitor host containers, view pod status and logs, scale deployments, and open an audited in-browser Web Terminal.',
  },
  {
    q: 'How does the AI Copilot work?',
    a: 'The AI Copilot and Root Cause Analysis services correlate repository, telemetry, and pipeline failure context using configured LLM providers (with built-in fallback diagnostics) to suggest investigation steps and reviewable remediation proposals.',
  },
  {
    q: 'What is FinOps?',
    a: 'FinOps (Cloud Financial Operations) helps engineering and finance teams track cloud expenses, set monthly budgets, identify idle resources, and reduce waste while maintaining application reliability.',
  },
  {
    q: 'Is DevOpsPulse fully autonomous?',
    a: 'No. Core CI/CD, observability, container/cluster management, security, and AWS cost analysis modules are operational today, while zero-touch multi-cloud provisioning, self-healing, and automatic rollback remain part of the planned roadmap.',
  },
  {
    q: 'How are cloud credentials protected?',
    a: 'Sensitive tokens and credentials are managed through encrypted storage in the Zero-Trust Secrets Vault, isolated by organization context, and protected by JWT authentication and role-based access control.',
  },
  {
    q: 'Can I deploy applications automatically?',
    a: 'DevOpsPulse provides PulseCI pipelines, deployment history tracking, GitOps Canary configuration, and Terraform Cloud Canvas generation today; fully unattended Git-push-to-AWS production deployment is currently on the planned roadmap.',
  },
];

export const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 sm:py-24 border-t border-slate-200/80 bg-white/75 backdrop-blur-sm">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-12">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#7C3AED]">
              Platform Questions
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Frequently Asked Questions
            </h2>
          </div>
        </ScrollReveal>

        <div className="space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <ScrollReveal key={item.q} delayMs={idx * 25}>
                <div className="glass-dark-card rounded-2xl overflow-hidden transition-colors hover:border-purple-300">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <div className="flex items-center gap-3">
                      <HelpCircle className="h-4 w-4 text-[#7C3AED] shrink-0" />
                      <span className="text-sm font-bold text-slate-900">{item.q}</span>
                    </div>
                    <ChevronDown
                      className={`h-4 w-4 text-slate-400 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#7C3AED]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-slate-100 px-5 pb-4 pt-3 text-xs sm:text-sm text-slate-600 leading-relaxed pl-12 bg-slate-50/50">
                      {item.a}
                    </div>
                  )}
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
