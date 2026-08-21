'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X, ArrowRight, Sparkles, LogIn } from 'lucide-react';

export const LandingNavbar: React.FC = () => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center p-1.5 shadow-md shadow-indigo-500/10 group-hover:scale-105 transition-transform">
            <Image
              src="/logo.png"
              alt="FunnelBoost Logo"
              width={32}
              height={32}
              className="object-contain"
              priority
            />
          </div>
          <div>
            <span className="font-extrabold text-xl tracking-tight text-slate-900 flex items-center gap-1.5">
              FunnelBoost
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-600">
          <a href="#features" className="hover:text-indigo-600 transition-colors">
            Fonctionnalités
          </a>
          <a href="#builder" className="hover:text-indigo-600 transition-colors">
            Funnel Builder
          </a>
          <a href="#editor" className="hover:text-indigo-600 transition-colors">
            Éditeur Visuel
          </a>
          <a href="#ai" className="hover:text-indigo-600 transition-colors flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>Assistant IA</span>
          </a>
          <a href="#pricing" className="hover:text-indigo-600 transition-colors">
            Tarifs
          </a>
          <a href="#faq" className="hover:text-indigo-600 transition-colors">
            FAQ
          </a>
        </nav>

        {/* Desktop CTA Buttons */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/login"
            className="px-4 py-2 text-sm font-bold text-slate-700 hover:text-indigo-600 hover:bg-slate-100 rounded-xl transition-colors flex items-center gap-1.5"
          >
            <LogIn className="w-4 h-4" />
            <span>Se connecter</span>
          </Link>
          <Link
            href="/signup"
            className="px-5 py-2.5 text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 active:scale-98 rounded-xl shadow-md shadow-indigo-600/20 transition-all flex items-center gap-2"
          >
            <span>Commencer gratuitement</span>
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
              href="#editor"
              onClick={() => setIsMobileOpen(false)}
              className="px-3 py-2 rounded-lg hover:bg-slate-50"
            >
              Éditeur Drag & Drop
            </a>
            <a
              href="#ai"
              onClick={() => setIsMobileOpen(false)}
              className="px-3 py-2 rounded-lg hover:bg-slate-50 flex items-center gap-1.5"
            >
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span>Assistant IA Copywriting</span>
            </a>
            <a
              href="#pricing"
              onClick={() => setIsMobileOpen(false)}
              className="px-3 py-2 rounded-lg hover:bg-slate-50"
            >
              Tarifs
            </a>
            <a
              href="#faq"
              onClick={() => setIsMobileOpen(false)}
              className="px-3 py-2 rounded-lg hover:bg-slate-50"
            >
              FAQ
            </a>
          </nav>
          <div className="pt-2 flex flex-col gap-2">
            <Link
              href="/login"
              className="w-full text-center py-2.5 text-sm font-bold text-slate-700 bg-slate-100 rounded-xl"
            >
              Se connecter
            </Link>
            <Link
              href="/signup"
              className="w-full text-center py-2.5 text-sm font-bold text-white bg-indigo-600 rounded-xl shadow-md shadow-indigo-600/20"
            >
              Commencer gratuitement
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
