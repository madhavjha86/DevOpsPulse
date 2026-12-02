import React, { useState } from 'react';
import { Calculator, Cloud, DollarSign, Info, TrendingDown } from 'lucide-react';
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

const DEMO_TREND = [
  { month: 'Jun', spend: 2850 },
  { month: 'Jul', spend: 3120 },
  { month: 'Aug', spend: 3410 },
  { month: 'Sep', spend: 2980 },
  { month: 'Oct', spend: 2740 },
  { month: 'Nov', spend: 2590 },
];

const DEMO_AWS_SERVICES = [
  { service: 'EC2', cost: 1120 },
  { service: 'RDS', cost: 640 },
  { service: 'EKS', cost: 480 },
  { service: 'S3', cost: 210 },
  { service: 'Watch', cost: 140 },
];

export const FinOpsShowcase: React.FC = () => {
  const [monthlySpend, setMonthlySpend] = useState(5000);
  const [optPercent, setOptPercent] = useState(18);

  const estimatedMonthlySavings = Math.round((monthlySpend * optPercent) / 100);
  const estimatedAnnualSavings = estimatedMonthlySavings * 12;
  const projectedMonthlySpend = monthlySpend - estimatedMonthlySavings;

  return (
    <section id="finops" className="py-20 sm:py-24 relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="max-w-3xl mx-auto text-center mb-14">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-emerald-700">
              Cloud FinOps Intelligence
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Control Cloud Costs. Eliminate Waste.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              Connect AWS Cost Explorer to monitor real service spending, track budgets, and detect idle resources — clearly separating verified cloud billing from interactive estimator projections.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: Demonstration Cost Dashboard */}
          <ScrollReveal className="lg:col-span-7">
            <div className="glass-dark-card rounded-3xl p-5 sm:p-6 space-y-6 h-full">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
                <div className="flex items-center gap-2">
                  <Cloud className="h-4 w-4 text-[#7C3AED]" />
                  <span className="text-sm font-bold text-slate-900">FinOps Cost Overview</span>
                </div>
                <span className="rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-[10px] font-bold text-amber-700">
                  Sample Demonstration Data
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
                  <div className="text-[11px] font-semibold text-slate-500">Sample Monthly Spend</div>
                  <div className="mt-1 text-2xl font-black text-slate-900">$2,590</div>
                  <div className="text-[10px] text-slate-500 mt-0.5">Demo AWS profile</div>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
                  <div className="text-[11px] font-semibold text-slate-500">Budget Utilization</div>
                  <div className="mt-1 text-2xl font-black text-[#7C3AED]">74%</div>
                  <div className="mt-2 h-1.5 w-full rounded-full bg-slate-200 overflow-hidden">
                    <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-[#7C3AED] to-indigo-500" />
                  </div>
                </div>
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50/80 p-4">
                  <div className="text-[11px] font-bold text-emerald-700">Flagged Waste (Demo)</div>
                  <div className="mt-1 text-2xl font-black text-emerald-700">$380/mo</div>
                  <div className="text-[10px] text-emerald-800 mt-0.5">Unattached EBS &amp; idle EC2</div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-2xl border border-slate-200 bg-white p-4">
                  <div className="text-xs font-bold text-slate-800 mb-3">Spending Trend (Demo)</div>
                  <div className="h-44 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={DEMO_TREND}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" />
                        <XAxis dataKey="month" stroke="#64748B" fontSize={11} />
                        <YAxis stroke="#64748B" fontSize={11} />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: '#FFFFFF',
                            borderColor: '#E2E8F0',
                            borderRadius: '12px',
                            color: '#0F172A',
                          }}
                        />
                        <Area
                          type="monotone"
                          dataKey="spend"
                          name="Demo Spend ($)"
                          stroke="#7C3AED"
                          fill="rgba(124,58,237,0.16)"
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-4">
                  <div className="text-xs font-bold text-slate-800 mb-3">AWS Service Breakdown (Demo)</div>
                  <div className="h-44 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={DEMO_AWS_SERVICES}>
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
                        <Bar dataKey="cost" name="Demo Cost ($)" fill="#6366F1" radius={[6, 6, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-2 text-xs">
                <div className="font-bold text-slate-900 flex items-center gap-2">
                  <TrendingDown className="h-4 w-4 text-emerald-600" />
                  <span>Example Resource Optimization Recommendations</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-700 pt-1">
                  <div className="rounded-xl bg-white border border-slate-200 px-3 py-2">
                    &bull; Review idle non-production EC2 instances outside work hours
                  </div>
                  <div className="rounded-xl bg-white border border-slate-200 px-3 py-2">
                    &bull; Clean up unattached EBS volumes and stale snapshots
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Right: Illustrative Cost-Saving Calculator */}
          <ScrollReveal delayMs={100} className="lg:col-span-5">
            <div className="glass-dark-card rounded-3xl p-5 sm:p-6 space-y-6 h-full flex flex-col justify-between border border-purple-200">
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EDE9FE] border border-purple-200 text-[#7C3AED]">
                      <Calculator className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">Illustrative Savings Calculator</h3>
                      <p className="text-[11px] text-slate-500">Adjust sliders to model potential reduction</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <label htmlFor="finops-spend-slider" className="font-bold text-slate-700">
                      Monthly Cloud Spending
                    </label>
                    <span className="font-mono font-bold text-slate-900">${monthlySpend.toLocaleString()}/mo</span>
                  </div>
                  <input
                    id="finops-spend-slider"
                    type="range"
                    min={500}
                    max={50000}
                    step={500}
                    value={monthlySpend}
                    onChange={(e) => setMonthlySpend(Number(e.target.value))}
                    className="w-full accent-[#7C3AED] cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                    <span>$500</span>
                    <span>$50,000</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <label htmlFor="finops-opt-slider" className="font-bold text-slate-700">
                      Assumed Optimization Potential
                    </label>
                    <span className="font-mono font-bold text-[#7C3AED]">{optPercent}%</span>
                  </div>
                  <input
                    id="finops-opt-slider"
                    type="range"
                    min={5}
                    max={35}
                    step={1}
                    value={optPercent}
                    onChange={(e) => setOptPercent(Number(e.target.value))}
                    className="w-full accent-emerald-600 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                    <span>5% conservative</span>
                    <span>35% aggressive cleanup</span>
                  </div>
                </div>

                <div className="rounded-2xl border border-purple-200 bg-gradient-to-br from-[#F5F3FF] to-emerald-50/70 p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-700">Estimated Monthly Savings</span>
                    <span className="text-2xl font-black text-emerald-700 flex items-center">
                      <DollarSign className="h-5 w-5" />
                      {estimatedMonthlySavings.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs border-t border-purple-200/70 pt-2.5">
                    <span className="text-slate-600">Projected Monthly Spend</span>
                    <span className="font-mono font-bold text-slate-900">
                      ${projectedMonthlySpend.toLocaleString()}/mo
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-600">Illustrative Annual Impact</span>
                    <span className="font-mono font-bold text-[#7C3AED]">
                      ${estimatedAnnualSavings.toLocaleString()}/yr
                    </span>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-purple-200 bg-[#F5F3FF] p-3.5 flex items-start gap-2.5 text-[11px] text-slate-700 leading-relaxed">
                <Info className="h-4 w-4 text-[#7C3AED] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#6D28D9]">Estimated vs. Verified Savings:</strong> Calculator outputs are hypothetical projections. Verified savings inside DevOpsPulse depend strictly on live AWS Cost Explorer data from your connected cloud account and executed cleanup actions.
                </span>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
