'use client';

import React, { useState } from 'react';
import { PageBlock } from '@/types/funnel';
import { useFunnel } from '@/lib/store';
import { 
  Sparkles, 
  X, 
  Check, 
  Copy, 
  ArrowRight, 
  Send, 
  Zap, 
  Flame, 
  ShieldCheck, 
  CreditCard,
  RefreshCw
} from 'lucide-react';

interface AICopywriterDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onInsertBlocks: (blocks: PageBlock[]) => void;
}

export const AICopywriterDrawer: React.FC<AICopywriterDrawerProps> = ({
  isOpen,
  onClose,
  onInsertBlocks
}) => {
  const { showToast } = useFunnel();

  const [productTopic, setProductTopic] = useState('Pack E-commerce Cosmétique Naturelle & Soins');
  const [copyFramework, setCopyFramework] = useState<'AIDA' | 'PAS'>('AIDA');
  const [targetAudience, setTargetAudience] = useState('Femmes actives (Abidjan, Dakar, Douala)');
  const [priceFCFA, setPriceFCFA] = useState(15000);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedResult, setGeneratedResult] = useState<{
    page_title: string;
    blocks: any[];
  } | null>(null);

  if (!isOpen) return null;

  const handleGenerateCopy = () => {
    setIsGenerating(true);
    setTimeout(() => {
      // High-converting AIDA / PAS blocks tailored for the Francophone African market
      const result = {
        page_title: `Offre Exclusive : ${productTopic}`,
        blocks: [
          {
            type: 'heading',
            title: copyFramework === 'AIDA'
              ? `Le Secret Pour Réussir Avec "${productTopic}" En Moins De 14 Jours`
              : `Marre De Perdre Votre Temps Et Votre Argent ? Voici La Solution Définitive.`,
            subtitle: '100% Adapté au marché africain • Paiement direct par Wave, Orange Money et MTN MoMo via Chariow'
          },
          {
            type: 'badge',
            text: '🔥 OFFRE SPÉCIALE LIMITÉE AUX 50 PREMIÈRES COMMANDES'
          },
          {
            type: 'image',
            placeholder_url: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800&auto=format&fit=crop&q=80',
            caption: 'Produit authentique garanti • Livraison rapide à domicile ou au bureau'
          },
          {
            type: 'benefits',
            items: [
              'Élimine la frustration dès la première utilisation avec des résultats prouvés.',
              'Gain de temps massif : méthode clé en main testée par plus de 1 200 clients satisfaits.',
              'Facilité d\'accès totale : commandez en 1 clic sans avoir besoin d\'une carte bancaire internationale.'
            ]
          },
          {
            type: 'checkout',
            cta_text: `Commander Maintenant (${priceFCFA.toLocaleString('fr-FR')} FCFA via Mobile Money)`,
            price_fcfa: priceFCFA,
            payment_provider: 'chariow',
            features: [
              'Accès immédiat et garanti',
              'Paiement 100% sécurisé via Mobile Money (Wave, Orange, MoMo)',
              'Assistance WhatsApp VIP 7j/7 incluse'
            ]
          }
        ]
      };

      setGeneratedResult(result);
      setIsGenerating(false);
      showToast({
        type: 'success',
        title: 'Copywriting généré avec succès !',
        message: 'Structure AIDA prête à être injectée dans votre page.'
      });
    }, 600);
  };

  const handleApplyToCanvas = () => {
    if (!generatedResult) return;

    // Convert into FunnelBoost PageBlocks
    const formattedBlocks: PageBlock[] = [
      {
        id: `ai-badge-${Date.now()}`,
        type: 'badge',
        content: { text: generatedResult.blocks[1].text },
        style: {
          backgroundColor: '#fef3c7',
          textColor: '#92400e',
          borderRadius: 'full',
          textAlign: 'center',
          marginBottom: 2
        }
      },
      {
        id: `ai-head-${Date.now()}`,
        type: 'heading',
        content: {
          title: generatedResult.blocks[0].title,
          subtitle: generatedResult.blocks[0].subtitle
        },
        style: {
          textAlign: 'center',
          fontSize: '4xl',
          fontWeight: 'bold',
          textColor: '#0f172a'
        }
      },
      {
        id: `ai-img-${Date.now()}`,
        type: 'image',
        content: {
          url: generatedResult.blocks[2].placeholder_url,
          caption: generatedResult.blocks[2].caption
        },
        style: {
          borderRadius: 'xl',
          shadow: 'md',
          marginBottom: 4
        }
      },
      {
        id: `ai-benefits-${Date.now()}`,
        type: 'benefits-aida',
        content: {
          title: 'Pourquoi cette offre fait la différence :',
          items: generatedResult.blocks[3].items
        },
        style: {
          backgroundColor: '#ffffff',
          borderRadius: 'xl',
          paddingY: 5,
          paddingX: 5,
          borderColor: '#e2e8f0',
          borderWidth: 1,
          shadow: 'md'
        }
      },
      {
        id: `ai-chk-${Date.now()}`,
        type: 'checkout-box',
        content: {
          productName: generatedResult.page_title,
          productPrice: generatedResult.blocks[4].price_fcfa,
          originalPrice: generatedResult.blocks[4].price_fcfa * 2,
          currency: 'FCFA',
          buttonText: generatedResult.blocks[4].cta_text,
          hasOrderBump: true,
          bumpTitle: 'Ajouter le pack d\'accélération Express (+5 000 FCFA)',
          bumpPrice: 5000,
          guaranteeText: 'Paiement Chariow & Mobile Money 100% sécurisé'
        },
        style: {
          backgroundColor: '#f8fafc',
          borderRadius: '2xl',
          paddingY: 6,
          paddingX: 6,
          borderColor: '#6366f1',
          borderWidth: 2,
          shadow: 'xl'
        }
      }
    ];

    onInsertBlocks(formattedBlocks);
    showToast({
      type: 'success',
      title: 'Blocs insérés sur le canvas !',
      message: 'Vous pouvez maintenant modifier les textes et le style selon vos besoins.'
    });
    onClose();
  };

  return (
    <div className="fixed inset-y-0 right-0 z-50 w-full sm:w-[480px] bg-white shadow-2xl border-l border-slate-200 flex flex-col animate-in slide-in-from-right duration-200">
      {/* Header */}
      <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-gradient-to-r from-slate-900 to-indigo-950 text-white">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-amber-400 text-slate-950 font-bold">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-bold text-sm">Funnel Boost AI Copywriter</h3>
            <p className="text-[11px] text-slate-300">Générateur AIDA / PAS pour l&apos;Afrique Francophone</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="text-slate-400 hover:text-white p-1 rounded-lg transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Body */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 text-xs">
        {/* Form Inputs */}
        <div className="space-y-3">
          <div>
            <label className="block font-bold text-slate-700 mb-1">
              Produit ou Service à vendre
            </label>
            <input
              type="text"
              value={productTopic}
              onChange={e => setProductTopic(e.target.value)}
              placeholder="Ex: Formation E-com, Montre Connectée, Coaching..."
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 font-medium"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Structure Copywriting</label>
              <select
                value={copyFramework}
                onChange={e => setCopyFramework(e.target.value as any)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold"
              >
                <option value="AIDA">Structure AIDA (Attention, Intérêt, Désir, Action)</option>
                <option value="PAS">Structure PAS (Problème, Agitation, Solution)</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Prix (FCFA)</label>
              <input
                type="number"
                value={priceFCFA}
                onChange={e => setPriceFCFA(Number(e.target.value))}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold"
              />
            </div>
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Public cible & Marché</label>
            <input
              type="text"
              value={targetAudience}
              onChange={e => setTargetAudience(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
            />
          </div>

          <button
            onClick={handleGenerateCopy}
            disabled={isGenerating}
            className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 active:scale-98 text-white rounded-xl font-bold flex items-center justify-center gap-2 shadow-md shadow-indigo-600/20 transition-all disabled:opacity-50"
          >
            {isGenerating ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Génération des arguments AIDA...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Générer le Copywriting Haute Conversion</span>
              </>
            )}
          </button>
        </div>

        {/* Results Preview Box */}
        {generatedResult && (
          <div className="mt-4 p-3.5 bg-slate-900 text-slate-100 rounded-2xl border border-slate-800 space-y-3 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="text-[11px] font-mono text-emerald-400 font-bold">
                ✓ JSON AIDA Valide Généré
              </span>
              <span className="text-[10px] text-slate-400">Mobile Money Chariow Ready</span>
            </div>

            <div className="font-mono text-[10.5px] bg-slate-950 p-2.5 rounded-xl max-h-56 overflow-y-auto text-slate-300 leading-relaxed">
              <pre>{JSON.stringify(generatedResult, null, 2)}</pre>
            </div>

            <button
              onClick={handleApplyToCanvas}
              className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/20 transition-all text-xs"
            >
              <span>Insérer ces blocs directement sur ma page</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
