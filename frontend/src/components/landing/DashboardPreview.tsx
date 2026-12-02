import React, { useState } from 'react';
import {
  Activity,
  AlertTriangle,
  Box,
  CheckCircle2,
  Cpu,
  DollarSign,
  GitBranch,
  Layers,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { ScrollReveal } from './ScrollReveal';

type PreviewTab = 'Overview' | 'Observability' | 'CI/CD' | 'FinOps' | 'Kubernetes' | 'Security';

const TABS: { id: PreviewTab; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'Overview', icon: Activity },
  { id: 'Observability', icon: Cpu },
  { id: 'CI/CD', icon: GitBranch },
  { id: 'FinOps', icon: DollarSign },
  { id: 'Kubernetes', icon: Layers },
  { id: 'Security', icon: ShieldCheck },
];

const DEMO_TELEMETRY = [
  { time: '10:00', cpu: 38, memory: 52 },
  { time: '10:15', cpu: 44, memory: 55 },
  { time: '10:30', cpu: 62, memory: 61 },
  { time: '10:45', cpu: 51, memory: 58 },
  { time: '11:00', cpu: 43, memory: 54 },
  { time: '11:15', cpu: 47, memory: 56 },
];

const DEMO_FINOPS = [
  { service: 'EC2', spend: 420 },
  { service: 'RDS', spend: 310 },
  { service: 'EKS', spend: 265 },
  { service: 'S3', spend: 95 },
  { service: 'CloudWatch', spend: 68 },
];

