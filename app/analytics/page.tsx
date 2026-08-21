'use client';

import React, { useState } from 'react';
import { DashboardLayout } from '@/components/navigation/DashboardLayout';
import { useFunnel } from '@/lib/store';
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  Smartphone, 
  Monitor, 
  Tablet, 
  ArrowUpRight, 
  Globe, 
  Flame, 
  Layers,
  Sparkles
} from 'lucide-react';
import { formatCurrency } from '@/lib/mockData';

export default function AnalyticsPage() {
  const { funnels, stats } = useFunnel();
  const [selectedFunnelId, setSelectedFunnelId] = useState<string>(funnels[0]?.id || '');

  const selectedFunnel = funnels.find(f => f.id === selectedFunnelId) || funnels[0];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
          <div>
            <h1 className="text-2xl font-extrabold text-slate-950 tracking-tight">
              Statistiques & Analytics de Conversion
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              Analysez le comportement de vos visiteurs et identifiez les goulots d&apos;étranglement.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-400">Tunnel :</span>
            <select
              value={selectedFunnelId}
              onChange={e => setSelectedFunnelId(e.target.value)}
              className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:outline-none"
            >
              {funnels.map(f => (
                <option key={f.id} value={f.id}>{f.name}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Global KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-5 bg-white rounded-3xl border border-slate-200/80 shadow-xs">
            <span className="text-xs font-bold uppercase text-slate-400">Visiteurs Uniques</span>
            <div className="text-2xl font-extrabold text-slate-950 mt-1">
              {selectedFunnel?.stats?.visitors?.toLocaleString('fr-FR') || '0'}
            </div>
            <span className="text-xs text-emerald-600 font-bold flex items-center gap-1 mt-1">
              <TrendingUp className="w-3.5 h-3.5" /> +18.4% ce mois
            </span>
          </div>

          <div className="p-5 bg-white rounded-3xl border border-slate-200/80 shadow-xs">
            <span className="text-xs font-bold uppercase text-slate-400">Taux de Conversion Tunnel</span>
            <div className="text-2xl font-extrabold text-indigo-600 mt-1">
              {selectedFunnel?.stats?.conversionRate || '0'}%
            </div>
            <span className="text-xs text-slate-500 font-medium mt-1 block">
              Objectif cible : &gt; 15%
            </span>
          </div>

          <div className="p-5 bg-white rounded-3xl border border-slate-200/80 shadow-xs">
            <span className="text-xs font-bold uppercase text-slate-400">Chiffre d&apos;Affaires Généré</span>
            <div className="text-2xl font-extrabold text-emerald-600 mt-1">
              {formatCurrency(stats.totalRevenue, 'FCFA')}
            </div>
            <span className="text-xs text-emerald-600 font-bold flex items-center gap-1 mt-1">
              <TrendingUp className="w-3.5 h-3.5" /> En hausse constante
            </span>
          </div>

          <div className="p-5 bg-white rounded-3xl border border-slate-200/80 shadow-xs">
            <span className="text-xs font-bold uppercase text-slate-400">Panier Moyen</span>
            <div className="text-2xl font-extrabold text-slate-950 mt-1">
              28 400 FCFA
            </div>
            <span className="text-xs text-indigo-600 font-bold mt-1 block">
              +32% grâce aux Upsells
            </span>
          </div>
        </div>

        {/* Funnel Step-by-Step Conversion Flow Chart */}
        {selectedFunnel && (
          <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-bold text-base text-slate-900">Entonnoir de Conversion par Étape</h3>
                <p className="text-xs text-slate-500">Visualisation du passage d&apos;une étape à la suivante</p>
              </div>
              <span className="text-xs font-mono font-bold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-lg">
                {selectedFunnel.steps.length} étapes analysées
              </span>
            </div>

            <div className="space-y-4">
              {selectedFunnel.steps.map((step, idx) => {
                const pct = Math.max(15, 100 - idx * 18);
                return (
                  <div key={step.id} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-bold text-slate-800">
                      <div className="flex items-center gap-2">
                        <span className="w-5 h-5 rounded-full bg-slate-900 text-white flex items-center justify-center text-[10px]">
                          {idx + 1}
                        </span>
                        <span>{step.name} ({step.type})</span>
                      </div>
                      <div className="flex items-center gap-4 text-slate-600 font-mono">
                        <span>{(step.stats?.visitors || 0).toLocaleString('fr-FR')} vues</span>
                        <span className="text-emerald-600 font-bold">{(step.stats?.conversions || 0)} actions ({(step.stats?.conversionRate || 0)}%)</span>
                      </div>
                    </div>

                    {/* Progress visual bar */}
                    <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-indigo-500 to-indigo-600 rounded-full transition-all duration-500"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Device Breakdown & Traffic Sources */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Traffic by Device */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-4">
            <h3 className="font-bold text-base text-slate-900">Appareils des Visiteurs</h3>
            <p className="text-xs text-slate-500">La majorité des acheteurs en Afrique utilisent leur smartphone</p>

            <div className="space-y-3 pt-2 text-xs">
              <div>
                <div className="flex justify-between font-bold text-slate-700 mb-1">
                  <span className="flex items-center gap-1.5"><Smartphone className="w-4 h-4 text-indigo-600" /> Mobile (Android & iOS)</span>
                  <span>86%</span>
                </div>
                <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-indigo-600 rounded-full" style={{ width: '86%' }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between font-bold text-slate-700 mb-1">
                  <span className="flex items-center gap-1.5"><Monitor className="w-4 h-4 text-slate-600" /> Ordinateurs de bureau</span>
                  <span>11%</span>
                </div>
                <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-slate-600 rounded-full" style={{ width: '11%' }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between font-bold text-slate-700 mb-1">
                  <span className="flex items-center gap-1.5"><Tablet className="w-4 h-4 text-slate-400" /> Tablettes</span>
                  <span>3%</span>
                </div>
                <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-slate-400 rounded-full" style={{ width: '3%' }} />
                </div>
              </div>
            </div>
          </div>

          {/* Acquisition Channels */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-4">
            <h3 className="font-bold text-base text-slate-900">Sources d&apos;Acquisition (Trafic)</h3>
            <p className="text-xs text-slate-500">D&apos;où proviennent vos prospects les plus rentables</p>

            <div className="space-y-3 pt-2 text-xs">
              {[
                { source: 'TikTok Ads (Campagnes Vidéo)', pct: 48, color: 'bg-rose-500' },
                { source: 'Facebook & Instagram Ads', pct: 32, color: 'bg-blue-600' },
                { source: 'Statuts & Groupes WhatsApp', pct: 14, color: 'bg-emerald-500' },
                { source: 'Recherche Google & Organique', pct: 6, color: 'bg-amber-500' },
              ].map(s => (
                <div key={s.source}>
                  <div className="flex justify-between font-bold text-slate-700 mb-1">
                    <span>{s.source}</span>
                    <span>{s.pct}%</span>
                  </div>
                  <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                    <div className={`h-full ${s.color} rounded-full`} style={{ width: `${s.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
