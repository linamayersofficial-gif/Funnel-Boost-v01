'use client';

import React, { useState } from 'react';
import { useFunnel } from '@/lib/store';
import { Modal } from '@/components/ui/Modal';
import { Funnel } from '@/types/funnel';
import { 
  Globe, 
  Copy, 
  Check, 
  ExternalLink, 
  QrCode, 
  Search, 
  Share2, 
  Sparkles,
  ToggleLeft,
  ToggleRight,
  Eye
} from 'lucide-react';
import Link from 'next/link';

interface SharePublishModalProps {
  isOpen: boolean;
  onClose: () => void;
  funnel: Funnel;
}

export const SharePublishModal: React.FC<SharePublishModalProps> = ({
  isOpen,
  onClose,
  funnel
}) => {
  const { publishFunnel, updateFunnel, showToast } = useFunnel();

  const [copied, setCopied] = useState(false);
  const [slug, setSlug] = useState(funnel.slug);
  const [customDomain, setCustomDomain] = useState(funnel.customDomain || '');
  const [seoTitle, setSeoTitle] = useState(funnel.seoTitle || '');
  const [seoDesc, setSeoDesc] = useState(funnel.seoDescription || '');
  const [showQr, setShowQr] = useState(false);

  const publicUrl = `https://demo.funnelboost.app/${slug}`;
  const isPublished = funnel.status === 'published';

  const handleCopyLink = () => {
    navigator.clipboard.writeText(publicUrl);
    setCopied(true);
    showToast({ type: 'success', title: 'Lien copié dans le presse-papier !' });
    setTimeout(() => setCopied(false), 2000);
  };

  const handleTogglePublish = () => {
    publishFunnel(funnel.id, !isPublished);
  };

  const handleSaveSettings = () => {
    updateFunnel(funnel.id, {
      slug,
      customDomain: customDomain.trim() || undefined,
      seoTitle,
      seoDescription: seoDesc,
      domain: publicUrl
    });
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Publication & Paramètres du tunnel"
      subtitle="Gérez l'URL publique, le domaine personnalisé et le référencement"
      maxWidth="2xl"
    >
      <div className="space-y-6">
        {/* Status Toggle Box */}
        <div className={`p-4 rounded-2xl border transition-all flex items-center justify-between ${
          isPublished
            ? 'bg-emerald-50/70 border-emerald-200 text-emerald-950'
            : 'bg-amber-50/70 border-amber-200 text-amber-950'
        }`}>
          <div className="flex items-center gap-3">
            <div className={`p-2.5 rounded-xl ${isPublished ? 'bg-emerald-500 text-white' : 'bg-amber-500 text-white'}`}>
              <Globe className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-sm">
                  Statut : {isPublished ? 'En ligne (Publié)' : 'Brouillon (Non accessible au public)'}
                </span>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                  isPublished ? 'bg-emerald-200 text-emerald-800' : 'bg-amber-200 text-amber-800'
                }`}>
                  {isPublished ? 'LIVE' : 'DRAFT'}
                </span>
              </div>
              <p className="text-xs text-slate-600 mt-0.5">
                {isPublished
                  ? 'Vos clients peuvent accéder au tunnel et effectuer des paiements.'
                  : 'Seul vous pouvez prévisualiser ce tunnel depuis l\'éditeur.'}
              </p>
            </div>
          </div>

          <button
            onClick={handleTogglePublish}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-xs ${
              isPublished
                ? 'bg-white hover:bg-slate-100 text-slate-800 border border-slate-200'
                : 'bg-emerald-600 hover:bg-emerald-700 text-white'
            }`}
          >
            {isPublished ? 'Dépublier' : 'Publier le tunnel'}
          </button>
        </div>

        {/* Public Link Box */}
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
            Lien public du tunnel
          </label>
          <div className="flex items-center gap-2">
            <div className="flex-1 flex items-center bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-700 font-mono overflow-x-auto">
              <span className="text-slate-400 select-none shrink-0">https://demo.funnelboost.app/</span>
              <input
                type="text"
                value={slug}
                onChange={e => setSlug(e.target.value)}
                className="bg-transparent font-semibold text-indigo-700 focus:outline-none flex-1 min-w-[100px]"
              />
            </div>
            <button
              onClick={handleCopyLink}
              className="px-3.5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl flex items-center gap-1.5 transition-colors shrink-0"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'Copié' : 'Copier'}</span>
            </button>
            <Link
              href={`/preview/${funnel.id}`}
              target="_blank"
              className="px-3.5 py-2.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-semibold text-xs rounded-xl flex items-center gap-1.5 transition-colors shrink-0"
            >
              <Eye className="w-4 h-4" />
              <span>Tester en direct</span>
            </Link>
          </div>
        </div>

        {/* Custom Domain Section */}
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
            Domaine personnalisé (Optionnel)
          </label>
          <input
            type="text"
            placeholder="Ex: tunnel.monentreprise.com"
            value={customDomain}
            onChange={e => setCustomDomain(e.target.value)}
            className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
          />
          <p className="text-[11px] text-slate-400 mt-1">
            Pointez votre CNAME DNS vers <code className="text-indigo-600 font-mono">cname.funnelboost.app</code> pour activer le SSL automatique.
          </p>
        </div>

        {/* SEO Metadata */}
        <div className="space-y-3 pt-2 border-t border-slate-100">
          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700 uppercase tracking-wider">
            <Search className="w-3.5 h-3.5" />
            <span>Référencement & Réseaux Sociaux (SEO / OpenGraph)</span>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Titre de la page (SEO Title)</label>
            <input
              type="text"
              placeholder="Titre affiché sur Google et WhatsApp..."
              value={seoTitle}
              onChange={e => setSeoTitle(e.target.value)}
              className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Description (Meta Description)</label>
            <textarea
              rows={2}
              placeholder="Description percutante pour inciter au clic..."
              value={seoDesc}
              onChange={e => setSeoDesc(e.target.value)}
              className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
            />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
          >
            Fermer
          </button>
          <button
            type="button"
            onClick={handleSaveSettings}
            className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-xl shadow-md shadow-indigo-600/20 transition-all"
          >
            Enregistrer les paramètres
          </button>
        </div>
      </div>
    </Modal>
  );
};
