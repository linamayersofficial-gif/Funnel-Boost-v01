'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useFunnel } from '@/lib/store';
import { Modal } from '@/components/ui/Modal';
import { 
  Sparkles, 
  Layers, 
  ShoppingBag, 
  PhoneCall, 
  UserCheck, 
  Flame, 
  ArrowRight,
  FilePlus2,
  CheckCircle
} from 'lucide-react';
import { CurrencyType, Funnel } from '@/types/funnel';

interface CreateFunnelModalProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export const CreateFunnelModal: React.FC<CreateFunnelModalProps> = ({ isOpen, onClose }) => {
  const router = useRouter();
  const { createFunnel, templates, isCreateFunnelModalOpen, closeCreateFunnelModal } = useFunnel();

  const showModal = isOpen !== undefined ? isOpen : isCreateFunnelModalOpen;
  const handleClose = onClose || closeCreateFunnelModal;

  const [name, setName] = useState('');
  const [objective, setObjective] = useState<Funnel['objective']>('sales');
  const [selectedTemplateId, setSelectedTemplateId] = useState<string>('blank');
  const [currency, setCurrency] = useState<CurrencyType>('FCFA');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<{ name?: string }>({});

  const objectives = [
    {
      id: 'sales' as const,
      label: 'Vendre un produit',
      desc: 'Tunnel e-commerce avec Checkout & Upsell',
      icon: ShoppingBag,
      color: 'text-emerald-600 bg-emerald-50 border-emerald-200'
    },
    {
      id: 'leads' as const,
      label: 'Générer des prospects',
      desc: 'Capture d\'emails, numéros WhatsApp & Leads',
      icon: Flame,
      color: 'text-amber-600 bg-amber-50 border-amber-200'
    },
    {
      id: 'calls' as const,
      label: 'Réserver un appel',
      desc: 'Qualification & Prise de rendez-vous',
      icon: PhoneCall,
      color: 'text-indigo-600 bg-indigo-50 border-indigo-200'
    },
    {
      id: 'signup' as const,
      label: 'Inscription événement',
      desc: 'Webinaire, Masterclass ou Atelier live',
      icon: UserCheck,
      color: 'text-violet-600 bg-violet-50 border-violet-200'
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      setErrors({ name: 'Veuillez saisir un nom pour votre tunnel' });
      return;
    }

    setIsSubmitting(true);
    setErrors({});

    setTimeout(() => {
      const created = createFunnel({
        name: name.trim(),
        objective,
        templateId: selectedTemplateId !== 'blank' ? selectedTemplateId : undefined,
        currency
      });

      setIsSubmitting(false);
      handleClose();
      // Reset state
      setName('');
      setSelectedTemplateId('blank');
      // Redirect to the funnel builder
      router.push(`/funnels/${created.id}`);
    }, 400);
  };

  return (
    <Modal
      isOpen={showModal}
      onClose={handleClose}
      title="Créer un nouveau tunnel de vente"
      subtitle="Configurez les paramètres de base de votre parcours de conversion"
      maxWidth="2xl"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Tunnel Name */}
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
            Nom du tunnel <span className="text-rose-500">*</span>
          </label>
          <input
            type="text"
            placeholder="Ex: Formation E-commerce 2026, Lancement Produit X..."
            value={name}
            onChange={e => {
              setName(e.target.value);
              if (errors.name) setErrors({});
            }}
            className={`w-full px-4 py-2.5 bg-slate-50 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 text-slate-900 placeholder:text-slate-400 transition-all ${
              errors.name ? 'border-rose-400 bg-rose-50/30' : 'border-slate-200 focus:border-indigo-500'
            }`}
          />
          {errors.name && <p className="text-xs text-rose-500 mt-1 font-medium">{errors.name}</p>}
        </div>

        {/* Objective Selection */}
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
            Objectif principal du tunnel
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {objectives.map(obj => {
              const Icon = obj.icon;
              const isSelected = objective === obj.id;
              return (
                <div
                  key={obj.id}
                  onClick={() => setObjective(obj.id)}
                  className={`p-3.5 rounded-xl border-2 cursor-pointer transition-all flex items-start gap-3 ${
                    isSelected
                      ? 'border-indigo-600 bg-indigo-50/50 shadow-xs'
                      : 'border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50'
                  }`}
                >
                  <div className={`p-2 rounded-lg ${obj.color} shrink-0`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-slate-900">{obj.label}</h5>
                    <p className="text-[11px] text-slate-500 mt-0.5 leading-tight">{obj.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Starting Point (Blank or Template) */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              Point de départ
            </label>
            <span className="text-[11px] text-slate-400">Tunnel vierge ou modèle prêt à l&apos;emploi</span>
          </div>

          <div className="space-y-2">
            {/* Blank Option */}
            <div
              onClick={() => setSelectedTemplateId('blank')}
              className={`p-3 rounded-xl border-2 cursor-pointer transition-all flex items-center justify-between ${
                selectedTemplateId === 'blank'
                  ? 'border-indigo-600 bg-indigo-50/50 font-semibold'
                  : 'border-slate-200 hover:border-slate-300 bg-white'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-slate-100 text-slate-700">
                  <FilePlus2 className="w-4 h-4" />
                </div>
                <div>
                  <h6 className="text-xs font-bold text-slate-900">Commencer avec un tunnel vierge</h6>
                  <p className="text-[11px] text-slate-500">2 étapes de base (Capture + Remerciement) à personnaliser</p>
                </div>
              </div>
              {selectedTemplateId === 'blank' && <CheckCircle className="w-4 h-4 text-indigo-600 shrink-0" />}
            </div>

            {/* Template options */}
            {templates.slice(0, 2).map(tpl => (
              <div
                key={tpl.id}
                onClick={() => setSelectedTemplateId(tpl.id)}
                className={`p-3 rounded-xl border-2 cursor-pointer transition-all flex items-center justify-between ${
                  selectedTemplateId === tpl.id
                    ? 'border-indigo-600 bg-indigo-50/50 font-semibold'
                    : 'border-slate-200 hover:border-slate-300 bg-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-amber-50 text-amber-700">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h6 className="text-xs font-bold text-slate-900">{tpl.name}</h6>
                      <span className="text-[10px] bg-amber-100 text-amber-800 px-1.5 py-0.2 rounded font-semibold">
                        {tpl.badge}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500">{tpl.stepsCount} étapes pré-configurées • {tpl.conversionHighlight}</p>
                  </div>
                </div>
                {selectedTemplateId === tpl.id && <CheckCircle className="w-4 h-4 text-indigo-600 shrink-0" />}
              </div>
            ))}
          </div>
        </div>

        {/* Currency setting */}
        <div className="flex items-center justify-between pt-2 border-t border-slate-100">
          <div>
            <span className="text-xs font-bold text-slate-700">Devise principale du tunnel</span>
            <p className="text-[11px] text-slate-400">Paiement Mobile Money ou International</p>
          </div>
          <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200">
            {(['FCFA', 'EUR', 'USD'] as CurrencyType[]).map(c => (
              <button
                key={c}
                type="button"
                onClick={() => setCurrency(c)}
                className={`px-3 py-1 text-xs font-semibold rounded-lg transition-colors ${
                  currency === c ? 'bg-white text-indigo-700 shadow-xs' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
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
              <span>Création en cours...</span>
            ) : (
              <>
                <span>Créer et ouvrir le builder</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </form>
    </Modal>
  );
};
