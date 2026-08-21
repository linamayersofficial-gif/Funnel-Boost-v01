'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { LandingNavbar } from '@/components/navigation/LandingNavbar';
import { LandingFooter } from '@/components/navigation/LandingFooter';
import { 
  Zap, 
  ArrowRight, 
  Sparkles, 
  CheckCircle2, 
  CreditCard, 
  Smartphone, 
  Layers, 
  TrendingUp, 
  MousePointerClick, 
  ShieldCheck, 
  Play, 
  Users, 
  Check, 
  Flame, 
  Globe, 
  ChevronRight,
  HelpCircle,
  BarChart3,
  Lock,
  ArrowUpRight
} from 'lucide-react';
import { motion } from 'motion/react';

export default function LandingPage() {
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [selectedDemoTab, setSelectedDemoTab] = useState<'funnel' | 'editor' | 'payment'>('funnel');

  const faqs = [
    {
      q: "Funnel Boost fonctionne-t-il avec Wave, Orange Money et MTN MoMo ?",
      a: "Oui, absolument ! Funnel Boost intègre nativement la passerelle Chariow ainsi que les paiements Mobile Money directs (Wave, Orange Money, MTN Mobile Money) pour encaisser facilement en FCFA dans toute la zone francophone."
    },
    {
      q: "Ai-je besoin de compétences en programmation pour créer mon tunnel ?",
      a: "Aucune ! Notre éditeur visuel Drag & Drop et nos modèles pré-conçus vous permettent de construire un tunnel de vente professionnel et optimisé en moins de 15 minutes."
    },
    {
      q: "Qu'est-ce que l'Assistant IA Copywriter inclus ?",
      a: "Notre intelligence artificielle spécialisée génère pour vous des textes de vente hautement persuasifs (structures AIDA et PAS), adaptés aux réalités du marché africain (urgences locales, livraison à domicile, prix en FCFA)."
    },
    {
      q: "Puis-je connecter mon propre nom de domaine personnalisé ?",
      a: "Oui, vous pouvez connecter vos domaines (ex: tunnel.votresite.com) avec certificat SSL gratuit inclus sur tous nos plans."
    },
    {
      q: "Comment fonctionne le système d'Upsell 1-Click ?",
      a: "Dès qu'un client valide son premier achat sur le Checkout, une page d'offre VIP s'affiche instantanément. S'il clique sur 'Oui', le montant additionnel est ajouté en un clic sans qu'il doive ressaisir ses informations."
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col selection:bg-indigo-500 selection:text-white">
      <LandingNavbar />

      {/* Hero Section */}
      <section className="relative pt-12 pb-20 sm:pt-20 sm:pb-28 overflow-hidden bg-gradient-to-b from-indigo-50/50 via-white to-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-4xl mx-auto space-y-6">
            {/* Pill Badge */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200/80 text-xs sm:text-sm font-bold shadow-xs"
            >
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span>La Plateforme SaaS N°1 de Tunnels de Vente en Afrique Francophone</span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-950 leading-[1.08]"
            >
              Créez des tunnels de vente{' '}
              <span className="text-indigo-600 underline decoration-indigo-300 decoration-wavy decoration-2">
                qui convertissent
              </span>{' '}
              et encaissez en 1-Clic.
            </motion.h1>

            {/* Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-base sm:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed"
            >
              Bâtissez vos pages de capture, offres de vente, formulaires de commande 
              <strong className="text-slate-900 font-semibold"> Mobile Money (Wave, Orange, MoMo, Chariow) </strong> 
              et Upsells sans aucune ligne de code.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2"
            >
              <Link
                href="/signup"
                className="w-full sm:w-auto px-8 py-4 bg-indigo-600 hover:bg-indigo-700 active:scale-98 text-white font-extrabold text-base rounded-2xl shadow-xl shadow-indigo-600/25 transition-all flex items-center justify-center gap-2.5"
              >
                <span>Commencer gratuitement (14 jours offerts)</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/dashboard"
                className="w-full sm:w-auto px-6 py-4 bg-white hover:bg-slate-100 text-slate-800 font-bold text-base rounded-2xl border border-slate-200 shadow-sm transition-all flex items-center justify-center gap-2"
              >
                <Play className="w-4 h-4 text-indigo-600 fill-indigo-600" />
                <span>Explorer le Dashboard Démo</span>
              </Link>
            </motion.div>

            {/* Trust Badges */}
            <div className="pt-6 flex flex-wrap items-center justify-center gap-6 text-xs font-semibold text-slate-500">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Aucune carte bancaire requise</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Chariow & Wave intégrés</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Support WhatsApp 7j/7</span>
              </div>
            </div>
          </div>

          {/* Interactive SaaS App Visual Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-14 max-w-5xl mx-auto rounded-3xl bg-slate-900 p-2 sm:p-3 shadow-2xl border border-slate-800"
          >
            {/* Window Top Controls */}
            <div className="px-4 py-2.5 flex items-center justify-between border-b border-slate-800/80">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                <span className="ml-2 text-xs font-mono text-slate-400">funnelboost.app/builder/demo-preview</span>
              </div>

              <div className="flex items-center gap-2">
                {(['funnel', 'editor', 'payment'] as const).map(tab => (
                  <button
                    key={tab}
                    onClick={() => setSelectedDemoTab(tab)}
                    className={`px-3 py-1 text-xs font-bold rounded-lg transition-colors ${
                      selectedDemoTab === tab
                        ? 'bg-indigo-600 text-white'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {tab === 'funnel' ? '1. Structure Tunnel' : tab === 'editor' ? '2. Éditeur Visuel' : '3. Checkout Mobile Money'}
                  </button>
                ))}
              </div>
            </div>

            {/* Screen Content Simulator */}
            <div className="bg-slate-950 rounded-2xl p-6 sm:p-8 min-h-[380px] text-white">
              {selectedDemoTab === 'funnel' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-lg font-bold text-white">Tunnel : Pack E-commerce Pro Afrique</h4>
                      <p className="text-xs text-slate-400">Parcours client 5 étapes haute conversion</p>
                    </div>
                    <span className="px-3 py-1 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-full text-xs font-bold">
                      Taux de conversion : 19.1%
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
                    {[
                      { num: 1, title: 'Opt-in Ebook', type: 'Capture', stats: '14 850 vues', color: 'border-blue-500/50 bg-blue-950/40' },
                      { num: 2, title: 'Page de Vente', type: 'Sales Page', stats: '2 840 vues', color: 'border-amber-500/50 bg-amber-950/40' },
                      { num: 3, title: 'Checkout MoMo', type: 'Paiement', stats: '520 commandes', color: 'border-emerald-500/50 bg-emerald-950/40' },
                      { num: 4, title: 'Upsell VIP', type: '1-Click Up', stats: '118 acceptés', color: 'border-violet-500/50 bg-violet-950/40' },
                      { num: 5, title: 'Remerciement', type: 'Accès VIP', stats: '100% satisfaits', color: 'border-teal-500/50 bg-teal-950/40' },
                    ].map(step => (
                      <div key={step.num} className={`p-4 rounded-xl border ${step.color} text-center space-y-1.5`}>
                        <span className="text-[10px] font-extrabold uppercase text-slate-400">Étape {step.num}</span>
                        <h5 className="font-bold text-xs text-white truncate">{step.title}</h5>
                        <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-white/10 text-slate-300">
                          {step.type}
                        </span>
                        <p className="text-[11px] font-mono text-emerald-400 pt-1">{step.stats}</p>
                      </div>
                    ))}
                  </div>

                  <div className="pt-2 flex justify-center">
                    <Link
                      href="/funnels/funnel-1"
                      className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold flex items-center gap-2"
                    >
                      <span>Ouvrir ce tunnel dans le Builder</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              )}

              {selectedDemoTab === 'editor' && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
                  <div className="space-y-3">
                    <span className="text-xs font-extrabold uppercase text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded">
                      Éditeur Drag & Drop
                    </span>
                    <h4 className="text-xl font-bold">Personnalisez chaque bloc en temps réel</h4>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Ajoutez des titres, vidéos, formulaires de capture, comptes à rebours et témoignages sans coder.
                    </p>
                    <div className="space-y-1.5 text-xs text-slate-300">
                      <div className="flex items-center gap-2">✓ Rendu Responsive Desktop, Tablette et Mobile</div>
                      <div className="flex items-center gap-2">✓ Connexion instantanée des boutons vers l&apos;étape suivante</div>
                      <div className="flex items-center gap-2">✓ Assistant IA Copywriting AIDA intégré</div>
                    </div>
                  </div>

                  <div className="md:col-span-2 bg-slate-900 p-4 rounded-xl border border-slate-800 space-y-3">
                    <div className="flex items-center justify-between text-xs text-slate-400 border-b border-slate-800 pb-2">
                      <span>Aperçu Page de Vente Mobile Money</span>
                      <span className="text-indigo-400 font-mono">375px Mobile Viewport</span>
                    </div>
                    <div className="p-4 bg-slate-950 rounded-lg border border-slate-800 space-y-2 text-center">
                      <span className="text-[10px] font-bold uppercase bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded-full">
                        🔥 Offre Limitée
                      </span>
                      <h5 className="font-bold text-sm text-white">Le Système Funnel Boost Pro Clé En Main</h5>
                      <div className="p-2.5 bg-slate-900 rounded-lg text-xs font-mono text-emerald-400">
                        25 000 FCFA • Paiement Wave / Orange / MoMo
                      </div>
                      <button className="w-full py-2 bg-emerald-600 text-white rounded-lg text-xs font-bold">
                        Acheter Maintenant en 1-Clic
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {selectedDemoTab === 'payment' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
                  <div className="space-y-3">
                    <span className="text-xs font-extrabold uppercase text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded">
                      Mobile Money Direct
                    </span>
                    <h4 className="text-xl font-bold">Encaissez instantanément avec Wave, Orange Money et Chariow</h4>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Fini les paniers abandonnés à cause des cartes bancaires. Vos clients règlent directement avec leur numéro de téléphone.
                    </p>
                    <div className="grid grid-cols-2 gap-2 text-xs font-bold">
                      <div className="p-2 rounded-lg bg-cyan-950/60 border border-cyan-500/30 text-cyan-300">
                        Wave Côte d&apos;Ivoire & Sénégal
                      </div>
                      <div className="p-2 rounded-lg bg-orange-950/60 border border-orange-500/30 text-orange-300">
                        Orange Money OM
                      </div>
                      <div className="p-2 rounded-lg bg-yellow-950/60 border border-yellow-500/30 text-yellow-300">
                        MTN Mobile Money
                      </div>
                      <div className="p-2 rounded-lg bg-indigo-950/60 border border-indigo-500/30 text-indigo-300">
                        Chariow Checkout
                      </div>
                    </div>
                  </div>

                  <div className="p-5 bg-slate-900 rounded-2xl border border-slate-800 space-y-3">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-bold text-white">Commande Sécurisée</span>
                      <span className="text-emerald-400 font-extrabold">25 000 FCFA</span>
                    </div>
                    <div className="p-3 bg-slate-950 rounded-xl text-xs space-y-2 border border-slate-800">
                      <p className="text-slate-400 text-[11px]">Entrez votre numéro pour payer :</p>
                      <input
                        type="text"
                        readOnly
                        value="+225 07 48 29 10 33"
                        className="w-full px-3 py-1.5 bg-slate-900 border border-slate-700 rounded-lg font-mono text-emerald-400 text-xs"
                      />
                      <button className="w-full py-2 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-extrabold rounded-lg text-xs">
                        Valider le Paiement Wave
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Feature Highlights Grid */}
      <section id="features" className="py-20 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-extrabold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-200">
              Fonctionnalités Clés
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950">
              Tout ce dont vous avez besoin pour maximiser votre chiffre d&apos;affaires
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Une suite complète d&apos;outils conçue spécialement pour l&apos;entrepreneur moderne.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Funnel Builder Visuel',
                desc: 'Organisez vos étapes en quelques clics : Landing, Capture, Vente, Checkout, Upsell et Remerciement.',
                icon: Layers,
                color: 'text-indigo-600 bg-indigo-50 border-indigo-100'
              },
              {
                title: 'Éditeur Drag & Drop Intuitif',
                desc: 'Glissez-déposez des blocs pour construire vos pages. Modifiez les textes, polices, couleurs et espacements sans coder.',
                icon: MousePointerClick,
                color: 'text-emerald-600 bg-emerald-50 border-emerald-100'
              },
              {
                title: 'Assistant IA Copywriting AIDA',
                desc: 'Générez des argumentaires de vente percutants adaptés au marché francophone avec prix en FCFA et livraison locale.',
                icon: Sparkles,
                color: 'text-amber-600 bg-amber-50 border-amber-100'
              },
              {
                title: 'Passerelles Mobile Money',
                desc: 'Encaissez directement via Wave, Orange Money, MTN MoMo, Chariow, Stripe ou Carte Bancaire en multidevises.',
                icon: Smartphone,
                color: 'text-cyan-600 bg-cyan-50 border-cyan-100'
              },
              {
                title: 'Upsell & Order Bump 1-Click',
                desc: 'Augmentez instantanément la valeur moyenne de vos commandes avec des offres complémentaires exclusives.',
                icon: TrendingUp,
                color: 'text-violet-600 bg-violet-50 border-violet-100'
              },
              {
                title: 'CRM Contacts & Analytics',
                desc: 'Suivez vos visiteurs, vos leads capturés, vos taux de conversion et exportez vos données clients vers WhatsApp.',
                icon: BarChart3,
                color: 'text-rose-600 bg-rose-50 border-rose-100'
              }
            ].map((f, i) => {
              const Icon = f.icon;
              return (
                <div
                  key={i}
                  className="p-6 sm:p-8 rounded-2xl border border-slate-200 bg-slate-50/50 hover:bg-white hover:shadow-xl hover:border-indigo-200 transition-all group"
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 border ${f.color} group-hover:scale-110 transition-transform`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{f.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Funnel Builder Deep Dive */}
      <section id="builder" className="py-20 bg-slate-900 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <span className="text-xs font-extrabold uppercase tracking-wider text-indigo-400 bg-indigo-950 px-3 py-1 rounded-full border border-indigo-800">
                Architecture de Tunnel
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                Construisez un parcours client fluide et irrésistible
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Connectez vos pages entre elles sans complication. Définissez les actions des boutons, 
                gérez les redirections conditionnelles sur les Upsells (Oui ➔ Étape A / Non ➔ Étape B) 
                et visualisez vos flux de conversion d&apos;un seul coup d&apos;œil.
              </p>

              <div className="space-y-3">
                {[
                  '6 types d\'étapes pré-paramétrées (Landing, Opt-in, Vente, Checkout, Upsell, Merci)',
                  'Duplication, réorganisation et renommage instantanés',
                  'Aperçu miniature et statistiques par étape (visiteurs, conversions, taux)',
                  'Publication en 1-clic avec URL personnalisée ou domaine propre'
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3 text-xs sm:text-sm text-slate-200">
                    <div className="w-5 h-5 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold text-xs shrink-0">
                      ✓
                    </div>
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <Link
                  href="/funnels/new"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-indigo-600 hover:bg-indigo-700 active:scale-98 text-white text-sm font-bold rounded-xl shadow-lg shadow-indigo-600/30 transition-all"
                >
                  <span>Créer mon premier tunnel</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="bg-slate-950 p-6 rounded-3xl border border-slate-800 shadow-2xl space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <span className="text-xs font-bold text-slate-400">Timeline du Funnel Builder</span>
                <span className="text-xs text-emerald-400 font-bold">5 étapes actives</span>
              </div>

              <div className="space-y-3">
                {[
                  { num: '01', name: 'Page de Capture E-book', type: 'Opt-in', conv: '19.1%' },
                  { num: '02', name: 'Page de Vente Vidéo', type: 'Sales Page', conv: '18.3%' },
                  { num: '03', name: 'Checkout Mobile Money', type: 'Commande', conv: '65.8%' },
                  { num: '04', name: 'Upsell VIP 1-Click (+45k FCFA)', type: 'Upsell', conv: '34.5%' },
                  { num: '05', name: 'Confirmation & Accès WhatsApp', type: 'Remerciement', conv: '100%' }
                ].map(step => (
                  <div key={step.num} className="p-3.5 bg-slate-900 hover:bg-slate-800/80 rounded-xl border border-slate-800 flex items-center justify-between transition-colors">
                    <div className="flex items-center gap-3">
                      <span className="w-7 h-7 rounded-lg bg-indigo-600/30 text-indigo-400 font-bold text-xs flex items-center justify-center">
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

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-extrabold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-200">
              Tarification Transparente
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950">
              Un investissement rentabilisé dès votre première vente
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Choisissez le forfait adapté à la taille de votre business. Sans engagement.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Starter',
                price: '15 000 FCFA',
                period: '/ mois (ou 25 €)',
                desc: 'Idéal pour lancer son premier produit ou formation en ligne.',
                features: [
                  'Jusqu\'à 3 Tunnels de vente',
                  'Visiteurs illimités',
                  'Passerelle Mobile Money (Wave, Orange, MoMo)',
                  'Éditeur Drag & Drop complet',
                  'Support par E-mail'
                ],
                popular: false,
                cta: 'Commencer en Starter'
              },
              {
                name: 'Pro',
                price: '35 000 FCFA',
                period: '/ mois (ou 55 €)',
                desc: 'Pour les créateurs et e-commerçants qui veulent scaler rapidement.',
                features: [
                  'Tunnels de vente illimités',
                  'Module Upsell 1-Click & Order Bumps',
                  'Assistant IA Copywriter illimité',
                  'Domaines personnalisés illimités',
                  'Intégration Chariow & Stripe',
                  'Assistance VIP WhatsApp 7j/7'
                ],
                popular: true,
                cta: 'Choisir le Plan Pro (Recommandé)'
              },
              {
                name: 'Entreprise & Agence',
                price: '75 000 FCFA',
                period: '/ mois (ou 115 €)',
                desc: 'Pour les agences digitales gérant plusieurs clients et gros volumes.',
                features: [
                  'Tout du plan Pro',
                  'Multi-comptes et gestion d\'équipe',
                  'Sous-comptes clients illimités',
                  'Accompagnement 1-on-1 mensuel',
                  'Templates exclusifs sur-mesure'
                ],
                popular: false,
                cta: 'Contacter l\'équipe Agence'
              }
            ].map((plan, idx) => (
              <div
                key={idx}
                className={`p-8 rounded-3xl transition-all relative flex flex-col justify-between ${
                  plan.popular
                    ? 'bg-slate-900 text-white shadow-2xl ring-2 ring-indigo-500 scale-105 z-10'
                    : 'bg-white text-slate-900 border border-slate-200 shadow-md'
                }`}
              >
                {plan.popular && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-amber-500 to-indigo-600 text-white text-[11px] font-extrabold uppercase tracking-wider px-3.5 py-1 rounded-full shadow-md">
                    ⭐ Le Choix Préféré
                  </span>
                )}

                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold">{plan.name}</h3>
                  </div>
                  <p className={`text-xs mb-6 ${plan.popular ? 'text-slate-300' : 'text-slate-500'}`}>{plan.desc}</p>
                  
                  <div className="mb-6">
                    <span className="text-3xl sm:text-4xl font-extrabold">{plan.price}</span>
                    <span className={`text-xs ml-1 ${plan.popular ? 'text-slate-400' : 'text-slate-500'}`}>{plan.period}</span>
                  </div>

                  <div className="space-y-3 mb-8 text-xs">
                    {plan.features.map((feat, i) => (
                      <div key={i} className="flex items-center gap-2.5">
                        <Check className={`w-4 h-4 shrink-0 ${plan.popular ? 'text-emerald-400' : 'text-emerald-600'}`} />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <Link
                  href="/signup"
                  className={`w-full py-3.5 rounded-xl text-center text-xs font-bold transition-all ${
                    plan.popular
                      ? 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-600/30'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-800'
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
            <span className="text-xs font-extrabold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-200">
              Questions Fréquentes
            </span>
            <h2 className="text-3xl font-extrabold text-slate-950">Tout ce que vous devez savoir</h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className="border border-slate-200 rounded-2xl overflow-hidden bg-slate-50/50 transition-all"
              >
                <button
                  onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                  className="w-full p-5 text-left font-bold text-sm text-slate-900 flex items-center justify-between hover:bg-slate-100 transition-colors"
                >
                  <span>{faq.q}</span>
                  <ChevronRight className={`w-4 h-4 text-slate-500 transition-transform ${activeFaq === i ? 'rotate-90 text-indigo-600' : ''}`} />
                </button>
                {activeFaq === i && (
                  <div className="p-5 pt-0 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-200/60 bg-white">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Banner */}
      <section className="py-16 bg-gradient-to-r from-indigo-900 via-indigo-800 to-slate-950 text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Prêt à multiplier vos ventes en ligne ?
          </h2>
          <p className="text-sm sm:text-base text-indigo-200 max-w-xl mx-auto">
            Rejoignez des centaines d&apos;entrepreneurs qui utilisent Funnel Boost pour automatiser leurs ventes.
          </p>
          <div className="pt-2">
            <Link
              href="/signup"
              className="inline-flex items-center gap-2.5 px-8 py-4 bg-white hover:bg-slate-100 text-indigo-950 font-extrabold text-base rounded-2xl shadow-2xl transition-all active:scale-98"
            >
              <span>Créer mon compte gratuit</span>
              <ArrowRight className="w-5 h-5 text-indigo-600" />
            </Link>
          </div>
        </div>
      </section>

      <LandingFooter />
    </div>
  );
}
