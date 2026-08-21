'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { DashboardLayout } from '@/components/navigation/DashboardLayout';
import { useFunnel } from '@/lib/store';
import { Funnel } from '@/types/funnel';
import { 
  Plus, 
  Search, 
  Filter, 
  ExternalLink, 
  Copy, 
  Check, 
  Trash2, 
  Layers, 
  Eye, 
  ArrowRight, 
  MoreVertical,
  Globe,
  Share2,
  TrendingUp,
  Tag
} from 'lucide-react';
import { SharePublishModal } from '@/components/modals/SharePublishModal';

export default function FunnelsListPage() {
  const { 
    funnels, 
    openCreateFunnelModal, 
    duplicateFunnel, 
    deleteFunnel, 
    showToast 
  } = useFunnel();

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'published' | 'draft'>('all');
  const [selectedFunnelForShare, setSelectedFunnelForShare] = useState<Funnel | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredFunnels = funnels.filter(funnel => {
    const matchesSearch = funnel.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      funnel.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || funnel.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleCopyLink = (funnel: Funnel) => {
    const url = `https://demo.funnelboost.app/${funnel.slug}`;
    navigator.clipboard.writeText(url);
    setCopiedId(funnel.id);
    showToast({
      type: 'success',
      title: 'Lien copié !',
      message: `L'adresse pour "${funnel.name}" a été copiée.`
    });
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleDuplicate = (id: string, name: string) => {
    duplicateFunnel(id);
    showToast({
      type: 'success',
      title: 'Tunnel dupliqué !',
      message: `Une copie de "${name}" a été ajoutée à vos tunnels.`
    });
  };

  const handleDelete = (id: string, name: string) => {
    if (confirm(`Êtes-vous sûr de vouloir supprimer le tunnel "${name}" ?`)) {
      deleteFunnel(id);
      showToast({
        type: 'info',
        title: 'Tunnel supprimé',
        message: `Le tunnel "${name}" a été retiré.`
      });
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
          <div>
            <h1 className="text-2xl font-extrabold text-slate-950 tracking-tight">
              Mes Tunnels de Vente
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              Créez, personnalisez et suivez tous vos parcours de conversion e-commerce et capture.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/templates"
              className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-colors"
            >
              Templates Prêts
            </Link>
            <button
              onClick={openCreateFunnelModal}
              className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 active:scale-98 text-white text-xs font-bold rounded-xl shadow-md shadow-indigo-600/20 flex items-center gap-2 transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Créer un Tunnel</span>
            </button>
          </div>
        </div>

        {/* Search & Filter Toolbar */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Rechercher par nom de tunnel..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-slate-900"
            />
          </div>

          {/* Status Filter buttons */}
          <div className="flex items-center gap-1.5 w-full sm:w-auto bg-slate-100 p-1 rounded-xl text-xs font-bold text-slate-600">
            {[
              { id: 'all', label: 'Tous' },
              { id: 'published', label: 'Publiés' },
              { id: 'draft', label: 'Brouillons' },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setStatusFilter(tab.id as any)}
                className={`px-3 py-1.5 rounded-lg transition-colors ${
                  statusFilter === tab.id
                    ? 'bg-white text-indigo-600 shadow-2xs font-extrabold'
                    : 'hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Funnels Grid */}
        {filteredFunnels.length === 0 ? (
          <div className="p-12 text-center bg-white rounded-3xl border border-dashed border-slate-300 space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto">
              <Layers className="w-7 h-7" />
            </div>
            <h3 className="text-base font-bold text-slate-900">Aucun tunnel trouvé</h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              Aucun tunnel ne correspond à votre recherche. Créez un nouveau tunnel ou partez d&apos;un template.
            </p>
            <button
              onClick={openCreateFunnelModal}
              className="px-5 py-2.5 bg-indigo-600 text-white rounded-xl text-xs font-bold inline-flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              <span>Créer un tunnel maintenant</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredFunnels.map(funnel => {
              const isPublished = funnel.status === 'published';
              return (
                <div
                  key={funnel.id}
                  className="bg-white rounded-3xl border border-slate-200/80 hover:border-indigo-200 hover:shadow-xl transition-all p-6 flex flex-col justify-between space-y-5 group"
                >
                  <div className="space-y-4">
                    {/* Top Row: Status & Steps count */}
                    <div className="flex items-center justify-between">
                      <span className={`text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full border ${
                        isPublished
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          : 'bg-amber-50 text-amber-700 border-amber-200'
                      }`}>
                        {isPublished ? 'En Ligne (Live)' : 'Brouillon'}
                      </span>

                      <span className="text-xs font-mono text-slate-400 bg-slate-50 px-2 py-0.5 rounded-md border border-slate-100">
                        {funnel.steps.length} étapes
                      </span>
                    </div>

                    {/* Funnel Title & Description */}
                    <div>
                      <h3 className="text-base font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                        {funnel.name}
                      </h3>
                      <p className="text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                        {funnel.description}
                      </p>
                    </div>

                    {/* Step Timeline mini pills */}
                    <div className="flex items-center gap-1.5 overflow-x-auto py-1">
                      {funnel.steps.map((step, idx) => (
                        <div
                          key={step.id}
                          className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-600 truncate shrink-0"
                          title={step.name}
                        >
                          {idx + 1}. {step.name.split(' ')[0]}
                        </div>
                      ))}
                    </div>

                    {/* Metrics Box */}
                    <div className="grid grid-cols-3 gap-2 p-3 bg-slate-50 rounded-2xl border border-slate-100 text-center text-xs">
                      <div>
                        <span className="text-[10px] text-slate-400 block font-medium">Vues</span>
                        <span className="font-bold text-slate-800">{(funnel.stats?.visitors || 0).toLocaleString('fr-FR')}</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-400 block font-medium">Commandes</span>
                        <span className="font-bold text-emerald-600">{funnel.stats?.sales || 0}</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-400 block font-medium">Conversion</span>
                        <span className="font-bold text-indigo-600">{funnel.stats?.conversionRate || 0}%</span>
                      </div>
                    </div>
                  </div>

                  {/* Actions Footer */}
                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => handleCopyLink(funnel)}
                        className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-colors"
                        title="Copier le lien public"
                      >
                        {copiedId === funnel.id ? (
                          <Check className="w-4 h-4 text-emerald-600" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </button>

                      <button
                        onClick={() => handleDuplicate(funnel.id, funnel.name)}
                        className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-colors"
                        title="Dupliquer le tunnel"
                      >
                        <Layers className="w-4 h-4" />
                      </button>

                      <button
                        onClick={() => handleDelete(funnel.id, funnel.name)}
                        className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-colors"
                        title="Supprimer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setSelectedFunnelForShare(funnel)}
                        className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-colors"
                      >
                        Publier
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
        )}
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
