'use client';

import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { DashboardLayout } from '@/components/navigation/DashboardLayout';
import { useFunnel } from '@/lib/store';
import { 
  Plus, 
  ArrowLeft, 
  Layers, 
  Eye, 
  ExternalLink, 
  Globe, 
  Settings, 
  Sparkles, 
  Share2, 
  Trash2, 
  Copy, 
  ArrowUp, 
  ArrowDown, 
  Edit3, 
  Check, 
  TrendingUp, 
  MousePointerClick, 
  Users, 
  CreditCard,
  Lock,
  Smartphone
} from 'lucide-react';
import { SharePublishModal } from '@/components/modals/SharePublishModal';
import { AddStepModal } from '@/components/modals/AddStepModal';
import { FunnelAutomationsTab } from '@/components/builder/FunnelAutomationsTab';
import { formatCurrency } from '@/lib/mockData';
import { Zap } from 'lucide-react';

export default function FunnelDetailPage() {
  const params = useParams();
  const router = useRouter();
  const funnelId = params.id as string;

  const {
    funnels,
    updateFunnel,
    deleteStepFromFunnel,
    duplicateStepInFunnel,
    moveStep,
    openAddStepModal,
    showToast
  } = useFunnel();

  const funnel = funnels.find(f => f.id === funnelId);

  const [activeTab, setActiveTab] = useState<'steps' | 'automations' | 'settings'>('steps');
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [editingStepId, setEditingStepId] = useState<string | null>(null);
  const [editingStepName, setEditingStepName] = useState('');
  const [copiedLink, setCopiedLink] = useState(false);

  if (!funnel) {
    return (
      <DashboardLayout>
        <div className="p-12 text-center bg-white rounded-3xl border border-slate-200 space-y-4">
          <h2 className="text-xl font-bold text-slate-900">Tunnel introuvable</h2>
          <p className="text-xs text-slate-500">Ce tunnel a été supprimé ou n&apos;existe pas.</p>
          <Link
            href="/funnels"
            className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-xl text-xs font-bold"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Retour aux tunnels</span>
          </Link>
        </div>
      </DashboardLayout>
    );
  }

  const isPublished = funnel.status === 'published';
  const publicUrl = `https://demo.funnelboost.app/${funnel.slug}`;

  const handleCopyPublicUrl = () => {
    navigator.clipboard.writeText(publicUrl);
    setCopiedLink(true);
    showToast({ type: 'success', title: 'Lien du tunnel copié !' });
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleStartRename = (stepId: string, currentName: string) => {
    setEditingStepId(stepId);
    setEditingStepName(currentName);
  };

  const handleSaveRename = (stepId: string) => {
    if (!editingStepName.trim()) return;
    const updatedSteps = funnel.steps.map(s => s.id === stepId ? { ...s, name: editingStepName } : s);
    updateFunnel(funnel.id, { steps: updatedSteps });
    setEditingStepId(null);
    showToast({ type: 'success', title: 'Étape renommée' });
  };

  const handleDeleteStep = (stepId: string, name: string) => {
    if (funnel.steps.length <= 1) {
      showToast({ type: 'error', title: 'Impossible', message: 'Un tunnel doit contenir au moins 1 étape.' });
      return;
    }
    if (confirm(`Supprimer l'étape "${name}" ?`)) {
      deleteStepFromFunnel(funnel.id, stepId);
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Back Link & Funnel Header */}
        <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
          <Link href="/funnels" className="hover:text-indigo-600 flex items-center gap-1 transition-colors">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Tous les Tunnels</span>
          </Link>
          <span>/</span>
          <span className="text-slate-900">{funnel.name}</span>
        </div>

        {/* Funnel Main Banner */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-extrabold text-slate-950 tracking-tight">
                {funnel.name}
              </h1>
              <span className={`text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full border ${
                isPublished
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                  : 'bg-amber-50 text-amber-700 border-amber-200'
              }`}>
                {isPublished ? 'En ligne' : 'Brouillon'}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 max-w-xl">
              {funnel.description}
            </p>

            <div className="flex items-center gap-3 pt-1 text-xs">
              <span className="text-slate-400 font-mono">https://demo.funnelboost.app/{funnel.slug}</span>
              <button
                onClick={handleCopyPublicUrl}
                className="text-indigo-600 hover:text-indigo-700 font-bold flex items-center gap-1"
              >
                {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedLink ? 'Copié' : 'Copier'}</span>
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href={`/preview/${funnel.id}`}
              target="_blank"
              className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl flex items-center gap-2 transition-colors"
            >
              <Eye className="w-4 h-4 text-indigo-600" />
              <span>Simulateur Direct</span>
            </Link>

            <button
              onClick={() => setIsShareModalOpen(true)}
              className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl flex items-center gap-2 transition-colors"
            >
              <Globe className="w-4 h-4" />
              <span>Publier & SEO</span>
            </button>

            <button
              onClick={() => openAddStepModal(funnel.id)}
              className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow-md shadow-indigo-600/20 flex items-center gap-2 transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>+ Ajouter une Étape</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-slate-200 gap-6 text-xs font-bold">
          <button
            onClick={() => setActiveTab('steps')}
            className={`pb-3 transition-colors flex items-center gap-2 cursor-pointer ${
              activeTab === 'steps'
                ? 'border-b-2 border-indigo-600 text-indigo-600'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>Architecture & Étapes ({funnel.steps.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('automations')}
            className={`pb-3 transition-colors flex items-center gap-2 cursor-pointer ${
              activeTab === 'automations'
                ? 'border-b-2 border-indigo-600 text-indigo-600'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            <Zap className="w-4 h-4 text-amber-500" />
            <span>Automatisations & Workspace</span>
          </button>
          <button
            onClick={() => setActiveTab('settings')}
            className={`pb-3 transition-colors flex items-center gap-2 cursor-pointer ${
              activeTab === 'settings'
                ? 'border-b-2 border-indigo-600 text-indigo-600'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            <Settings className="w-4 h-4" />
            <span>Paramètres & Domaine</span>
          </button>
        </div>

        {/* Tab: Automations */}
        {activeTab === 'automations' && (
          <FunnelAutomationsTab funnel={funnel} />
        )}

        {/* Tab 1: Steps Timeline */}
        {activeTab === 'steps' && (
          <div className="space-y-4">
            {funnel.steps.map((step, index) => {
              const isFirst = index === 0;
              const isLast = index === funnel.steps.length - 1;

              const getStepBadgeColor = (type: string) => {
                switch (type) {
                  case 'optin': return 'bg-blue-50 text-blue-700 border-blue-200';
                  case 'sales': return 'bg-amber-50 text-amber-700 border-amber-200';
                  case 'checkout': return 'bg-emerald-50 text-emerald-700 border-emerald-200';
                  case 'upsell': return 'bg-violet-50 text-violet-700 border-violet-200';
                  case 'thankyou': return 'bg-teal-50 text-teal-700 border-teal-200';
                  default: return 'bg-slate-50 text-slate-700 border-slate-200';
                }
              };

              return (
                <div
                  key={step.id}
                  className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs hover:border-indigo-200 transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-4 group"
                >
                  {/* Left: Step Number, Title & Type */}
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-slate-900 text-white font-extrabold text-sm flex items-center justify-center shrink-0">
                      {step.stepNumber}
                    </div>

                    <div className="min-w-0">
                      {editingStepId === step.id ? (
                        <div className="flex items-center gap-2">
                          <input
                            type="text"
                            value={editingStepName}
                            onChange={e => setEditingStepName(e.target.value)}
                            className="px-2 py-1 border border-indigo-400 rounded-lg text-xs font-bold"
                          />
                          <button
                            onClick={() => handleSaveRename(step.id)}
                            className="px-2 py-1 bg-emerald-600 text-white rounded-lg text-xs"
                          >
                            Valider
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2">
                          <h3 className="font-bold text-base text-slate-900 truncate">
                            {step.name}
                          </h3>
                          <button
                            onClick={() => handleStartRename(step.id, step.name)}
                            className="opacity-0 group-hover:opacity-100 p-1 text-slate-400 hover:text-slate-700 transition-opacity"
                            title="Renommer l'étape"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}

                      <div className="flex items-center gap-2 mt-1">
                        <span className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full border ${getStepBadgeColor(step.type)}`}>
                          {step.type}
                        </span>
                        <span className="text-xs text-slate-400 font-mono">
                          /{step.slug}
                        </span>
                        <span className="text-[11px] text-slate-400">
                          • {step.blocks.length} blocs
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Middle: Step Metrics */}
                  <div className="grid grid-cols-3 gap-3 p-2.5 bg-slate-50 rounded-xl border border-slate-100 text-center text-xs">
                    <div>
                      <span className="text-[10px] text-slate-400 block font-medium">Visites</span>
                      <span className="font-bold text-slate-800">{(step.stats?.visitors || 0).toLocaleString('fr-FR')}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 block font-medium">Actions</span>
                      <span className="font-bold text-emerald-600">{step.stats?.conversions || 0}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 block font-medium">Passage</span>
                      <span className="font-bold text-indigo-600">{step.stats?.conversionRate || 0}%</span>
                    </div>
                  </div>

                  {/* Right: Step Actions & Reorder */}
                  <div className="flex items-center gap-2 justify-end">
                    {/* Reorder Up/Down */}
                    <div className="flex items-center bg-slate-100 p-0.5 rounded-xl border border-slate-200">
                      <button
                        onClick={() => moveStep(funnel.id, step.id, 'up')}
                        disabled={isFirst}
                        className="p-1.5 text-slate-500 hover:text-slate-900 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                        title="Monter"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => moveStep(funnel.id, step.id, 'down')}
                        disabled={isLast}
                        className="p-1.5 text-slate-500 hover:text-slate-900 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                        title="Descendre"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <button
                      onClick={() => duplicateStepInFunnel(funnel.id, step.id)}
                      className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-colors"
                      title="Dupliquer l'étape"
                    >
                      <Copy className="w-4 h-4" />
                    </button>

                    <button
                      onClick={() => handleDeleteStep(step.id, step.name)}
                      className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-colors"
                      title="Supprimer l'étape"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>

                    {/* Main CTA: Open Visual Editor */}
                    <Link
                      href={`/funnels/${funnel.id}/builder?step=${step.id}`}
                      className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 active:scale-98 text-white text-xs font-bold rounded-xl shadow-md shadow-indigo-600/20 flex items-center gap-1.5 transition-all"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Éditeur Visuel</span>
                    </Link>
                  </div>
                </div>
              );
            })}

            {/* Visual Flow Helper */}
            <div className="p-4 bg-indigo-50/60 rounded-2xl border border-indigo-100 text-xs text-indigo-950 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-indigo-600 shrink-0" />
                <span>
                  <strong>Logique de conversion :</strong> Les visiteurs naviguent de l&apos;étape 1 jusqu&apos;à l&apos;étape {funnel.steps.length}. Chaque étape peut être éditée individuellement avec l&apos;éditeur Drag & Drop.
                </span>
              </div>
              <button
                onClick={() => openAddStepModal(funnel.id)}
                className="text-xs font-bold text-indigo-600 hover:text-indigo-800 underline shrink-0"
              >
                + Ajouter une étape
              </button>
            </div>
          </div>
        )}

        {/* Tab 2: Settings */}
        {activeTab === 'settings' && (
          <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-6 max-w-2xl">
            <h3 className="font-bold text-base text-slate-900">Paramètres généraux du tunnel</h3>

            <div className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Nom du tunnel</label>
                <input
                  type="text"
                  value={funnel.name}
                  onChange={e => updateFunnel(funnel.id, { name: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Description</label>
                <textarea
                  rows={3}
                  value={funnel.description}
                  onChange={e => updateFunnel(funnel.id, { description: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Slug URL</label>
                <input
                  type="text"
                  value={funnel.slug}
                  onChange={e => updateFunnel(funnel.id, { slug: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-mono text-indigo-700"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Domaine Personnalisé (Optionnel)</label>
                <input
                  type="text"
                  placeholder="Ex: offre.monsite.com"
                  value={funnel.customDomain || ''}
                  onChange={e => updateFunnel(funnel.id, { customDomain: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Share / Publish Modal */}
      {isShareModalOpen && (
        <SharePublishModal
          isOpen={isShareModalOpen}
          onClose={() => setIsShareModalOpen(false)}
          funnel={funnel}
        />
      )}

      {/* Add Step Modal */}
      <AddStepModal />
    </DashboardLayout>
  );
}
