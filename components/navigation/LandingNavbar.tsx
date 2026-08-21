'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { FunnelBoostLogo } from '@/components/ui/FunnelBoostLogo';
import { Menu, X, ArrowRight, Sparkles, LogIn } from 'lucide-react';

export const LandingNavbar: React.FC = () => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <FunnelBoostLogo variant="full" size="md" />
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#64748B]">
          <a href="#features" className="hover:text-[#2563EB] transition-colors">
            Fonctionnalités
          </a>
          <a href="#builder" className="hover:text-[#2563EB] transition-colors">
            Funnel Builder
          </a>
          <a href="#payment" className="hover:text-[#2563EB] transition-colors">
            Paiements Mobile Money
          </a>
          <a href="#pricing" className="hover:text-[#2563EB] transition-colors">
            Tarifs
          </a>
          <a href="#faq" className="hover:text-[#2563EB] transition-colors">
            FAQ
          </a>
        </nav>

        {/* Desktop CTA Buttons */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/login"
            className="px-4 py-2 text-sm font-semibold text-[#2563EB] border border-[#2563EB]/40 hover:bg-blue-50 rounded-xl transition-colors flex items-center gap-1.5"
          >
            <LogIn className="w-4 h-4" />
            <span>Se connecter</span>
          </Link>
          <Link
            href="/dashboard"
            className="px-5 py-2.5 text-sm font-bold text-white bg-[#2563EB] hover:bg-blue-700 active:scale-98 rounded-xl shadow-md shadow-blue-600/20 transition-all flex items-center gap-2"
          >
            <span>Accéder à l&apos;application</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className="md:hidden p-2 text-slate-600 hover:text-slate-900 rounded-xl hover:bg-slate-100"
          aria-label="Toggle menu"
        >
          {isMobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {isMobileOpen && (
        <div className="md:hidden border-b border-slate-200 bg-white px-4 pt-2 pb-6 space-y-3 animate-in slide-in-from-top-4">
          <nav className="flex flex-col space-y-2 text-sm font-semibold text-slate-700">
            <a
              href="#features"
              onClick={() => setIsMobileOpen(false)}
              className="px-3 py-2 rounded-lg hover:bg-slate-50"
            >
              Fonctionnalités
            </a>
            <a
              href="#builder"
              onClick={() => setIsMobileOpen(false)}
              className="px-3 py-2 rounded-lg hover:bg-slate-50"
            >
              Funnel Builder
            </a>
            <a
              href="#payment"
              onClick={() => setIsMobileOpen(false)}
              className="px-3 py-2 rounded-lg hover:bg-slate-50"
            >
              Paiements Mobile Money
            </a>
            <a
              href="#pricing"
              onClick={() => setIsMobileOpen(false)}
              className="px-3 py-2 rounded-lg hover:bg-slate-50"
            >
              Tarifs
            </a>
          </nav>
          <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
            <Link
              href="/login"
              onClick={() => setIsMobileOpen(false)}
              className="w-full py-2.5 text-center text-sm font-bold text-[#2563EB] border border-[#2563EB]/40 rounded-xl"
            >
              Se connecter
            </Link>
            <Link
              href="/dashboard"
              onClick={() => setIsMobileOpen(false)}
              className="w-full py-2.5 text-center text-sm font-bold text-white bg-[#2563EB] hover:bg-blue-700 rounded-xl"
            >
              Accéder à l&apos;application
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
