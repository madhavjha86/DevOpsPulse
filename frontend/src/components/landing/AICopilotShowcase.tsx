import React, { useState } from 'react';
import { Bot, Check, RotateCcw, ShieldAlert, Sparkles, Terminal, User } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

export const AICopilotShowcase: React.FC = () => {
  const [selectedAction, setSelectedAction] = useState<string | null>(null);

  const recommendations = [
    {
      id: 'metrics',
      title: 'Inspect CPU & Memory Saturation',
      detail: 'Compare container CPU throttling against request concurrency spikes in Telemetry Hub.',
    },
    {
      id: 'db',
      title: 'Check Database Pool Saturation',
      detail: 'Review active PostgreSQL connections and slow query durations before scaling workers.',
    },
    {
      id: 'remediation',
      title: 'Propose Controlled Remediation',
      detail: 'Queue an operator-approved replica scale or restart proposal inside Incident Control.',
    },
  ];

  return (
    <section id="ai-copilot" className="py-20 sm:py-24 border-y border-slate-200/80 bg-white/75 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Narrative */}
          <div className="lg:col-span-5 space-y-5">
            <ScrollReveal>
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#7C3AED]">
                AI-Assisted Operations
              </span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
                Your Intelligent DevOps Assistant.
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                DevOpsPulse combines conversational AI Copilot diagnostics with Root Cause Analysis and PR Code Intelligence to guide faster troubleshooting without relinquishing human control.
              </p>

              <div className="mt-5 rounded-2xl border border-amber-200 bg-amber-50 p-4 flex items-start gap-3">
                <ShieldAlert className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                <div className="text-xs text-amber-900 leading-relaxed">
                  <strong>Illustrative Demonstration:</strong> AI Copilot assists investigation and generates reviewable proposals. Unrestricted autonomous production command execution is never performed without operator approval.
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Chat Interface */}
          <div className="lg:col-span-7">
            <ScrollReveal delayMs={100}>
              <div className="glass-dark-card rounded-3xl overflow-hidden border border-slate-200 shadow-xl shadow-purple-500/10">
                <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-5 py-3.5">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-tr from-[#7C3AED] to-[#4F46E5] text-white shadow-sm">
                      <Sparkles className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-900">DevOpsPulse AI Copilot</div>
                      <div className="text-[10px] font-semibold text-[#7C3AED]">Illustrative Diagnostic Session</div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedAction(null)}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[10px] font-bold text-slate-600 hover:bg-slate-100"
                  >
                    <RotateCcw className="h-3 w-3" />
                    <span>Reset</span>
                  </button>
                </div>

                <div className="p-5 sm:p-6 space-y-5 bg-white">
                  {/* User Prompt */}
                  <div className="flex items-start justify-end gap-3">
                    <div className="max-w-md rounded-2xl rounded-tr-sm bg-gradient-to-r from-[#7C3AED] to-[#4F46E5] px-4 py-3 text-xs sm:text-sm font-medium text-white shadow-md shadow-purple-500/20">
                      Why is my application experiencing high latency?
                    </div>
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 border border-slate-200 text-slate-700">
                      <User className="h-4 w-4" />
                    </div>
                  </div>

                  {/* Assistant Response */}
                  <div className="flex items-start gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#EDE9FE] border border-purple-200 text-[#7C3AED]">
                      <Bot className="h-4 w-4" />
                    </div>
                    <div className="flex-1 space-y-3">
                      <div className="rounded-2xl rounded-tl-sm border border-slate-200 bg-slate-50 p-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
                        Potential causes include high CPU utilization, database connection saturation or increased request traffic. Review the relevant metrics and application logs before applying remediation.
                      </div>

                      <div className="space-y-2">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                          Recommended Inspection Steps (Click to Preview)
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                          {recommendations.map((rec) => {
                            const active = selectedAction === rec.id;
                            return (
                              <button
                                key={rec.id}
                                type="button"
                                onClick={() => setSelectedAction(rec.id)}
                                className={`rounded-xl border p-3 text-left transition-all ${
                                  active
                                    ? 'border-[#7C3AED] bg-[#F5F3FF] text-slate-900 shadow-xs'
                                    : 'border-slate-200 bg-white text-slate-700 hover:border-purple-300 hover:bg-[#FAF5FF]'
                                }`}
                              >
                                <div className="flex items-center gap-1.5 text-xs font-bold text-[#7C3AED]">
                                  {active ? <Check className="h-3.5 w-3.5" /> : <Terminal className="h-3.5 w-3.5" />}
                                  <span>{rec.title}</span>
                                </div>
                                <p className="mt-1 text-[11px] text-slate-500 leading-snug">{rec.detail}</p>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
};
