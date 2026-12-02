import React, { useState } from 'react';
import { Activity, ExternalLink, X } from 'lucide-react';

type InfoModalType = 'api' | 'contact' | 'privacy' | 'terms' | null;

const MODAL_CONTENT: Record<Exclude<InfoModalType, null>, { title: string; body: string }> = {
  api: {
    title: 'API Documentation (FastAPI OpenAPI)',
    body: 'When running the DevOpsPulse FastAPI backend locally on port 8000, interactive Swagger API documentation is available at http://localhost:8000/docs and ReDoc at http://localhost:8000/redoc. Versioned endpoints are served under /api/v1.',
  },
  contact: {
    title: 'Contact & Project Maintainers',
    body: 'DevOpsPulse is maintained as an open-source engineering platform. For issue reports, feature feedback, or contributions, open a discussion or pull request on the official GitHub repository (github.com/madhavjha86/DevOpsPulse).',
  },
  privacy: {
    title: 'Privacy Overview',
    body: 'DevOpsPulse runs within your self-hosted or local workspace environment. Authentication tokens and tenant data stay scoped to your configured PostgreSQL database and local browser storage.',
  },
  terms: {
    title: 'Project License & Usage Terms',
    body: 'DevOpsPulse is distributed under its repository open-source license. Demonstration metrics shown on this public landing page are illustrative only and do not reflect live customer environments.',
  },
};

export const Footer: React.FC = () => {
  const [modal, setModal] = useState<InfoModalType>(null);

  return (
    <footer className="border-t border-slate-200 bg-white text-slate-600">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-[#7C3AED] to-[#6D28D9] text-white shadow-sm">
                <Activity className="h-5 w-5" />
              </div>
              <div>
                <span className="text-base font-extrabold text-slate-900">DevOpsPulse</span>
                <p className="text-[11px] font-semibold text-[#7C3AED]">From Code to Cloud, Automatically.</p>
              </div>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed max-w-sm">
              DevOpsPulse: Autonomous AI-Powered Observability, FinOps Cost Optimizer &amp; Cloud Reliability Platform.
            </p>
          </div>

          {/* Link Columns */}
          <div className="md:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8 text-xs">
            <div className="space-y-3">
              <h3 className="font-bold uppercase tracking-wider text-slate-900 text-[11px]">Product</h3>
              <ul className="space-y-2">
                <li><a href="#features" className="hover:text-[#7C3AED] transition-colors">Features</a></li>
                <li><a href="#preview" className="hover:text-[#7C3AED] transition-colors">Observability</a></li>
                <li><a href="#finops" className="hover:text-[#7C3AED] transition-colors">FinOps</a></li>
                <li><a href="#how-it-works" className="hover:text-[#7C3AED] transition-colors">CI/CD</a></li>
                <li><a href="#reliability" className="hover:text-[#7C3AED] transition-colors">Infrastructure</a></li>
                <li><a href="#ai-copilot" className="hover:text-[#7C3AED] transition-colors">AI Copilot</a></li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="font-bold uppercase tracking-wider text-slate-900 text-[11px]">Resources</h3>
              <ul className="space-y-2">
                <li>
                  <a
                    href="https://github.com/madhavjha86/DevOpsPulse#readme"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#7C3AED] transition-colors"
                  >
                    <span>Documentation</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/madhavjha86/DevOpsPulse/tree/main/docs/architecture"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#7C3AED] transition-colors"
                  >
                    <span>Architecture</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/madhavjha86/DevOpsPulse"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#7C3AED] transition-colors"
                  >
                    <span>GitHub</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setModal('api')}
                    className="hover:text-[#7C3AED] transition-colors text-left"
                  >
                    API Documentation
                  </button>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="font-bold uppercase tracking-wider text-slate-900 text-[11px]">Company</h3>
              <ul className="space-y-2">
                <li><a href="#why-devopspulse" className="hover:text-[#7C3AED] transition-colors">About DevOpsPulse</a></li>
                <li>
                  <button
                    type="button"
                    onClick={() => setModal('contact')}
                    className="hover:text-[#7C3AED] transition-colors text-left"
                  >
                    Contact
                  </button>
                </li>
                <li><a href="#roadmap" className="hover:text-[#7C3AED] transition-colors">Project Information</a></li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="font-bold uppercase tracking-wider text-slate-900 text-[11px]">Legal</h3>
              <ul className="space-y-2">
                <li>
                  <button
                    type="button"
                    onClick={() => setModal('privacy')}
                    className="hover:text-[#7C3AED] transition-colors text-left"
                  >
                    Privacy
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setModal('terms')}
                    className="hover:text-[#7C3AED] transition-colors text-left"
                  >
                    Terms
                  </button>
                </li>
                <li><a href="#security" className="hover:text-[#7C3AED] transition-colors">Security</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-slate-200 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <span>© 2026 DevOpsPulse. All rights reserved.</span>
          <span>Built with React 18, TypeScript, Tailwind CSS &amp; FastAPI</span>
        </div>
      </div>

      {/* Info Modal */}
      {modal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            aria-label="Close dialog backdrop"
            onClick={() => setModal(null)}
            className="fixed inset-0 bg-slate-900/45 backdrop-blur-sm cursor-default"
          />
          <div className="relative z-10 w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between gap-4 mb-3">
              <h3 className="text-base font-bold text-slate-900">{MODAL_CONTENT[modal].title}</h3>
              <button
                type="button"
                onClick={() => setModal(null)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                aria-label="Close dialog"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {MODAL_CONTENT[modal].body}
            </p>
          </div>
        </div>
      )}
    </footer>
  );
};
