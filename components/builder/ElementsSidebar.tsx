'use client';

import React, { useState } from 'react';
import { 
  Type, 
  Heading1, 
  Image as ImageIcon, 
  PlaySquare, 
  Square, 
  SlidersHorizontal, 
  LayoutGrid, 
  Minus, 
  SplitSquareVertical, 
  Mail, 
  CreditCard, 
  Star, 
  HelpCircle, 
  ShieldCheck, 
  Flame, 
  Sparkles, 
  Clock, 
  Tag, 
  TrendingUp, 
  ListChecks, 
  Plus,
  Layers,
  ArrowRight,
  Calendar
} from 'lucide-react';
import { BlockType, FunnelStep } from '@/types/funnel';

interface ElementsSidebarProps {
  steps?: FunnelStep[];
  currentStepId?: string;
  onSelectStep?: (stepId: string) => void;
  onAddBlock: (type: BlockType) => void;
  onOpenAICopywriter: () => void;
}

export const ElementsSidebar: React.FC<ElementsSidebarProps> = ({
  steps = [],
  currentStepId,
  onSelectStep,
  onAddBlock,
  onOpenAICopywriter
}) => {
  const [activeTab, setActiveTab] = useState<'elements' | 'steps'>('elements');

  const coreElements = [
    { type: 'heading' as BlockType, label: 'Titre H1/H2', icon: Heading1 },
    { type: 'text' as BlockType, label: 'Paragraphe', icon: Type },
    { type: 'button' as BlockType, label: 'Bouton CTA', icon: Flame },
    { type: 'image' as BlockType, label: 'Image', icon: ImageIcon },
    { type: 'video' as BlockType, label: 'Vidéo Vente', icon: PlaySquare },
    { type: 'optin-form' as BlockType, label: 'Opt-in Form', icon: Mail },
    { type: 'booking' as BlockType, label: 'Google Calendar RDV', icon: Calendar },
    { type: 'checkout-box' as BlockType, label: 'Checkout Box', icon: CreditCard },
    { type: 'upsell-card' as BlockType, label: 'Upsell 1-Click', icon: TrendingUp },
    { type: 'benefits-aida' as BlockType, label: 'Bénéfices AIDA', icon: ListChecks },
    { type: 'testimonials' as BlockType, label: 'Témoignages', icon: Star },
    { type: 'guarantee' as BlockType, label: 'Garantie', icon: ShieldCheck },
    { type: 'countdown' as BlockType, label: 'Compte à Rebours', icon: Clock },
  ];

  return (
    <aside className="w-64 bg-white border-r border-slate-200 flex flex-col h-full shrink-0 select-none z-20 overflow-hidden">
      {/* Top Header with Tab Switcher */}
      <div className="p-3 border-b border-slate-100 flex items-center justify-between">
        <div className="flex items-center bg-slate-100 p-0.5 rounded-md text-xs font-semibold w-full">
          <button
            onClick={() => setActiveTab('elements')}
            className={`flex-1 py-1 text-center rounded text-[11px] font-bold transition-all ${
              activeTab === 'elements'
                ? 'bg-white text-slate-900 shadow-xs border border-slate-200'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Éléments
          </button>
          <button
            onClick={() => setActiveTab('steps')}
            className={`flex-1 py-1 text-center rounded text-[11px] font-bold transition-all ${
              activeTab === 'steps'
                ? 'bg-white text-slate-900 shadow-xs border border-slate-200'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Étapes ({steps.length})
          </button>
        </div>
      </div>

      {activeTab === 'elements' ? (
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Bibliothèque
            </h3>
            <button
              onClick={onOpenAICopywriter}
              className="flex items-center gap-1 text-[10px] font-bold text-indigo-600 hover:text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-full border border-indigo-100"
            >
              <Sparkles className="w-3 h-3 text-amber-500" />
              <span>IA Magic</span>
            </button>
          </div>

          {/* 2-Column Grid with Dashed Border Cards */}
          <div className="grid grid-cols-2 gap-2">
            {coreElements.map(item => {
              const Icon = item.icon;
              return (
                <button
                  key={item.type}
                  onClick={() => onAddBlock(item.type)}
                  className="p-3 bg-slate-50 rounded-lg border border-dashed border-slate-300 flex flex-col items-center gap-1.5 cursor-pointer hover:bg-slate-100 hover:border-indigo-300 transition-colors text-center group"
                >
                  <Icon className="w-5 h-5 text-slate-500 group-hover:text-indigo-600 transition-colors" />
                  <span className="text-[11px] font-bold text-slate-700 group-hover:text-slate-950 truncate max-w-full">
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 text-[11px] text-slate-500 space-y-1 text-center">
            <p className="font-semibold text-slate-700">💡 Conseil Conversion</p>
            <p>Cliquez sur un élément pour l&apos;insérer dans votre page.</p>
          </div>
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
            Parcours du Tunnel
          </h3>
          <div className="space-y-2">
            {steps.map(step => {
              const isActive = step.id === currentStepId;
              return (
                <div
                  key={step.id}
                  onClick={() => onSelectStep && onSelectStep(step.id)}
                  className={`flex items-center gap-3 p-2.5 rounded-lg border transition-all cursor-pointer ${
                    isActive
                      ? 'bg-indigo-50 rounded-lg border-indigo-200 shadow-2xs'
                      : 'bg-white border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <span
                    className={`w-6 h-6 rounded text-[10px] flex items-center justify-center font-bold shrink-0 ${
                      isActive
                        ? 'bg-indigo-600 text-white'
                        : 'bg-slate-100 text-slate-600 border border-slate-200'
                    }`}
                  >
                    {step.stepNumber}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className={`text-xs font-bold truncate ${isActive ? 'text-indigo-950' : 'text-slate-800'}`}>
                      {step.name}
                    </p>
                    <p className="text-[10px] text-slate-400 truncate font-mono">
                      {step.slug}.html
                    </p>
                  </div>
                  {isActive && (
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-600" />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Footer Info */}
      <div className="p-3 border-t border-slate-100 bg-slate-50 text-[10px] text-slate-400 text-center font-medium">
        FunnelBoost Clean Minimal v1.0
      </div>
    </aside>
  );
};

