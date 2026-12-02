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
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-cyan-400">
              Interactive Product Showcase
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-black text-white tracking-tight">
              Inside the DevOpsPulse Control Plane
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-400 leading-relaxed">
              Explore the core console views designed around existing DevOpsPulse modules. All metrics shown below are demonstration samples for preview purposes.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delayMs={80}>
          <div className="glass-dark-card rounded-3xl overflow-hidden border border-cyan-500/25 shadow-2xl">
            {/* Browser Chrome + Demonstration Notice */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#040714] px-4 sm:px-6 py-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-500/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
                <span className="ml-2 text-xs font-mono text-slate-400">
                  devopspulse.local / console
                </span>
              </div>
              <span className="rounded-full border border-amber-400/30 bg-amber-500/10 px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-200">
                Demonstration Data Only
              </span>
            </div>

            {/* Interactive Module Tabs */}
            <div className="flex overflow-x-auto border-b border-white/10 bg-[#080F24] px-4 sm:px-6 gap-1.5 py-2.5">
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
                        ? 'bg-gradient-to-r from-cyan-500/20 to-blue-600/20 text-cyan-300 border border-cyan-400/40 shadow-sm'
                        : 'text-slate-400 hover:bg-white/5 hover:text-slate-200 border border-transparent'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{tab.id}</span>
                  </button>
                );
              })}
            </div>

            {/* Preview Body */}
            <div className="p-5 sm:p-7 bg-[#060B19]">
              {activeTab === 'Overview' && (
                <div className="space-y-6">
                  {/* Top Summary Strip */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                      <span className="text-[11px] font-semibold text-slate-400">Active Deployments (Demo)</span>
                      <div className="mt-1 text-2xl font-black text-white">12 Services</div>
                      <span className="text-[11px] text-emerald-400">Staging &amp; Production</span>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                      <span className="text-[11px] font-semibold text-slate-400">Pipeline Activity (Demo)</span>
                      <div className="mt-1 text-2xl font-black text-cyan-300">PulseCI Ready</div>
                      <span className="text-[11px] text-slate-400">GitHub + Jenkins sync</span>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                      <span className="text-[11px] font-semibold text-slate-400">DORA Lead Time (Demo)</span>
                      <div className="mt-1 text-2xl font-black text-purple-300">Sample Metric</div>
                      <span className="text-[11px] text-slate-400">Computed from repo runs</span>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                      <span className="text-[11px] font-semibold text-slate-400">Open Incidents (Demo)</span>
                      <div className="mt-1 text-2xl font-black text-amber-300">2 Tracked</div>
                      <span className="text-[11px] text-slate-400">AI RCA attached</span>
                    </div>
                  </div>

                  {/* Two Column Overview: Chart + AI Panel & Incidents */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                    <div className="lg:col-span-7 rounded-2xl border border-white/10 bg-white/[0.02] p-4">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">
                          Demo CPU &amp; Memory Utilization (%)
                        </h3>
                        <span className="text-[10px] font-mono text-cyan-300">Sample Telemetry Series</span>
                      </div>
                      <div className="h-52 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <AreaChart data={DEMO_TELEMETRY}>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" />
                            <XAxis dataKey="time" stroke="#94A3B8" fontSize={11} />
                            <YAxis stroke="#94A3B8" fontSize={11} />
                            <Tooltip
                              contentStyle={{
                                backgroundColor: '#0A1024',
                                borderColor: 'rgba(56,189,248,0.3)',
                                borderRadius: '12px',
                                fontSize: '12px',
                                color: '#F8FAFC',
                              }}
                            />
                            <Area type="monotone" dataKey="cpu" name="CPU %" stroke="#22D3EE" fill="rgba(34,211,238,0.18)" />
                            <Area type="monotone" dataKey="memory" name="Memory %" stroke="#A78BFA" fill="rgba(167,139,250,0.15)" />
                          </AreaChart>
                        </ResponsiveContainer>
                      </div>
                    </div>

                    <div className="lg:col-span-5 space-y-4">
                      <div className="rounded-2xl border border-cyan-500/20 bg-cyan-950/20 p-4">
                        <div className="flex items-center gap-2 text-xs font-bold text-cyan-300 mb-2">
                          <Sparkles className="h-4 w-4" />
                          <span>AI Copilot Panel (Preview)</span>
                        </div>
                        <p className="text-xs text-slate-300 leading-relaxed">
                          &ldquo;Detected elevated memory trend on worker node at 10:30 UTC. Review container heap limits before approving a replica adjustment.&rdquo;
                        </p>
                      </div>

                      <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 space-y-2.5">
                        <div className="text-xs font-bold text-white flex items-center justify-between">
                          <span>Incident &amp; Security Feed (Demo)</span>
                          <AlertTriangle className="h-3.5 w-3.5 text-amber-400" />
                        </div>
                        <div className="rounded-xl bg-white/5 p-2.5 text-xs text-slate-300 flex items-center justify-between">
                          <span>API Latency Spike Investigation</span>
                          <span className="text-[10px] text-amber-300 font-mono">OPEN</span>
                        </div>
                        <div className="rounded-xl bg-white/5 p-2.5 text-xs text-slate-300 flex items-center justify-between">
                          <span>SBOM CycloneDX Snapshot Generated</span>
                          <span className="text-[10px] text-emerald-300 font-mono">READY</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'Observability' && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                  <div className="lg:col-span-7 rounded-2xl border border-white/10 bg-white/[0.02] p-4">
                    <h3 className="text-xs font-bold text-cyan-300 mb-3">
                      Prometheus &amp; Grafana Telemetry Preview (Demo Data)
                    </h3>
                    <div className="h-56 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={DEMO_TELEMETRY}>
                          <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" />
                          <XAxis dataKey="time" stroke="#94A3B8" fontSize={11} />
                          <YAxis stroke="#94A3B8" fontSize={11} />
                          <Tooltip
                            contentStyle={{
                              backgroundColor: '#0A1024',
                              borderColor: 'rgba(56,189,248,0.3)',
                              borderRadius: '12px',
                              color: '#F8FAFC',
                            }}
                          />
                          <Area type="monotone" dataKey="cpu" name="CPU %" stroke="#22D3EE" fill="rgba(34,211,238,0.22)" />
                          <Area type="monotone" dataKey="memory" name="Memory %" stroke="#3B82F6" fill="rgba(59,130,246,0.18)" />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                  <div className="lg:col-span-5 rounded-2xl border border-white/10 bg-[#040714] p-4 font-mono text-xs space-y-2 text-slate-300">
                    <div className="text-cyan-300 font-bold mb-2">Sample Structured Logs</div>
                    <div>[INFO] FastAPI /metrics scraped by Prometheus</div>
                    <div>[INFO] Grafana container proxy active on :3001</div>
                    <div className="text-amber-300">[WARN] Sample p95 response spike on /checkout</div>
                    <div className="text-emerald-400">[OK] Health check probe completed</div>
                  </div>
                </div>
              )}

              {activeTab === 'CI/CD' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {[
                      { repo: 'pulse-api-core', engine: 'PulseCI', state: 'Build & Test Sample' },
                      { repo: 'pulse-frontend', engine: 'GitHub Actions', state: 'Vite Bundle Check' },
                      { repo: 'billing-worker', engine: 'Jenkins Sync', state: 'Stage Logs Linked' },
                    ].map((pipe) => (
                      <div key={pipe.repo} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-bold text-white">{pipe.repo}</span>
                          <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                        </div>
                        <div className="mt-2 text-xs text-cyan-300">{pipe.engine}</div>
                        <div className="mt-1 text-[11px] text-slate-400">{pipe.state} (Demo)</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'FinOps' && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
                  <div className="lg:col-span-7 rounded-2xl border border-white/10 bg-white/[0.02] p-4">
                    <h3 className="text-xs font-bold text-emerald-300 mb-3">
                      Sample AWS Service Breakdown ($ USD — Demo)
                    </h3>
                    <div className="h-52 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={DEMO_FINOPS}>
                          <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" />
                          <XAxis dataKey="service" stroke="#94A3B8" fontSize={11} />
                          <YAxis stroke="#94A3B8" fontSize={11} />
                          <Tooltip
                            contentStyle={{
                              backgroundColor: '#0A1024',
                              borderColor: 'rgba(16,185,129,0.35)',
                              borderRadius: '12px',
                              color: '#F8FAFC',
                            }}
                          />
                          <Bar dataKey="spend" name="Demo Spend ($)" fill="#10B981" radius={[6, 6, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                  <div className="lg:col-span-5 space-y-3">
                    <div className="rounded-2xl border border-emerald-500/25 bg-emerald-950/20 p-4">
                      <div className="text-xs font-bold text-emerald-300">AWS Cost Explorer Gating</div>
                      <p className="mt-1 text-xs text-slate-300 leading-relaxed">
                        In production workspaces, DevOpsPulse only renders live spend for connected AWS credentials and clearly marks unconfigured cloud providers.
                      </p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-xs text-slate-300">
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
                      <div key={item.pod} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 space-y-2">
                        <div className="flex items-center gap-2 text-blue-300">
                          <Icon className="h-4 w-4" />
                          <span className="text-xs font-mono truncate">{item.pod}</span>
                        </div>
                        <div className="text-[11px] text-slate-400">Namespace: {item.ns}</div>
                        <div className="inline-block rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-bold text-emerald-300">
                          {item.status}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {activeTab === 'Security' && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                    <div className="text-xs font-bold text-rose-300">SBOM &amp; CVE Scanning</div>
                    <p className="mt-1.5 text-xs text-slate-300">
                      Export CycloneDX &amp; SPDX 2.3 dependency inventories and track remediation workflows.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                    <div className="text-xs font-bold text-cyan-300">Zero-Trust Secrets Vault</div>
                    <p className="mt-1.5 text-xs text-slate-300">
                      Encrypted credential storage with repository leak scanning and Kubernetes secret sync.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                    <div className="text-xs font-bold text-purple-300">6-Role Tenant RBAC</div>
                    <p className="mt-1.5 text-xs text-slate-300">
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
