'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ShieldCheck, Heart, ArrowUpRight } from 'lucide-react';

export const LandingFooter: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-800 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-slate-900 flex items-center justify-center p-1 border border-slate-800 shadow-md">
                <Image
                  src="/logo.png"
                  alt="FunnelBoost Logo"
                  width={28}
                  height={28}
                  className="object-contain"
                />
              </div>
              <span className="font-extrabold text-xl tracking-tight text-white">FunnelBoost</span>
            </Link>
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              La plateforme SaaS tout-en-un de création de tunnels de vente haute conversion, intégrée nativement avec Chariow, Wave, Orange Money et Stripe.
            </p>
            <div className="flex items-center gap-2 text-xs text-emerald-400 font-semibold">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Paiement Mobile Money & Sécurité SSL 256-bit certifiés</span>
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h4 className="font-bold text-white text-xs uppercase tracking-wider mb-4">Produit</h4>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#builder" className="hover:text-white transition-colors">Funnel Builder</a></li>
              <li><a href="#editor" className="hover:text-white transition-colors">Éditeur Drag & Drop</a></li>
              <li><a href="#ai" className="hover:text-white transition-colors">Assistant IA Copywriter</a></li>
              <li><Link href="/templates" className="hover:text-white transition-colors">Bibliothèque Templates</Link></li>
              <li><Link href="/dashboard" className="hover:text-white transition-colors">Tableau de bord</Link></li>
            </ul>
          </div>

          {/* Solution Links */}
          <div>
            <h4 className="font-bold text-white text-xs uppercase tracking-wider mb-4">Solutions</h4>
            <ul className="space-y-2.5 text-sm">
              <li><span className="text-slate-300">E-commerce Afrique</span></li>
              <li><span className="text-slate-300">Coaches & Formateurs</span></li>
              <li><span className="text-slate-300">Agences Digitales</span></li>
              <li><span className="text-slate-300">Génération de Leads B2B</span></li>
              <li><span className="text-slate-300">Paiement Chariow & Wave</span></li>
            </ul>
          </div>

          {/* Legal & App Links */}
          <div>
            <h4 className="font-bold text-white text-xs uppercase tracking-wider mb-4">Accès Rapide</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/login" className="hover:text-white transition-colors flex items-center gap-1">Connexion <ArrowUpRight className="w-3.5 h-3.5" /></Link></li>
              <li><Link href="/signup" className="hover:text-white transition-colors flex items-center gap-1">Inscription Gratuite <ArrowUpRight className="w-3.5 h-3.5" /></Link></li>
              <li><Link href="/contacts" className="hover:text-white transition-colors">Gestion Contacts</Link></li>
              <li><Link href="/sales" className="hover:text-white transition-colors">Suivi des Ventes</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 Funnel Boost SaaS. Tous droits réservés.</p>
          <div className="flex items-center gap-6">
            <span>Conditions d&apos;utilisation</span>
            <span>Politique de confidentialité</span>
            <span>Mentions légales</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
