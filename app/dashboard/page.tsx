'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { DashboardLayout } from '@/components/navigation/DashboardLayout';
import { useFunnel } from '@/lib/store';
import { formatCurrency } from '@/lib/mockData';
import { 
  Plus, 
  TrendingUp, 
  Users, 
  Layers, 
  CreditCard, 
  ArrowUpRight, 
  ExternalLink, 
  Copy, 
  Check, 
  Eye, 
  MoreVertical, 
  Sparkles, 
  ArrowRight,
  ShieldCheck,
  Smartphone,
  Calendar,
  Filter,
  CheckCircle2,
  Clock
} from 'lucide-react';
import { SharePublishModal } from '@/components/modals/SharePublishModal';
import { Funnel } from '@/types/funnel';

export default function DashboardPage() {
  const { 
    funnels, 
    contacts, 
    orders, 
    stats, 
    openCreateFunnelModal, 
    showToast,
    duplicateFunnel,
    deleteFunnel
  } = useFunnel();

  const [period, setPeriod] = useState<'7d' | '30d' | '90d'>('30d');
  const [selectedFunnelForShare, setSelectedFunnelForShare] = useState<Funnel | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyLink = (funnel: Funnel) => {
    const url = `https://demo.funnelboost.app/${funnel.slug}`;
    navigator.clipboard.writeText(url);
    setCopiedId(funnel.id);
    showToast({
      type: 'success',
      title: 'Lien copié !',
      message: `L'adresse du tunnel "${funnel.name}" a été copiée.`
    });
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Welcome Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">
                Bonjour, Alex ! 👋
              </h1>
              <span className="px-2.5 py-0.5 bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold rounded-full">
                Plan Pro Actif
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-500">
              Voici les performances de vos tunnels de vente sur les 30 derniers jours.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/templates"
              className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl flex items-center gap-2 transition-colors"
            >
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span>Modèles Prêts à l&apos;emploi</span>
            </Link>
            <button
              onClick={openCreateFunnelModal}
              className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 active:scale-98 text-white text-xs font-bold rounded-xl shadow-md shadow-indigo-600/20 flex items-center gap-2 transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Nouveau Tunnel</span>
            </button>
          </div>
        </div>

        {/* 4 Main KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {/* Revenue */}
          <div className="p-5 sm:p-6 bg-white rounded-3xl border border-slate-200/80 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Chiffre d&apos;Affaires Total
              </span>
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
                <CreditCard className="w-5 h-5" />
              </div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-slate-950">
                {formatCurrency(stats.totalRevenue, 'FCFA')}
              </div>
              <div className="flex items-center gap-1.5 text-xs text-emerald-600 font-bold mt-1">
                <TrendingUp className="w-3.5 h-3.5" />
                <span>+24.8% vs mois dernier</span>
              </div>
            </div>
          </div>

          {/* Conversion Rate */}
          <div className="p-5 sm:p-6 bg-white rounded-3xl border border-slate-200/80 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Taux de Conversion Global
              </span>
              <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
                <TrendingUp className="w-5 h-5" />
              </div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-slate-950">
                {stats.conversionRate}%
              </div>
              <div className="flex items-center gap-1.5 text-xs text-indigo-600 font-bold mt-1">
                <span>Moyenne industrie : 3.5% (Performant)</span>
              </div>
            </div>
          </div>

          {/* Active Funnels */}
          <div className="p-5 sm:p-6 bg-white rounded-3xl border border-slate-200/80 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Tunnels Actifs
              </span>
              <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
                <Layers className="w-5 h-5" />
              </div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-slate-950">
                {stats.activeFunnels} / {stats.totalFunnels}
              </div>
              <div className="flex items-center gap-1 text-xs text-slate-500 font-medium mt-1">
                <span>{funnels.filter(f => f.status === 'published').length} en ligne avec Chariow</span>
              </div>
            </div>
          </div>

          {/* Contacts / Leads */}
          <div className="p-5 sm:p-6 bg-white rounded-3xl border border-slate-200/80 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Contacts & Leads
              </span>
              <div className="w-10 h-10 rounded-xl bg-cyan-50 text-cyan-600 flex items-center justify-center font-bold">
                <Users className="w-5 h-5" />
              </div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-slate-950">
                {stats.totalContacts.toLocaleString('fr-FR')}
              </div>
              <div className="flex items-center gap-1.5 text-xs text-emerald-600 font-bold mt-1">
                <TrendingUp className="w-3.5 h-3.5" />
                <span>+142 nouveaux cette semaine</span>
              </div>
            </div>
          </div>
        </div>

        {/* Visual Chart & Quick Stats Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Revenue Chart Box */}
          <div className="lg:col-span-2 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="font-bold text-base text-slate-900">Évolution des Revenus & Visiteurs</h3>
                <p className="text-xs text-slate-500">Paiements Mobile Money et cartes bancaires enregistrés</p>
              </div>

              {/* Period tabs */}
              <div className="flex items-center bg-slate-100 p-1 rounded-xl text-xs font-bold text-slate-600">
                {(['7d', '30d', '90d'] as const).map(p => (
                  <button
                    key={p}
                    onClick={() => setPeriod(p)}
                    className={`px-3 py-1 rounded-lg transition-colors ${
                      period === p ? 'bg-white text-indigo-600 shadow-2xs' : 'hover:text-slate-900'
                    }`}
                  >
                    {p === '7d' ? '7 Jours' : p === '30d' ? '30 Jours' : '3 Mois'}
                  </button>
                ))}
              </div>
            </div>

            {/* Visual Bars Simulation */}
            <div className="space-y-4 pt-2">
              <div className="h-56 flex items-end gap-2 sm:gap-4 pt-8 pb-2 border-b border-slate-100">
                {[
                  { label: 'Lun', height: '40%', rev: '480k', vis: '1.2k' },
                  { label: 'Mar', height: '65%', rev: '820k', vis: '2.1k' },
                  { label: 'Mer', height: '55%', rev: '690k', vis: '1.8k' },
                  { label: 'Jeu', height: '85%', rev: '1.2M', vis: '3.4k' },
                  { label: 'Ven', height: '95%', rev: '1.45M', vis: '4.2k' },
                  { label: 'Sam', height: '75%', rev: '980k', vis: '2.9k' },
                  { label: 'Dim', height: '90%', rev: '1.3M', vis: '3.8k' },
                ].map((bar, idx) => (
                  <div key={idx} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group cursor-pointer">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity text-[10px] font-bold text-indigo-700 bg-indigo-50 px-1.5 py-0.5 rounded shadow-2xs">
                      {bar.rev}
                    </div>
                    <div
                      className="w-full max-w-[36px] bg-gradient-to-t from-indigo-600 to-indigo-400 group-hover:from-indigo-700 group-hover:to-indigo-500 rounded-t-xl transition-all shadow-xs"
                      style={{ height: bar.height }}
                    />
                    <span className="text-[11px] font-semibold text-slate-400 group-hover:text-slate-700">
                      {bar.label}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-indigo-600" />
                    <span className="font-medium">Chiffre d&apos;affaires (FCFA)</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-cyan-400" />
                    <span className="font-medium">Trafic Visiteurs</span>
                  </div>
                </div>
                <span className="font-semibold text-slate-700">Moyenne quotidienne : 990 000 FCFA</span>
              </div>
            </div>
          </div>

          {/* Payment breakdown / Mobile Money status */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-5 flex flex-col justify-between">
            <div>
              <h3 className="font-bold text-base text-slate-900">Répartition des Encaissements</h3>
              <p className="text-xs text-slate-500">Moyens de paiements préférés de vos acheteurs</p>

              <div className="space-y-3.5 mt-5 text-xs">
                {[
                  { name: 'Wave (CI & SN)', pct: 45, color: 'bg-cyan-500', amount: '3 800 000 FCFA' },
                  { name: 'Orange Money (OM)', pct: 30, color: 'bg-orange-500', amount: '2 530 000 FCFA' },
                  { name: 'MTN Mobile Money', pct: 15, color: 'bg-yellow-500', amount: '1 270 000 FCFA' },
                  { name: 'Chariow & Carte', pct: 10, color: 'bg-indigo-600', amount: '850 000 FCFA' },
                ].map(p => (
                  <div key={p.name} className="space-y-1">
                    <div className="flex justify-between font-bold text-slate-700">
                      <span>{p.name}</span>
                      <span className="font-mono text-slate-900">{p.amount} ({p.pct}%)</span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div className={`h-full ${p.color} rounded-full`} style={{ width: `${p.pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-3.5 bg-indigo-50/70 rounded-2xl border border-indigo-100 flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-indigo-600 shrink-0" />
              <p className="text-[11px] text-indigo-950 leading-relaxed font-medium">
                Passerelles Chariow et Wave synchronisées en temps réel.
              </p>
            </div>
          </div>
        </div>

        {/* Recent Funnels List */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-bold text-lg text-slate-900">Mes Tunnels de Vente</h3>
              <p className="text-xs text-slate-500">Gérez, éditez et publiez vos parcours de conversion</p>
            </div>

            <div className="flex items-center gap-3">
              <Link
                href="/funnels"
                className="text-xs font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1"
              >
                <span>Voir tous les tunnels ({funnels.length})</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {funnels.map(funnel => {
              const isPublished = funnel.status === 'published';
              return (
                <div
                  key={funnel.id}
                  className="p-5 bg-slate-50/70 hover:bg-white rounded-2xl border border-slate-200 hover:border-indigo-200 hover:shadow-lg transition-all space-y-4 flex flex-col justify-between group"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <span className={`text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full border ${
                        isPublished
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          : 'bg-amber-50 text-amber-700 border-amber-200'
                      }`}>
                        {isPublished ? 'En ligne (Publié)' : 'Brouillon'}
                      </span>
                      <span className="text-[10px] font-mono text-slate-400">
                        {funnel.steps.length} étapes
                      </span>
                    </div>

                    <div>
                      <h4 className="font-bold text-base text-slate-900 group-hover:text-indigo-600 transition-colors">
                        {funnel.name}
                      </h4>
                      <p className="text-xs text-slate-500 line-clamp-2 mt-1 leading-relaxed">
                        {funnel.description}
                      </p>
                    </div>

                    {/* Stats pills */}
                    <div className="grid grid-cols-3 gap-2 p-2.5 bg-white rounded-xl border border-slate-200/80 text-center text-xs">
                      <div>
                        <span className="text-[10px] font-semibold text-slate-400 block">Vues</span>
                        <span className="font-bold text-slate-800">{(funnel.stats?.visitors || 0).toLocaleString('fr-FR')}</span>
                      </div>
                      <div>
                        <span className="text-[10px] font-semibold text-slate-400 block">Ventes</span>
                        <span className="font-bold text-emerald-600">{funnel.stats?.sales || 0}</span>
                      </div>
                      <div>
                        <span className="text-[10px] font-semibold text-slate-400 block">Conv.</span>
                        <span className="font-bold text-indigo-600">{funnel.stats?.conversionRate || 0}%</span>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="pt-2 border-t border-slate-200/70 flex items-center justify-between gap-2">
                    <button
                      onClick={() => handleCopyLink(funnel)}
                      className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-200/60 rounded-xl transition-colors text-xs font-semibold flex items-center gap-1"
                      title="Copier le lien public"
                    >
                      {copiedId === funnel.id ? (
                        <Check className="w-4 h-4 text-emerald-600" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                      <span className="text-[11px]">{copiedId === funnel.id ? 'Copié' : 'Lien'}</span>
                    </button>

                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => setSelectedFunnelForShare(funnel)}
                        className="px-3 py-1.5 bg-slate-200/80 hover:bg-slate-300 text-slate-800 text-xs font-bold rounded-xl transition-colors"
                      >
                        Partager
                      </button>
                      <Link
                        href={`/funnels/${funnel.id}`}
                        className="px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl transition-all shadow-xs flex items-center gap-1"
                      >
                        <span>Gérer</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Real-time Recent Sales Activity */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              <h3 className="font-bold text-base text-slate-900">Activité Récente des Commandes</h3>
            </div>
            <Link href="/sales" className="text-xs font-bold text-indigo-600 hover:text-indigo-700">
              Voir toutes les ventes ({orders.length}) →
            </Link>
          </div>

          <div className="divide-y divide-slate-100">
            {orders.slice(0, 4).map(order => (
              <div key={order.id} className="py-3.5 flex items-center justify-between gap-4 text-xs">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold">
                    ✓
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-900">{order.customerName}</h5>
                    <p className="text-slate-500">{order.product} • {order.paymentMethod.replace('_', ' ')}</p>
                  </div>
                </div>

                <div className="text-right">
                  <span className="font-extrabold text-slate-900 text-sm">
                    +{formatCurrency(order.amount, order.currency)}
                  </span>
                  <p className="text-[10px] text-slate-400">{order.funnelName}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Share / Publish Modal */}
      {selectedFunnelForShare && (
        <SharePublishModal
          isOpen={!!selectedFunnelForShare}
          onClose={() => setSelectedFunnelForShare(null)}
          funnel={selectedFunnelForShare}
        />
      )}
    </DashboardLayout>
  );
}
