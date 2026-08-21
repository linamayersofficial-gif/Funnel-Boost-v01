'use client';

import React, { useState } from 'react';
import { PageBlock, BlockStyle } from '@/types/funnel';
import { useFunnel } from '@/lib/store';
import {
  Settings,
  Palette,
  Maximize2,
  Smartphone,
  Trash2,
  Copy,
  ArrowUp,
  ArrowDown,
  X,
  Type,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Sparkles,
  Link2
} from 'lucide-react';

interface PropertiesPanelProps {
  block: PageBlock | null;
  funnelId: string;
  stepId: string;
  onUpdateBlock: (updatedBlock: PageBlock) => void;
  onDeleteBlock: (blockId: string) => void;
  onDuplicateBlock: (blockId: string) => void;
  onMoveUp: (blockId: string) => void;
  onMoveDown: (blockId: string) => void;
  onClose: () => void;
}

export const PropertiesPanel: React.FC<PropertiesPanelProps> = ({
  block,
  funnelId,
  stepId,
  onUpdateBlock,
  onDeleteBlock,
  onDuplicateBlock,
  onMoveUp,
  onMoveDown,
  onClose
}) => {
  const { funnels } = useFunnel();
  const currentFunnel = funnels.find(f => f.id === funnelId);

  const [activeTab, setActiveTab] = useState<'content' | 'style' | 'spacing' | 'responsive'>('content');

  if (!block) {
    return (
      <aside className="w-72 bg-white border-l border-slate-200 flex flex-col h-full items-center justify-center p-6 text-center text-slate-400 select-none z-20">
        <Settings className="w-8 h-8 text-slate-300 mb-3 animate-pulse" />
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">Aucun élément sélectionné</h4>
        <p className="text-xs text-slate-500 mt-1 leading-relaxed">
          Cliquez sur un bloc sur le canvas central pour modifier son contenu, son design et ses actions.
        </p>
      </aside>
    );
  }

  const handleContentChange = (key: string, value: any) => {
    onUpdateBlock({
      ...block,
      content: {
        ...block.content,
        [key]: value
      }
    });
  };

  const handleStyleChange = (key: keyof BlockStyle, value: any) => {
    onUpdateBlock({
      ...block,
      style: {
        ...block.style,
        [key]: value
      }
    });
  };

  const handleResponsiveChange = (key: 'hideMobile' | 'hideDesktop', value: boolean) => {
    onUpdateBlock({
      ...block,
      responsive: {
        ...block.responsive,
        [key]: value
      }
    });
  };

  return (
    <aside className="w-72 bg-white border-l border-slate-200 flex flex-col h-full select-none z-20 overflow-hidden">
      {/* Header with Quick Actions */}
      <div className="p-3 border-b border-slate-100 flex items-center justify-between bg-white">
        <div className="flex items-center gap-1.5 min-w-0">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-900 truncate">
            {block.type.replace('-', ' ')}
          </span>
          <span className="text-[10px] font-mono text-slate-400 bg-slate-100 px-1 rounded">
            #{block.id.slice(-4)}
          </span>
        </div>

        <div className="flex items-center gap-0.5">
          <button
            onClick={() => onMoveUp(block.id)}
            className="p-1 rounded text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors"
            title="Monter"
          >
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => onMoveDown(block.id)}
            className="p-1 rounded text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors"
            title="Descendre"
          >
            <ArrowDown className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => onDuplicateBlock(block.id)}
            className="p-1 rounded text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors"
            title="Dupliquer"
          >
            <Copy className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => onDeleteBlock(block.id)}
            className="p-1 rounded text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition-colors"
            title="Supprimer"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={onClose}
            className="p-1 rounded text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors ml-0.5"
            title="Fermer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="p-2 border-b border-slate-100 bg-slate-50">
        <div className="flex items-center bg-slate-200/70 p-0.5 rounded-md text-xs font-semibold gap-0.5">
          {[
            { id: 'content', label: 'Contenu' },
            { id: 'style', label: 'Design' },
            { id: 'spacing', label: 'Espace' },
            { id: 'responsive', label: 'Mobile' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex-1 py-1 text-center rounded text-[11px] font-bold transition-all ${
                activeTab === tab.id
                  ? 'bg-white text-slate-900 shadow-xs border border-slate-200'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Panel Body */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 text-xs text-slate-700">
        {/* Tab 1: Contenu & Actions */}
        {activeTab === 'content' && (
          <div className="space-y-4">
            {/* Title / Main Text */}
            {(block.content.title !== undefined || block.content.text !== undefined) && (
              <div>
                <label className="block font-bold text-[11px] uppercase tracking-wider text-slate-700 mb-1.5">
                  {block.type === 'heading' ? 'Titre Principal' : block.type === 'button' ? 'Texte du Bouton' : 'Texte'}
                </label>
                {block.type === 'heading' || block.type === 'button' || block.type === 'badge' ? (
                  <input
                    type="text"
                    value={block.content.title || block.content.text || ''}
                    onChange={e => handleContentChange(block.content.title !== undefined ? 'title' : 'text', e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-xs"
                  />
                ) : (
                  <textarea
                    rows={3}
                    value={block.content.text || block.content.title || ''}
                    onChange={e => handleContentChange(block.content.text !== undefined ? 'text' : 'title', e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-xs"
                  />
                )}
              </div>
            )}

            {/* Subtitle */}
            {block.content.subtitle !== undefined && (
              <div>
                <label className="block font-bold text-[11px] uppercase tracking-wider text-slate-700 mb-1.5">Sous-titre / Promesse</label>
                <textarea
                  rows={2}
                  value={block.content.subtitle || ''}
                  onChange={e => handleContentChange('subtitle', e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-xs"
                />
              </div>
            )}

            {/* Media URL */}
            {(block.type === 'image' || block.type === 'video') && (
              <div>
                <label className="block font-bold text-[11px] uppercase tracking-wider text-slate-700 mb-1.5">
                  {block.type === 'image' ? 'URL de l\'image' : 'URL de la vidéo'}
                </label>
                <input
                  type="text"
                  value={block.content.url || ''}
                  onChange={e => handleContentChange('url', e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 font-mono text-[11px]"
                />
                {block.content.caption !== undefined && (
                  <div className="mt-2">
                    <label className="block font-bold text-[11px] uppercase tracking-wider text-slate-700 mb-1.5">Légende</label>
                    <input
                      type="text"
                      value={block.content.caption || ''}
                      onChange={e => handleContentChange('caption', e.target.value)}
                      className="w-full px-3 py-2 bg-white border border-slate-200 rounded-md text-xs"
                    />
                  </div>
                )}
              </div>
            )}

            {/* Benefits AIDA Items */}
            {block.type === 'benefits-aida' && (
              <div>
                <label className="block font-bold text-[11px] uppercase tracking-wider text-slate-700 mb-1.5">Liste des bénéfices</label>
                <div className="space-y-2">
                  {(block.content.items || []).map((item: string, i: number) => (
                    <div key={i} className="flex gap-1.5">
                      <input
                        type="text"
                        value={item}
                        onChange={e => {
                          const newItems = [...block.content.items];
                          newItems[i] = e.target.value;
                          handleContentChange('items', newItems);
                        }}
                        className="flex-1 px-2.5 py-1.5 bg-white border border-slate-200 rounded-md text-xs"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const newItems = block.content.items.filter((_: any, idx: number) => idx !== i);
                          handleContentChange('items', newItems);
                        }}
                        className="p-1 text-slate-400 hover:text-rose-500"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() => {
                      const newItems = [...(block.content.items || []), 'Nouveau bénéfice irrésistible'];
                      handleContentChange('items', newItems);
                    }}
                    className="w-full py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-md text-xs font-semibold"
                  >
                    + Ajouter un bénéfice
                  </button>
                </div>
              </div>
            )}

            {/* Button / Form Action */}
            {(block.type === 'button' || block.type === 'optin-form' || block.type === 'checkout-box') && (
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 space-y-2">
                <div className="flex items-center gap-1.5 font-bold text-slate-900 text-xs">
                  <Link2 className="w-3.5 h-3.5 text-indigo-600" />
                  <span>Action de redirection</span>
                </div>
                <label className="block text-[10px] uppercase font-bold text-slate-500">Destination :</label>
                <select
                  value={block.content.redirectStepId || 'next'}
                  onChange={e => handleContentChange('redirectStepId', e.target.value)}
                  className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-md text-xs font-medium focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="next">➡️ Étape suivante du tunnel</option>
                  {currentFunnel?.steps.map(step => (
                    <option key={step.id} value={step.id}>
                      Étape {step.stepNumber} : {step.name}
                    </option>
                  ))}
                  <option value="external">🌐 URL externe personnalisée</option>
                </select>
                {block.content.redirectStepId === 'external' && (
                  <input
                    type="text"
                    placeholder="https://..."
                    value={block.content.externalUrl || ''}
                    onChange={e => handleContentChange('externalUrl', e.target.value)}
                    className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-md text-xs font-mono"
                  />
                )}
              </div>
            )}

            {/* Checkout settings */}
            {block.type === 'checkout-box' && (
              <div className="space-y-3 pt-2">
                <div>
                  <label className="block font-bold text-[11px] uppercase tracking-wider text-slate-700 mb-1">Nom du produit</label>
                  <input
                    type="text"
                    value={block.content.productName || ''}
                    onChange={e => handleContentChange('productName', e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-md text-xs"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block font-bold text-[11px] uppercase tracking-wider text-slate-700 mb-1">Prix Promo</label>
                    <input
                      type="number"
                      value={block.content.productPrice || 25000}
                      onChange={e => handleContentChange('productPrice', Number(e.target.value))}
                      className="w-full px-3 py-2 bg-white border border-slate-200 rounded-md text-xs"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-[11px] uppercase tracking-wider text-slate-700 mb-1">Prix Barré</label>
                    <input
                      type="number"
                      value={block.content.originalPrice || 75000}
                      onChange={e => handleContentChange('originalPrice', Number(e.target.value))}
                      className="w-full px-3 py-2 bg-white border border-slate-200 rounded-md text-xs"
                    />
                  </div>
                </div>

                {/* Order bump toggle */}
                <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 space-y-2">
                  <label className="flex items-center justify-between font-bold text-slate-800 text-xs">
                    <span>Activer Order Bump</span>
                    <input
                      type="checkbox"
                      checked={block.content.hasOrderBump ?? true}
                      onChange={e => handleContentChange('hasOrderBump', e.target.checked)}
                      className="w-4 h-4 text-indigo-600 rounded"
                    />
                  </label>
                  {block.content.hasOrderBump && (
                    <>
                      <input
                        type="text"
                        placeholder="Titre du Bump"
                        value={block.content.bumpTitle || ''}
                        onChange={e => handleContentChange('bumpTitle', e.target.value)}
                        className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-md text-xs"
                      />
                      <input
                        type="number"
                        placeholder="Prix du Bump"
                        value={block.content.bumpPrice || 5000}
                        onChange={e => handleContentChange('bumpPrice', Number(e.target.value))}
                        className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-md text-xs"
                      />
                    </>
                  )}
                </div>
              </div>
            )}

            {/* Booking / Google Calendar Block Settings */}
            {block.type === 'booking' && (
              <div className="space-y-3 pt-2">
                <div className="p-3 bg-indigo-50/70 border border-indigo-100 rounded-xl space-y-1">
                  <span className="text-[11px] font-bold text-indigo-900 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                    Synchronisation Google Calendar
                  </span>
                  <p className="text-[10px] text-indigo-700 leading-tight">
                    Les créneaux sont vérifiés en direct et chaque réservation génère une visio Google Meet avec invitation automatique.
                  </p>
                </div>

                <div>
                  <label className="block font-bold text-[11px] uppercase tracking-wider text-slate-700 mb-1">Titre de la session</label>
                  <input
                    type="text"
                    value={block.content.title || ''}
                    onChange={e => handleContentChange('title', e.target.value)}
                    placeholder="Planifiez votre session"
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-md text-xs font-medium"
                  />
                </div>

                <div>
                  <label className="block font-bold text-[11px] uppercase tracking-wider text-slate-700 mb-1">Description / Instructions</label>
                  <textarea
                    rows={2}
                    value={block.content.description || ''}
                    onChange={e => handleContentChange('description', e.target.value)}
                    placeholder="Sélectionnez une date..."
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-md text-xs"
                  />
                </div>

                <div>
                  <label className="block font-bold text-[11px] uppercase tracking-wider text-slate-700 mb-1">Durée du rendez-vous</label>
                  <select
                    value={block.content.durationMinutes || 30}
                    onChange={e => handleContentChange('durationMinutes', Number(e.target.value))}
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-md text-xs font-medium"
                  >
                    <option value={15}>15 minutes (Appel découverte rapide)</option>
                    <option value={30}>30 minutes (Session standard)</option>
                    <option value={45}>45 minutes (Audit approfondi)</option>
                    <option value={60}>60 minutes (Coaching 1-on-1 complet)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-[11px] uppercase tracking-wider text-slate-700 mb-1">Texte du bouton</label>
                  <input
                    type="text"
                    value={block.content.buttonText || ''}
                    onChange={e => handleContentChange('buttonText', e.target.value)}
                    placeholder="Confirmer Mon Rendez-vous"
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-md text-xs font-medium"
                  />
                </div>
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Design & Style */}
        {activeTab === 'style' && (
          <div className="space-y-4">
            {/* Background Color */}
            <div>
              <label className="block font-bold text-slate-700 mb-1.5">Couleur de fond</label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={block.style?.backgroundColor || '#ffffff'}
                  onChange={e => handleStyleChange('backgroundColor', e.target.value)}
                  className="w-8 h-8 rounded-lg border border-slate-200 cursor-pointer p-0"
                />
                <input
                  type="text"
                  value={block.style?.backgroundColor || '#ffffff'}
                  onChange={e => handleStyleChange('backgroundColor', e.target.value)}
                  className="flex-1 px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg font-mono text-xs"
                />
              </div>
            </div>

            {/* Text Color */}
            <div>
              <label className="block font-bold text-slate-700 mb-1.5">Couleur du texte</label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={block.style?.textColor || '#0f172a'}
                  onChange={e => handleStyleChange('textColor', e.target.value)}
                  className="w-8 h-8 rounded-lg border border-slate-200 cursor-pointer p-0"
                />
                <input
                  type="text"
                  value={block.style?.textColor || '#0f172a'}
                  onChange={e => handleStyleChange('textColor', e.target.value)}
                  className="flex-1 px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg font-mono text-xs"
                />
              </div>
            </div>

            {/* Text Alignment */}
            <div>
              <label className="block font-bold text-slate-700 mb-1.5">Alignement du texte</label>
              <div className="grid grid-cols-3 gap-1 bg-slate-100 p-1 rounded-xl">
                {[
                  { id: 'left', icon: AlignLeft },
                  { id: 'center', icon: AlignCenter },
                  { id: 'right', icon: AlignRight },
                ].map(align => {
                  const Icon = align.icon;
                  const isSelected = (block.style?.textAlign || 'left') === align.id;
                  return (
                    <button
                      key={align.id}
                      type="button"
                      onClick={() => handleStyleChange('textAlign', align.id)}
                      className={`py-1.5 flex items-center justify-center rounded-lg transition-colors ${
                        isSelected ? 'bg-white text-indigo-700 shadow-xs' : 'text-slate-500 hover:text-slate-900'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Font Size */}
            <div>
              <label className="block font-bold text-slate-700 mb-1.5">Taille de police</label>
              <select
                value={block.style?.fontSize || 'base'}
                onChange={e => handleStyleChange('fontSize', e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
              >
                <option value="sm">Petite (sm)</option>
                <option value="base">Normale (base)</option>
                <option value="lg">Moyenne (lg)</option>
                <option value="xl">Grande (xl)</option>
                <option value="2xl">Titre 2XL</option>
                <option value="3xl">Titre 3XL</option>
                <option value="4xl">Gros Titre 4XL</option>
                <option value="5xl">Impact 5XL</option>
              </select>
            </div>

            {/* Border Radius */}
            <div>
              <label className="block font-bold text-slate-700 mb-1.5">Arrondi des coins (Radius)</label>
              <select
                value={block.style?.borderRadius || 'none'}
                onChange={e => handleStyleChange('borderRadius', e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
              >
                <option value="none">Carré (none)</option>
                <option value="sm">Légèrement arrondi (sm)</option>
                <option value="md">Moyen (md)</option>
                <option value="lg">Arrondi (lg)</option>
                <option value="xl">Très arrondi (xl)</option>
                <option value="2xl">Card 2XL (2xl)</option>
                <option value="full">Pilule complète (full)</option>
              </select>
            </div>

            {/* Shadow */}
            <div>
              <label className="block font-bold text-slate-700 mb-1.5">Ombre portée (Shadow)</label>
              <select
                value={block.style?.shadow || 'none'}
                onChange={e => handleStyleChange('shadow', e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
              >
                <option value="none">Aucune ombre</option>
                <option value="sm">Ombre discrète (sm)</option>
                <option value="md">Ombre standard (md)</option>
                <option value="lg">Ombre prononcée (lg)</option>
                <option value="xl">Ombre SaaS premium (xl)</option>
              </select>
            </div>
          </div>
        )}

        {/* Tab 3: Espacement */}
        {activeTab === 'spacing' && (
          <div className="space-y-4">
            <div>
              <div className="flex justify-between font-bold text-slate-700 mb-1">
                <span>Marge Haute (Margin Top)</span>
                <span>{block.style?.marginTop ?? 0}</span>
              </div>
              <input
                type="range"
                min={0}
                max={12}
                step={1}
                value={block.style?.marginTop ?? 0}
                onChange={e => handleStyleChange('marginTop', Number(e.target.value))}
                className="w-full accent-indigo-600"
              />
            </div>

            <div>
              <div className="flex justify-between font-bold text-slate-700 mb-1">
                <span>Marge Basse (Margin Bottom)</span>
                <span>{block.style?.marginBottom ?? 2}</span>
              </div>
              <input
                type="range"
                min={0}
                max={12}
                step={1}
                value={block.style?.marginBottom ?? 2}
                onChange={e => handleStyleChange('marginBottom', Number(e.target.value))}
                className="w-full accent-indigo-600"
              />
            </div>

            <div>
              <div className="flex justify-between font-bold text-slate-700 mb-1">
                <span>Rembourrage Vertical (Padding Y)</span>
                <span>{block.style?.paddingY ?? 3}</span>
              </div>
              <input
                type="range"
                min={0}
                max={12}
                step={1}
                value={block.style?.paddingY ?? 3}
                onChange={e => handleStyleChange('paddingY', Number(e.target.value))}
                className="w-full accent-indigo-600"
              />
            </div>

            <div>
              <div className="flex justify-between font-bold text-slate-700 mb-1">
                <span>Rembourrage Horizontal (Padding X)</span>
                <span>{block.style?.paddingX ?? 4}</span>
              </div>
              <input
                type="range"
                min={0}
                max={12}
                step={1}
                value={block.style?.paddingX ?? 4}
                onChange={e => handleStyleChange('paddingX', Number(e.target.value))}
                className="w-full accent-indigo-600"
              />
            </div>
          </div>
        )}

        {/* Tab 4: Responsive */}
        {activeTab === 'responsive' && (
          <div className="space-y-4">
            <p className="text-xs text-slate-500 leading-relaxed">
              Contrôlez l&apos;affichage de cet élément selon l&apos;appareil du visiteur.
            </p>

            <div className="p-3 rounded-xl border border-slate-200 bg-slate-50 space-y-3">
              <label className="flex items-center justify-between cursor-pointer">
                <div>
                  <span className="font-bold text-slate-800">Masquer sur Mobile</span>
                  <p className="text-[10px] text-slate-400">Invisible sur smartphones (&lt; 768px)</p>
                </div>
                <input
                  type="checkbox"
                  checked={block.responsive?.hideMobile ?? false}
                  onChange={e => handleResponsiveChange('hideMobile', e.target.checked)}
                  className="w-4 h-4 text-indigo-600 rounded"
                />
              </label>

              <div className="border-t border-slate-200" />

              <label className="flex items-center justify-between cursor-pointer">
                <div>
                  <span className="font-bold text-slate-800">Masquer sur Desktop</span>
                  <p className="text-[10px] text-slate-400">Invisible sur écrans larges (&gt; 768px)</p>
                </div>
                <input
                  type="checkbox"
                  checked={block.responsive?.hideDesktop ?? false}
                  onChange={e => handleResponsiveChange('hideDesktop', e.target.checked)}
                  className="w-4 h-4 text-indigo-600 rounded"
                />
              </label>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
};
