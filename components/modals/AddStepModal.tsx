'use client';

import React, { useState } from 'react';
import { useFunnel } from '@/lib/store';
import { Modal } from '@/components/ui/Modal';
import { StepType } from '@/types/funnel';
import {
  FileText,
  Flame,
  ShoppingBag,
  CreditCard,
  TrendingUp,
  CheckCircle,
  ArrowRight
} from 'lucide-react';

interface AddStepModalProps {
  isOpen?: boolean;
  onClose?: () => void;
  funnelId?: string;
}

export const AddStepModal: React.FC<AddStepModalProps> = ({ isOpen, onClose, funnelId }) => {
  const { addStepToFunnel, isAddStepModalOpen, closeAddStepModal, targetFunnelIdForAddStep, activeFunnel, funnels } = useFunnel();

  const showModal = isOpen !== undefined ? isOpen : isAddStepModalOpen;
  const handleClose = onClose || closeAddStepModal;
  const effectiveFunnelId = funnelId || targetFunnelIdForAddStep || activeFunnel?.id || funnels[0]?.id || '';

  const [name, setName] = useState('');
  const [selectedType, setSelectedType] = useState<StepType>('sales');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const stepTypes: { type: StepType; label: string; desc: string; icon: any; defaultName: string; color: string }[] = [
    {
      type: 'landing',
      label: '1. Landing Page',
      desc: 'Page de présentation générale ou vitrine d\'offre',
      icon: FileText,
      defaultName: 'Page de Présentation',
      color: 'text-blue-600 bg-blue-50 border-blue-200'
    },
    {
      type: 'optin',
      label: '2. Page de capture (Opt-in)',
      desc: 'Collecte de nom, email et WhatsApp avec guide gratuit',
      icon: Flame,
      defaultName: 'Page de Capture E-book',
      color: 'text-amber-600 bg-amber-50 border-amber-200'
    },
    {
      type: 'sales',
      label: '3. Page de vente (Sales Page)',
      desc: 'Argumentaire complet, vidéo, bénéfices AIDA et avis clients',
      icon: ShoppingBag,
      defaultName: 'Offre Principale',
      color: 'text-emerald-600 bg-emerald-50 border-emerald-200'
    },
    {
      type: 'checkout',
      label: '4. Page de Checkout (Paiement)',
      desc: 'Formulaire de commande avec Mobile Money, coupons et order bump',
      icon: CreditCard,
      defaultName: 'Commande Sécurisée Mobile Money',
      color: 'text-indigo-600 bg-indigo-50 border-indigo-200'
    },
    {
      type: 'upsell',
      label: '5. Page d\'Upsell (1-Click)',
      desc: 'Offre complémentaire exclusive proposée juste après le paiement',
      icon: TrendingUp,
      defaultName: 'Offre VIP Accélérateur',
      color: 'text-violet-600 bg-violet-50 border-violet-200'
    },
    {
      type: 'thankyou',
      label: '6. Page de remerciement',
      desc: 'Confirmation de commande et bouton d\'accès WhatsApp/Espace membre',
      icon: CheckCircle,
      defaultName: 'Confirmation & Accès Membre',
      color: 'text-teal-600 bg-teal-50 border-teal-200'
    }
  ];

  const handleSelectType = (item: typeof stepTypes[0]) => {
    setSelectedType(item.type);
    if (!name || stepTypes.some(s => s.defaultName === name)) {
      setName(item.defaultName);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalName = name.trim() || stepTypes.find(s => s.type === selectedType)?.defaultName || 'Nouvelle Étape';

    setIsSubmitting(true);
    setTimeout(() => {
      if (effectiveFunnelId) {
        addStepToFunnel(effectiveFunnelId, {
          name: finalName,
          type: selectedType
        });
      }
      setIsSubmitting(false);
      setName('');
      handleClose();
    }, 300);
  };

  return (
    <Modal
      isOpen={showModal}
      onClose={handleClose}
      title="Ajouter une étape au tunnel"
      subtitle="Sélectionnez le type de page à insérer dans votre parcours client"
      maxWidth="2xl"
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Step type selector grid */}
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2.5">
            Type d&apos;étape
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {stepTypes.map(item => {
              const Icon = item.icon;
              const isSelected = selectedType === item.type;

              return (
                <div
                  key={item.type}
                  onClick={() => handleSelectType(item)}
                  className={`p-3.5 rounded-xl border-2 cursor-pointer transition-all flex items-start gap-3 ${
                    isSelected
                      ? 'border-indigo-600 bg-indigo-50/50 shadow-xs ring-1 ring-indigo-500/20'
                      : 'border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50'
                  }`}
                >
                  <div className={`p-2 rounded-lg ${item.color} shrink-0`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-slate-900">{item.label}</h5>
                    <p className="text-[11px] text-slate-500 mt-0.5 leading-tight">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Step Name */}
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
            Nom de l&apos;étape
          </label>
          <input
            type="text"
            placeholder="Ex: Page de Vente Vidéo, Checkout Wave..."
            value={name || (stepTypes.find(s => s.type === selectedType)?.defaultName ?? '')}
            onChange={e => setName(e.target.value)}
            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-slate-900 transition-all"
          />
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl transition-colors"
          >
            Annuler
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 active:scale-98 text-white text-xs sm:text-sm font-semibold rounded-xl shadow-md shadow-indigo-600/20 transition-all disabled:opacity-50"
          >
            {isSubmitting ? (
              <span>Ajout en cours...</span>
            ) : (
              <>
                <span>Ajouter l&apos;étape</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </form>
    </Modal>
  );
};
