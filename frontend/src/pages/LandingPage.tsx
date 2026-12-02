import React, { Suspense, lazy, useEffect } from 'react';
import { Navbar } from '@/components/landing/Navbar';
import { Hero } from '@/components/landing/Hero';
import { TechnologyMarquee } from '@/components/landing/TechnologyMarquee';
import { ProblemSection } from '@/components/landing/ProblemSection';
import { FeaturesBento } from '@/components/landing/FeaturesBento';
import { WorkflowSection } from '@/components/landing/WorkflowSection';
import { AICopilotShowcase } from '@/components/landing/AICopilotShowcase';
import { ReliabilitySection } from '@/components/landing/ReliabilitySection';
import { SolutionsSection } from '@/components/landing/SolutionsSection';
import { SecuritySection } from '@/components/landing/SecuritySection';
import { RoadmapSection } from '@/components/landing/RoadmapSection';
import { FAQSection } from '@/components/landing/FAQSection';
import { FinalCTA } from '@/components/landing/FinalCTA';
import { Footer } from '@/components/landing/Footer';

// Lazy-load Recharts-backed showcases so Hero & core sections load immediately
const DashboardPreview = lazy(() =>
  import('@/components/landing/DashboardPreview').then((m) => ({ default: m.DashboardPreview }))
);
const FinOpsShowcase = lazy(() =>
  import('@/components/landing/FinOpsShowcase').then((m) => ({ default: m.FinOpsShowcase }))
);

const SectionFallback: React.FC = () => (
  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
    <div className="h-64 rounded-3xl border border-white/10 bg-white/[0.02] animate-pulse" />
  </div>
);

export const LandingPage: React.FC = () => {
  useEffect(() => {
    document.title = 'DevOpsPulse | AI-Powered DevOps, Observability & FinOps Platform';
  }, []);

  return (
    <div className="min-h-screen bg-[#050816] text-slate-100 font-sans antialiased selection:bg-cyan-500/30 selection:text-cyan-200 overflow-x-hidden relative">
      {/* Subtle Futuristic Grid Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-cyber-grid opacity-45 -z-20"
      />

      <Navbar />

      <main>
        <Hero />
        <TechnologyMarquee />
        <ProblemSection />
        <FeaturesBento />
        <WorkflowSection />

        <Suspense fallback={<SectionFallback />}>
          <DashboardPreview />
        </Suspense>

        <AICopilotShowcase />

        <Suspense fallback={<SectionFallback />}>
          <FinOpsShowcase />
        </Suspense>

        <ReliabilitySection />
        <SolutionsSection />
        <SecuritySection />
        <RoadmapSection />
        <FAQSection />
        <FinalCTA />
      </main>

      <Footer />
    </div>
  );
};

export default LandingPage;
