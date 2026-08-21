'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { LandingNavbar } from '@/components/navigation/LandingNavbar';
import { LandingFooter } from '@/components/navigation/LandingFooter';
import { FunnelBoostLogo } from '@/components/ui/FunnelBoostLogo';
import { 
  ArrowRight, 
  Sparkles, 
  CheckCircle2, 
  CreditCard, 
  Smartphone, 
  Layers, 
  TrendingUp, 
  MousePointerClick, 
  ShieldCheck, 
  Users, 
  Check, 
  ChevronRight,
  BarChart3,
  Zap,
  ShoppingBag,
  ArrowUpRight
} from 'lucide-react';
import { motion } from 'motion/react';

export default function LandingPage() {
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: "Funnel Boost fonctionne-t-il avec Wave, Orange Money et MTN MoMo ?",
      a: "Oui, absolument ! Funnel Boost intègre nativement les paiements Mobile Money directs (Wave, Orange Money, MTN MoMo) ainsi que Chariow et Stripe pour encaisser en FCFA et multidevises."
    },
    {
      q: "Ai-je besoin de compétences en programmation pour créer mon tunnel ?",
      a: "Aucune ! L'éditeur visuel et les modèles pré-conçus vous permettent de configurer un tunnel de vente optimisé pour la conversion en quelques minutes."
    },
    {
      q: "Qu'est-ce que l'Assistant IA Copywriting inclus ?",
      a: "Notre intelligence artificielle spécialisée génère des argumentaires de vente persuasifs (structures AIDA et PAS) adaptés à vos offres et à votre audience."
    },
    {
      q: "Puis-je connecter mon propre nom de domaine personnalisé ?",
      a: "Oui, vous pouvez connecter vos noms de domaine personnalisés avec certificat SSL gratuit inclus sur tous les forfaits."
    },
    {
      q: "Comment fonctionne le système d'Upsell 1-Click ?",
      a: "Dès la validation de la première commande au Checkout, une offre additionnelle VIP s'affiche immédiatement. Le client peut l'ajouter à son achat en un seul clic."
    }
  ];

  return (
    <div className="min-h-screen bg-[#F1F5F9] text-[#0F172A] flex flex-col selection:bg-[#2563EB] selection:text-white">
      <LandingNavbar />

      {/* Hero Section */}
      <section className="relative pt-12 pb-16 sm:pt-20 sm:pb-24 overflow-hidden bg-gradient-to-b from-blue-50/60 via-white to-[#F1F5F9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-4xl mx-auto space-y-6">
            {/* Pill Badge */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 text-[#2563EB] border border-blue-200 text-xs sm:text-sm font-semibold shadow-xs"
            >
              <Sparkles className="w-4 h-4 text-[#3B82F6]" />
              <span>Plateforme SaaS de Tunnels de Vente Haute Conversion</span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-[#0F172A] leading-[1.08]"
            >
              Créez des tunnels de vente{' '}
              <span className="text-[#2563EB]">
                qui convertissent
              </span>{' '}
              et encaissez simplement.
            </motion.h1>

            {/* Slogan & Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-base sm:text-xl text-[#64748B] max-w-2xl mx-auto leading-relaxed"
            >
              <strong className="text-[#0F172A] font-semibold">Boostez vos ventes. Simplifiez votre succès.</strong> Bâtissez vos pages de capture, offres de vente, formulaires de commande Mobile Money (Wave, Orange, MoMo) et Upsells en toute autonomie.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2"
            >
              <Link
                href="/dashboard"
                className="w-full sm:w-auto px-8 py-4 bg-[#2563EB] hover:bg-blue-700 active:scale-98 text-white font-bold text-base rounded-xl shadow-lg shadow-blue-600/25 transition-all flex items-center justify-center gap-2.5"
              >
                <span>Accéder à l&apos;application</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/templates"
                className="w-full sm:w-auto px-6 py-4 bg-white hover:bg-slate-50 text-[#2563EB] font-bold text-base rounded-xl border border-[#2563EB]/40 shadow-xs transition-all flex items-center justify-center gap-2"
              >
                <span>Explorer les Modèles</span>
              </Link>
            </motion.div>

            {/* Trust Badges */}
            <div className="pt-6 flex flex-wrap items-center justify-center gap-6 text-xs font-semibold text-[#64748B]">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#2563EB]" />
                <span>Paiements Mobile Money & Multidevises</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#2563EB]" />
                <span>Upsell 1-Click Haute Rentabilité</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#2563EB]" />
                <span>Sécurité SSL & Données Cloud</span>
              </div>
            </div>
          </div>

          {/* Authentic Real SaaS Application Preview */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-12 max-w-5xl mx-auto rounded-2xl bg-white shadow-xl border border-slate-200/90 overflow-hidden"
          >
            {/* Top Workspace Bar */}
            <div className="px-6 py-4 bg-[#0F172A] text-white flex flex-wrap items-center justify-between gap-4 border-b border-slate-800">
              <div className="flex items-center gap-3">
                <FunnelBoostLogo variant="icon" size="sm" />
                <div>
                  <h3 className="font-bold text-sm text-white">Espace de Travail Funnel Boost</h3>
                  <p className="text-xs text-slate-400">Gestion de campagnes et suivi des conversions</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Link
                  href="/funnels/funnel-1"
                  className="px-3.5 py-1.5 bg-[#2563EB] hover:bg-blue-700 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors"
                >
                  <span>Éditeur de Tunnel</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/dashboard"
                  className="px-3.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-semibold transition-colors"
                >
                  Tableau de bord
                </Link>
              </div>
            </div>

            {/* Real KPI Metrics & Funnel Pipeline Overview */}
            <div className="p-6 sm:p-8 space-y-6 bg-white">
              {/* Metrics Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">Chiffre d&apos;Affaires</span>
                  <div className="text-2xl font-extrabold text-[#0F172A]">1 425 000 FCFA</div>
                  <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
                    <TrendingUp className="w-3.5 h-3.5" /> +24.8% ce mois
                  </span>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">Taux de Conversion Global</span>
                  <div className="text-2xl font-extrabold text-[#2563EB]">19.1%</div>
                  <span className="text-xs font-bold text-[#64748B]">Moyenne haute performance</span>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">Commandes Validées</span>
                  <div className="text-2xl font-extrabold text-[#0F172A]">520 Ventes</div>
                  <span className="text-xs font-bold text-emerald-600">Wave &amp; Mobile Money</span>
                </div>
              </div>

              {/* Conversion Pipeline Sequence */}
              <div className="space-y-3 pt-2">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-bold text-[#0F172A]">Structure du Parcours Client</h4>
                  <span className="text-xs text-[#2563EB] font-semibold">5 Étapes Actives</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
                  {[
                    { num: '01', title: 'Page de Capture', type: 'Opt-in E-book', stats: '14 850 vues' },
                    { num: '02', title: 'Page de Vente', type: 'Sales Page', stats: '2 840 vues' },
                    { num: '03', title: 'Checkout MoMo', type: 'Paiement Wave/OM', stats: '520 ventes' },
                    { num: '04', title: 'Upsell VIP 1-Click', type: 'Offre VIP', stats: '118 acceptés' },
                    { num: '05', title: 'Remerciement', type: 'Accès & WhatsApp', stats: '100% complété' },
                  ].map(step => (
                    <div
                      key={step.num}
                      className="p-3.5 rounded-xl border border-slate-200 bg-white hover:border-[#2563EB] hover:shadow-sm transition-all text-left space-y-1.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="w-5 h-5 rounded-md bg-blue-50 text-[#2563EB] font-bold text-[10px] flex items-center justify-center">
                          {step.num}
                        </span>
                        <span className="text-[9px] font-bold uppercase bg-slate-100 text-[#64748B] px-1.5 py-0.5 rounded">
                          {step.type}
                        </span>
                      </div>
                      <h5 className="font-bold text-xs text-[#0F172A] truncate">{step.title}</h5>
                      <p className="text-[11px] font-mono text-[#2563EB] font-semibold">{step.stats}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Feature Highlights Grid */}
      <section id="features" className="py-20 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB] bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
              Fonctionnalités Clés
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A]">
              Tout ce dont vous avez besoin pour maximiser votre chiffre d&apos;affaires
            </h2>
            <p className="text-sm sm:text-base text-[#64748B]">
              Une suite complète d&apos;outils conçue spécialement pour l&apos;entrepreneur moderne.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Funnel Builder Visuel',
                desc: 'Organisez vos étapes en quelques clics : Landing, Capture, Vente, Checkout, Upsell et Remerciement.',
                icon: Layers,
              },
              {
                title: 'Éditeur Drag & Drop Intuitif',
                desc: 'Glissez-déposez des blocs pour construire vos pages. Modifiez les textes, polices, couleurs et espacements sans coder.',
                icon: MousePointerClick,
              },
              {
                title: 'Assistant IA Copywriting AIDA',
                desc: 'Générez des argumentaires de vente percutants adaptés avec structures persuasives AIDA et PAS.',
                icon: Sparkles,
              },
              {
                title: 'Passerelles Mobile Money',
                desc: 'Encaissez directement via Wave, Orange Money, MTN MoMo, Chariow, Stripe ou Carte Bancaire en multidevises.',
                icon: Smartphone,
              },
              {
                title: 'Upsell & Order Bump 1-Click',
                desc: 'Augmentez instantanément la valeur moyenne de vos commandes avec des offres complémentaires exclusives.',
                icon: TrendingUp,
              },
              {
                title: 'CRM Contacts & Analytics',
                desc: 'Suivez vos visiteurs, vos leads capturés, vos taux de conversion et exportez vos données clients.',
                icon: BarChart3,
              }
            ].map((f, i) => {
              const Icon = f.icon;
              return (
                <div
                  key={i}
                  className="p-6 sm:p-8 rounded-2xl border border-slate-200 bg-white hover:border-[#2563EB] hover:shadow-md transition-all group"
                >
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 bg-blue-50 text-[#2563EB] border border-blue-200 group-hover:scale-105 transition-transform">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-[#0F172A] mb-2">{f.title}</h3>
                  <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Funnel Builder Deep Dive */}
      <section id="builder" className="py-20 bg-[#0F172A] text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <span className="text-xs font-bold uppercase tracking-wider text-[#60A5FA] bg-blue-950/80 px-3 py-1 rounded-full border border-blue-800">
                Architecture de Tunnel
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                Construisez un parcours client fluide et irrésistible
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Connectez vos pages entre elles sans complication. Définissez les actions des boutons, 
                gérez les redirections conditionnelles sur les Upsells et visualisez vos flux de conversion d&apos;un seul coup d&apos;œil.
              </p>

              <div className="space-y-3">
                {[
                  '6 types d\'étapes pré-paramétrées (Landing, Opt-in, Vente, Checkout, Upsell, Merci)',
                  'Duplication, réorganisation et renommage instantanés',
                  'Aperçu miniature et statistiques par étape (visiteurs, conversions, taux)',
                  'Publication en 1-clic avec nom de domaine personnalisé'
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3 text-xs sm:text-sm text-slate-200">
                    <div className="w-5 h-5 rounded-full bg-blue-500/20 text-[#60A5FA] flex items-center justify-center font-bold text-xs shrink-0">
                      ✓
                    </div>
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <Link
                  href="/funnels/new"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#2563EB] hover:bg-blue-700 active:scale-98 text-white text-sm font-bold rounded-xl shadow-lg shadow-blue-600/30 transition-all"
                >
                  <span>Créer mon premier tunnel</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-xl space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <span className="text-xs font-bold text-slate-300">Timeline du Funnel Builder</span>
                <span className="text-xs text-emerald-400 font-bold">5 étapes actives</span>
              </div>

              <div className="space-y-3">
                {[
                  { num: '01', name: 'Page de Capture E-book', type: 'Opt-in', conv: '19.1%' },
                  { num: '02', name: 'Page de Vente Offre', type: 'Sales Page', conv: '18.3%' },
                  { num: '03', name: 'Checkout Mobile Money', type: 'Commande', conv: '65.8%' },
                  { num: '04', name: 'Upsell VIP 1-Click', type: 'Upsell', conv: '34.5%' },
                  { num: '05', name: 'Confirmation & Accès', type: 'Remerciement', conv: '100%' }
                ].map(step => (
                  <div key={step.num} className="p-3.5 bg-slate-950/80 rounded-xl border border-slate-800 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="w-7 h-7 rounded-lg bg-[#2563EB]/20 text-[#60A5FA] font-bold text-xs flex items-center justify-center">
                        {step.num}
                      </span>
                      <div>
                        <h5 className="text-xs font-bold text-white">{step.name}</h5>
                        <span className="text-[10px] text-slate-400">{step.type}</span>
                      </div>
                    </div>
                    <span className="text-xs font-mono text-emerald-400 font-bold">
                      {step.conv} conversion
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Payment Gateways Section */}
      <section id="payment" className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB] bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
              Paiements & Encaissements
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A]">
              Encaissez facilement avec Wave, Orange Money et MoMo
            </h2>
            <p className="text-sm sm:text-base text-[#64748B]">
              Éliminez les abandons de panier en proposant les moyens de paiement préférés de vos clients.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { name: 'Wave', desc: 'Paiement instantané par QR Code et numéro direct', tag: 'Côte d\'Ivoire & Sénégal' },
              { name: 'Orange Money', desc: 'Encaissement automatique avec validation OTP', tag: 'Zone UEMOA & CEMAC' },
              { name: 'MTN Mobile Money', desc: 'Paiement rapide sur tout le réseau MoMo', tag: 'Afrique de l\'Ouest & Centrale' },
              { name: 'Cartes & Stripe', desc: 'Visa, Mastercard et devises internationales', tag: 'International' },
            ].map((gw, idx) => (
              <div key={idx} className="p-6 rounded-2xl border border-slate-200 bg-slate-50/60 space-y-3 text-left">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#2563EB] bg-blue-50 px-2 py-0.5 rounded">
                  {gw.tag}
                </span>
                <h4 className="font-extrabold text-base text-[#0F172A]">{gw.name}</h4>
                <p className="text-xs text-[#64748B] leading-relaxed">{gw.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-[#F1F5F9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB] bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
              Tarification Transparente
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A]">
              Un investissement rentabilisé dès votre première vente
            </h2>
            <p className="text-sm sm:text-base text-[#64748B]">
              Choisissez le forfait adapté à la taille de votre activité. Sans engagement.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Starter',
                price: '15 000 FCFA',
                period: '/ mois',
                desc: 'Idéal pour lancer son premier produit ou formation en ligne.',
                features: [
                  'Jusqu\'à 3 Tunnels de vente',
                  'Visiteurs illimités',
                  'Passerelles Mobile Money',
                  'Éditeur Drag & Drop complet',
                  'Support par E-mail'
                ],
                popular: false,
                cta: 'Commencer en Starter'
              },
              {
                name: 'Pro',
                price: '35 000 FCFA',
                period: '/ mois',
                desc: 'Pour les créateurs et e-commerçants qui veulent scaler rapidement.',
                features: [
                  'Tunnels de vente illimités',
                  'Module Upsell 1-Click & Order Bumps',
                  'Assistant IA Copywriter',
                  'Domaines personnalisés illimités',
                  'Passerelles Wave, OM, MoMo, Stripe',
                  'Assistance prioritaire 7j/7'
                ],
                popular: true,
                cta: 'Choisir le Plan Pro'
              },
              {
                name: 'Entreprise & Agence',
                price: '75 000 FCFA',
                period: '/ mois',
                desc: 'Pour les agences digitales gérant plusieurs clients et gros volumes.',
                features: [
                  'Tout du plan Pro',
                  'Gestion multi-comptes',
                  'Sous-comptes clients illimités',
                  'Accompagnement mensuel',
                  'Templates exclusifs sur-mesure'
                ],
                popular: false,
                cta: 'Contacter l\'équipe Agence'
              }
            ].map((plan, idx) => (
              <div
                key={idx}
                className={`p-8 rounded-2xl transition-all relative flex flex-col justify-between ${
                  plan.popular
                    ? 'bg-[#0F172A] text-white shadow-xl ring-2 ring-[#2563EB] scale-105 z-10'
                    : 'bg-white text-[#0F172A] border border-slate-200 shadow-sm'
                }`}
              >
                {plan.popular && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#2563EB] text-white text-[11px] font-bold uppercase tracking-wider px-3.5 py-1 rounded-full shadow-sm">
                    Recommandé
                  </span>
                )}

                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold">{plan.name}</h3>
                  </div>
                  <p className={`text-xs mb-6 ${plan.popular ? 'text-slate-300' : 'text-[#64748B]'}`}>{plan.desc}</p>
                  
                  <div className="mb-6">
                    <span className="text-3xl sm:text-4xl font-extrabold">{plan.price}</span>
                    <span className={`text-xs ml-1 ${plan.popular ? 'text-slate-400' : 'text-[#64748B]'}`}>{plan.period}</span>
                  </div>

                  <div className="space-y-3 mb-8 text-xs">
                    {plan.features.map((feat, i) => (
                      <div key={i} className="flex items-center gap-2.5">
                        <Check className={`w-4 h-4 shrink-0 ${plan.popular ? 'text-[#60A5FA]' : 'text-[#2563EB]'}`} />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <Link
                  href="/dashboard"
                  className={`w-full py-3.5 rounded-xl text-center text-xs font-bold transition-all ${
                    plan.popular
                      ? 'bg-[#2563EB] hover:bg-blue-700 text-white shadow-md shadow-blue-600/30'
                      : 'bg-slate-100 hover:bg-slate-200 text-[#0F172A]'
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 bg-white border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB] bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
              Questions Fréquentes
            </span>
            <h2 className="text-3xl font-extrabold text-[#0F172A]">Tout ce que vous devez savoir</h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className="border border-slate-200 rounded-xl overflow-hidden bg-slate-50/50 transition-all"
              >
                <button
                  onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                  className="w-full p-5 text-left font-bold text-sm text-[#0F172A] flex items-center justify-between hover:bg-slate-100/80 transition-colors"
                >
                  <span>{faq.q}</span>
                  <ChevronRight className={`w-4 h-4 text-[#64748B] transition-transform ${activeFaq === i ? 'rotate-90 text-[#2563EB]' : ''}`} />
                </button>
                {activeFaq === i && (
                  <div className="p-5 pt-0 text-xs sm:text-sm text-[#64748B] leading-relaxed border-t border-slate-200/60 bg-white">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Banner */}
      <section className="py-16 bg-[#0F172A] text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Prêt à multiplier vos ventes en ligne ?
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto">
            Rejoignez les entrepreneurs qui utilisent Funnel Boost pour automatiser leurs tunnels de vente.
          </p>
          <div className="pt-2">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2.5 px-8 py-4 bg-[#2563EB] hover:bg-blue-700 text-white font-bold text-base rounded-xl shadow-xl transition-all active:scale-98"
            >
              <span>Accéder à l&apos;application</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      <LandingFooter />
    </div>
  );
}