export const DashboardPreview: React.FC = () => {
  const [activeTab, setActiveTab] = useState<PreviewTab>('Overview');

  return (
    <section id="preview" className="py-20 sm:py-24 relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="max-w-3xl mx-auto text-center mb-10">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#7C3AED]">
              Interactive Product Showcase
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Inside the DevOpsPulse Control Plane
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              Explore the core console views styled directly after DevOpsPulse&apos;s workspace. All metrics shown below are demonstration samples for preview purposes.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delayMs={80}>
          <div className="glass-dark-card rounded-3xl overflow-hidden border border-slate-200 shadow-xl shadow-purple-500/10">
            {/* Browser Chrome + Demonstration Notice */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-4 sm:px-6 py-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                <span className="ml-2 text-xs font-mono text-slate-500">
                  localhost:3000 / dashboard
                </span>
              </div>
              <span className="rounded-full border border-amber-200 bg-amber-50 px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-700">
                Demonstration Data Only
              </span>
            </div>

            {/* Interactive Module Tabs matching Dashboard Pills */}
            <div className="flex overflow-x-auto border-b border-slate-200 bg-white px-4 sm:px-6 gap-2 py-3">
              {TABS.map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold whitespace-nowrap transition-all ${
                      active
                        ? 'bg-[#EDE9FE] text-[#7C3AED] border border-purple-200 shadow-2xs'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 border border-transparent'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{tab.id}</span>
                  </button>
                );
              })}
            </div>

            {/* Preview Body */}
            <div className="p-5 sm:p-7 bg-[#FAFBFF]">
              {activeTab === 'Overview' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Active Deployments (Demo)</span>
                      <div className="mt-1 text-2xl font-black text-slate-900">12 Services</div>
                      <span className="inline-block mt-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700">Staging &amp; Production</span>
                    </div>
                    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Pipeline Activity (Demo)</span>
                      <div className="mt-1 text-2xl font-black text-[#7C3AED]">PulseCI Ready</div>
                      <span className="text-[11px] text-slate-500">GitHub + Jenkins sync</span>
                    </div>
                    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">DORA Lead Time (Demo)</span>
                      <div className="mt-1 text-2xl font-black text-indigo-600">Sample Metric</div>
                      <span className="text-[11px] text-slate-500">Computed from repo runs</span>
                    </div>
                    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Open Incidents (Demo)</span>
                      <div className="mt-1 text-2xl font-black text-amber-600">2 Tracked</div>
                      <span className="text-[11px] text-slate-500">AI RCA attached</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                    <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                          Demo CPU &amp; Memory Utilization (%)
                        </h3>
                        <span className="text-[10px] font-mono text-[#7C3AED] font-semibold">Sample Telemetry Series</span>
                      </div>
                      <div className="h-52 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <AreaChart data={DEMO_TELEMETRY}>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" />
                            <XAxis dataKey="time" stroke="#64748B" fontSize={11} />
                            <YAxis stroke="#64748B" fontSize={11} />
                            <Tooltip
                              contentStyle={{
                                backgroundColor: '#FFFFFF',
                                borderColor: '#E2E8F0',
                                borderRadius: '12px',
                                fontSize: '12px',
                                color: '#0F172A',
                              }}
                            />
                            <Area type="monotone" dataKey="cpu" name="CPU %" stroke="#7C3AED" fill="rgba(124,58,237,0.16)" />
                            <Area type="monotone" dataKey="memory" name="Memory %" stroke="#3B82F6" fill="rgba(59,130,246,0.14)" />
                          </AreaChart>
                        </ResponsiveContainer>
                      </div>
                    </div>

                    <div className="lg:col-span-5 space-y-4">
                      <div className="rounded-2xl border border-purple-200 bg-[#F5F3FF] p-4">
                        <div className="flex items-center gap-2 text-xs font-bold text-[#7C3AED] mb-2">
                          <Sparkles className="h-4 w-4" />
                          <span>AI DevOps Copilot (Preview)</span>
                        </div>
                        <p className="text-xs text-slate-700 leading-relaxed">
                          &ldquo;Detected elevated memory trend on worker node at 10:30 UTC. Review container heap limits before approving a replica adjustment.&rdquo;
                        </p>
                      </div>

                      <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-2.5 shadow-2xs">
                        <div className="text-xs font-bold text-slate-900 flex items-center justify-between">
                          <span>Incident &amp; Security Feed (Demo)</span>
                          <AlertTriangle className="h-3.5 w-3.5 text-amber-500" />
                        </div>
                        <div className="rounded-xl bg-slate-50 border border-slate-100 p-2.5 text-xs text-slate-700 flex items-center justify-between">
                          <span>API Latency Spike Investigation</span>
                          <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] text-amber-800 font-bold">OPEN</span>
                        </div>
                        <div className="rounded-xl bg-slate-50 border border-slate-100 p-2.5 text-xs text-slate-700 flex items-center justify-between">
                          <span>SBOM CycloneDX Snapshot Generated</span>
                          <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] text-emerald-700 font-bold">READY</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'Observability' && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                  <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-4">
                    <h3 className="text-xs font-bold text-[#7C3AED] mb-3">
                      Prometheus &amp; Grafana Telemetry Preview (Demo Data)
                    </h3>
                    <div className="h-56 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={DEMO_TELEMETRY}>
                          <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" />
                          <XAxis dataKey="time" stroke="#64748B" fontSize={11} />
                          <YAxis stroke="#64748B" fontSize={11} />
                          <Tooltip
                            contentStyle={{
                              backgroundColor: '#FFFFFF',
                              borderColor: '#E2E8F0',
                              borderRadius: '12px',
                              color: '#0F172A',
                            }}
                          />
                          <Area type="monotone" dataKey="cpu" name="CPU %" stroke="#7C3AED" fill="rgba(124,58,237,0.18)" />
                          <Area type="monotone" dataKey="memory" name="Memory %" stroke="#3B82F6" fill="rgba(59,130,246,0.14)" />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                  <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-slate-900 p-4 font-mono text-xs space-y-2 text-slate-200">
                    <div className="text-purple-300 font-bold mb-2">Sample Structured Logs</div>
                    <div>[INFO] FastAPI /metrics scraped by Prometheus</div>
                    <div>[INFO] Grafana container proxy active on :3001</div>
                    <div className="text-amber-300">[WARN] Sample p95 response spike on /checkout</div>
                    <div className="text-emerald-400">[OK] Health check probe completed</div>
                  </div>
                </div>
              )}

              {activeTab === 'CI/CD' && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    { repo: 'pulse-api-core', engine: 'PulseCI', state: 'Build & Test Sample' },
                    { repo: 'pulse-frontend', engine: 'GitHub Actions', state: 'Vite Bundle Check' },
                    { repo: 'billing-worker', engine: 'Jenkins Sync', state: 'Stage Logs Linked' },
                  ].map((pipe) => (
                    <div key={pipe.repo} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold text-slate-900">{pipe.repo}</span>
                        <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                      </div>
                      <div className="mt-2 text-xs font-bold text-[#7C3AED]">{pipe.engine}</div>
                      <div className="mt-1 text-[11px] text-slate-500">{pipe.state} (Demo)</div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'FinOps' && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
                  <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-4">
                    <h3 className="text-xs font-bold text-emerald-700 mb-3">
                      Sample AWS Service Breakdown ($ USD — Demo)
                    </h3>
                    <div className="h-52 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={DEMO_FINOPS}>
                          <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" />
                          <XAxis dataKey="service" stroke="#64748B" fontSize={11} />
                          <YAxis stroke="#64748B" fontSize={11} />
                          <Tooltip
                            contentStyle={{
                              backgroundColor: '#FFFFFF',
                              borderColor: '#E2E8F0',
                              borderRadius: '12px',
                              color: '#0F172A',
                            }}
                          />
                          <Bar dataKey="spend" name="Demo Spend ($)" fill="#7C3AED" radius={[6, 6, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                  <div className="lg:col-span-5 space-y-3">
                    <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4">
                      <div className="text-xs font-bold text-emerald-800">AWS Cost Explorer Gating</div>
                      <p className="mt-1 text-xs text-slate-700 leading-relaxed">
                        In production workspaces, DevOpsPulse only renders live spend for connected AWS credentials and clearly marks unconfigured cloud providers.
                      </p>
                    </div>
                    <div className="rounded-2xl border border-slate-200 bg-white p-4 text-xs text-slate-700 font-medium">
                      Sample Optimization Flag: Unattached EBS Snapshot Review
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'Kubernetes' && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {[
                    { pod: 'pulse-api-deploy-74b8f9c', ns: 'production', status: 'Running (Demo)', icon: Box },
                    { pod: 'pulse-worker-celery-698f7', ns: 'production', status: 'Running (Demo)', icon: Layers },
                    { pod: 'devopspulse-postgres-0', ns: 'data', status: 'Healthy (Demo)', icon: Cpu },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.pod} className="rounded-2xl border border-slate-200 bg-white p-4 space-y-2 shadow-2xs">
                        <div className="flex items-center gap-2 text-[#7C3AED]">
                          <Icon className="h-4 w-4" />
                          <span className="text-xs font-mono font-bold truncate">{item.pod}</span>
                        </div>
                        <div className="text-[11px] text-slate-500">Namespace: {item.ns}</div>
                        <div className="inline-block rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700">
                          {item.status}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {activeTab === 'Security' && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="rounded-2xl border border-slate-200 bg-white p-4">
                    <div className="text-xs font-bold text-rose-600">SBOM &amp; CVE Scanning</div>
                    <p className="mt-1.5 text-xs text-slate-600">
                      Export CycloneDX &amp; SPDX 2.3 dependency inventories and track remediation workflows.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-white p-4">
                    <div className="text-xs font-bold text-[#7C3AED]">Zero-Trust Secrets Vault</div>
                    <p className="mt-1.5 text-xs text-slate-600">
                      Encrypted credential storage with repository leak scanning and Kubernetes secret sync.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-white p-4">
                    <div className="text-xs font-bold text-indigo-600">6-Role Tenant RBAC</div>
                    <p className="mt-1.5 text-xs text-slate-600">
                      Scoped workspace boundaries, JWT auth, and immutable command audit logging.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
