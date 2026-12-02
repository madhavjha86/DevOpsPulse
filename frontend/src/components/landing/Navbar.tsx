import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  ChevronDown,
  DollarSign,
  GitBranch,
  LayoutDashboard,
  Menu,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productMenuOpen, setProductMenuOpen] = useState(false);
  const [mobileProductOpen, setMobileProductOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const productLinks = [
    { label: 'Dashboard Preview', href: '#preview', desc: 'Interactive multi-module UI preview', icon: LayoutDashboard },
    { label: 'AI DevOps Copilot', href: '#ai-copilot', desc: 'Conversational diagnostics & RCA', icon: Sparkles },
    { label: 'FinOps Optimizer', href: '#finops', desc: 'AWS spending insights & calculator', icon: DollarSign },
    { label: 'Cloud Reliability', href: '#reliability', desc: 'Incident detection & recovery loop', icon: ShieldCheck },
    { label: 'Workflow Pipeline', href: '#how-it-works', desc: '11-stage automation blueprint', icon: GitBranch },
  ];

  const navLinks = [
    { label: 'Solutions', href: '#solutions' },
    { label: 'Features', href: '#features' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Integrations', href: '#integrations' },
    { label: 'Technology', href: '#roadmap' },
    { label: 'FAQ', href: '#faq' },
  ];

  const handleAnchorClick = () => {
    setMobileOpen(false);
    setProductMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-slate-200/90 bg-white/90 backdrop-blur-xl shadow-sm'
          : 'border-b border-slate-200/60 bg-white/75 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* DevOpsPulse Brand Logo (Matches Dashboard Sidebar) */}
        <a
          href="#top"
          className="flex items-center gap-2.5 group focus:outline-none"
          aria-label="DevOpsPulse Home"
        >
          <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-[#7C3AED] to-[#6D28D9] text-white shadow-md shadow-purple-500/25 group-hover:scale-105 transition-transform">
            <Activity className="h-5 w-5" />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-base sm:text-lg font-extrabold tracking-tight text-slate-900">
              DevOpsPulse
            </span>
            <span className="hidden sm:inline-flex items-center rounded-full bg-[#7C3AED] px-2.5 py-0.5 text-[10px] font-bold text-white shadow-xs">
              v1.1.0
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-6 text-xs font-bold text-slate-600" aria-label="Primary">
          <div
            className="relative"
            onMouseEnter={() => setProductMenuOpen(true)}
            onMouseLeave={() => setProductMenuOpen(false)}
          >
            <button
              type="button"
              onClick={() => setProductMenuOpen((p) => !p)}
              aria-expanded={productMenuOpen}
              className="flex items-center gap-1 py-2 text-slate-700 hover:text-[#7C3AED] transition-colors focus:outline-none"
            >
              <span>Product</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  productMenuOpen ? 'rotate-180 text-[#7C3AED]' : ''
                }`}
              />
            </button>

            {productMenuOpen && (
              <div className="absolute left-0 top-full pt-2 w-72 z-50">
                <div className="rounded-2xl border border-slate-200 bg-white p-2 shadow-xl shadow-slate-900/10">
                  {productLinks.map((item) => {
                    const Icon = item.icon;
                    return (
                      <a
                        key={item.href}
                        href={item.href}
                        onClick={handleAnchorClick}
                        className="flex items-start gap-3 rounded-xl p-2.5 hover:bg-[#F5F3FF] transition-colors group"
                      >
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EDE9FE] text-[#7C3AED]">
                          <Icon className="h-4 w-4" />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-slate-900 group-hover:text-[#7C3AED]">
                            {item.label}
                          </div>
                          <div className="text-[11px] text-slate-500">{item.desc}</div>
                        </div>
                      </a>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleAnchorClick}
              className="hover:text-[#7C3AED] transition-colors whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden lg:flex items-center gap-3">
          {isAuthenticated ? (
            <button
              type="button"
              onClick={() => navigate('/dashboard')}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#4F46E5] px-4 py-2 text-xs font-bold text-white shadow-md shadow-purple-500/20 hover:brightness-110 transition-all"
            >
              <LayoutDashboard className="h-3.5 w-3.5" />
              <span>Open Dashboard</span>
            </button>
          ) : (
            <>
              <Link
                to="/login"
                className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 hover:border-purple-200 transition-all"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#4F46E5] px-4 py-2 text-xs font-bold text-white shadow-md shadow-purple-500/25 hover:brightness-110 transition-all"
              >
                <span>Get Started</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </>
          )}
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="lg:hidden flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white/95 backdrop-blur-xl px-4 py-4 space-y-2 max-h-[82vh] overflow-y-auto shadow-lg">
          <div>
            <button
              type="button"
              onClick={() => setMobileProductOpen((p) => !p)}
              className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm font-bold text-slate-800 hover:bg-[#F5F3FF]"
            >
              <span>Product</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform ${mobileProductOpen ? 'rotate-180 text-[#7C3AED]' : ''}`}
              />
            </button>
            {mobileProductOpen && (
              <div className="ml-3 mt-1 space-y-1 border-l-2 border-purple-200 pl-3">
                {productLinks.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={handleAnchorClick}
                    className="block rounded-lg px-2.5 py-2 text-xs font-semibold text-slate-600 hover:bg-[#F5F3FF] hover:text-[#7C3AED]"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleAnchorClick}
              className="block rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-[#F5F3FF] hover:text-[#7C3AED]"
            >
              {link.label}
            </a>
          ))}

          <div className="pt-3 mt-2 border-t border-slate-200 flex flex-col gap-2">
            {isAuthenticated ? (
              <Link
                to="/dashboard"
                onClick={handleAnchorClick}
                className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#4F46E5] px-4 py-3 text-sm font-bold text-white"
              >
                <LayoutDashboard className="h-4 w-4" />
                <span>Open Dashboard</span>
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={handleAnchorClick}
                  className="flex items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-800"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  onClick={handleAnchorClick}
                  className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#4F46E5] px-4 py-2.5 text-sm font-bold text-white"
                >
                  <span>Get Started</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
