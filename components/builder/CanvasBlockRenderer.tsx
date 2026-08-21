'use client';

import React from 'react';
import { PageBlock, FunnelStep } from '@/types/funnel';
import { 
  Check, 
  Star, 
  ShieldCheck, 
  Flame, 
  ArrowRight, 
  Lock, 
  Play, 
  HelpCircle, 
  CreditCard,
  Phone,
  Mail,
  User,
  ShoppingBag,
  Sparkles,
  ArrowUp,
  ArrowDown,
  Copy,
  Trash2,
  Calendar
} from 'lucide-react';
import { formatCurrency } from '@/lib/mockData';
import { InteractiveBookingBlock } from './InteractiveBookingBlock';

interface CanvasBlockRendererProps {
  block: PageBlock;
  isSelected?: boolean;
  isInteractive?: boolean; // If in preview or live public player
  onSelect?: (block: PageBlock) => void;
  onMoveUp?: (id: string) => void;
  onMoveDown?: (id: string) => void;
  onDuplicate?: (id: string) => void;
  onDelete?: (id: string) => void;
  onTriggerAction?: (actionType: string, payload?: any) => void;
}

const CanvasBlockRendererComponent: React.FC<CanvasBlockRendererProps> = ({
  block,
  isSelected = false,
  isInteractive = false,
  onSelect,
  onMoveUp,
  onMoveDown,
  onDuplicate,
  onDelete,
  onTriggerAction
}) => {
  const { type, content, style } = block;

  const getFontSizeClass = (size?: string) => {
    switch (size) {
      case 'sm': return 'text-sm';
      case 'base': return 'text-base';
      case 'lg': return 'text-lg';
      case 'xl': return 'text-xl';
      case '2xl': return 'text-2xl';
      case '3xl': return 'text-3xl sm:text-4xl';
      case '4xl': return 'text-3xl sm:text-5xl';
      case '5xl': return 'text-4xl sm:text-6xl';
      default: return 'text-base';
    }
  };

  const getBorderRadiusClass = (r?: string) => {
    switch (r) {
      case 'none': return 'rounded-none';
      case 'sm': return 'rounded-sm';
      case 'md': return 'rounded-md';
      case 'lg': return 'rounded-lg';
      case 'xl': return 'rounded-xl';
      case '2xl': return 'rounded-2xl';
      case 'full': return 'rounded-full';
      default: return 'rounded-xl';
    }
  };

  const getShadowClass = (s?: string) => {
    switch (s) {
      case 'sm': return 'shadow-sm';
      case 'md': return 'shadow-md';
      case 'lg': return 'shadow-lg';
      case 'xl': return 'shadow-xl';
      default: return '';
    }
  };

  // Render the specific component based on block.type
  const renderContent = () => {
    switch (type) {
      case 'heading':
        return (
          <div className="space-y-2">
            <h2
              className={`font-extrabold tracking-tight leading-tight ${getFontSizeClass(style.fontSize || '3xl')}`}
              style={{ color: style.textColor || '#0f172a', textAlign: style.textAlign || 'center' }}
            >
              {content.title || 'Votre Titre Accrocheur Ici'}
            </h2>
            {content.subtitle && (
              <p
                className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed"
                style={{ textAlign: style.textAlign || 'center' }}
              >
                {content.subtitle}
              </p>
            )}
          </div>
        );

      case 'text':
        return (
          <p
            className={`leading-relaxed ${getFontSizeClass(style.fontSize || 'base')}`}
            style={{
              color: style.textColor || '#334155',
              textAlign: style.textAlign || 'left',
              fontWeight: style.fontWeight || 'normal'
            }}
          >
            {content.text || 'Entrez votre paragraphe de vente convaincant...'}
          </p>
        );

      case 'badge':
        return (
          <div className="flex justify-center" style={{ textAlign: style.textAlign || 'center' }}>
            <span
              className={`inline-flex items-center gap-1 px-3.5 py-1 text-xs font-extrabold tracking-wide uppercase ${getBorderRadiusClass(style.borderRadius || 'full')}`}
              style={{
                backgroundColor: style.backgroundColor || '#fef3c7',
                color: style.textColor || '#92400e'
              }}
            >
              {content.text || 'Badge Spécial'}
            </span>
          </div>
        );

      case 'image':
        return (
          <div className="space-y-2">
            <div className={`overflow-hidden ${getBorderRadiusClass(style.borderRadius || 'xl')} ${getShadowClass(style.shadow)}`}>
              <img
                src={content.url || 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900&auto=format&fit=crop&q=80'}
                alt={content.caption || 'Image'}
                className="w-full h-auto max-h-[460px] object-cover"
              />
            </div>
            {content.caption && (
              <p className="text-xs text-slate-500 text-center italic">{content.caption}</p>
            )}
          </div>
        );

      case 'video':
        return (
          <div className={`relative aspect-video bg-slate-900 rounded-2xl overflow-hidden shadow-xl flex items-center justify-center group ${getBorderRadiusClass(style.borderRadius || '2xl')}`}>
            <img
              src={content.url || 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=900&auto=format&fit=crop&q=80'}
              alt="Aperçu vidéo"
              className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-75 transition-opacity"
            />
            <div className="relative z-10 w-16 h-16 rounded-full bg-indigo-600/90 text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
              <Play className="w-8 h-8 fill-white translate-x-0.5" />
            </div>
            {content.caption && (
              <div className="absolute bottom-3 left-4 right-4 text-center z-10">
                <span className="text-xs text-white bg-black/60 px-3 py-1 rounded-full font-medium">
                  {content.caption}
                </span>
              </div>
            )}
          </div>
        );

      case 'button':
        return (
          <div className="space-y-1.5" style={{ textAlign: style.textAlign || 'center' }}>
            <button
              onClick={() => {
                if (isInteractive && onTriggerAction) {
                  onTriggerAction(content.action || 'next_step', content);
                }
              }}
              className={`inline-flex items-center justify-center gap-2 font-extrabold tracking-wide transition-all shadow-md active:scale-98 ${getFontSizeClass(style.fontSize || 'lg')} ${getBorderRadiusClass(style.borderRadius || 'xl')} px-8 py-3.5`}
              style={{
                backgroundColor: style.backgroundColor || '#16a34a',
                color: style.textColor || '#ffffff'
              }}
            >
              <span>{content.text || 'Cliquez ici'}</span>
              <ArrowRight className="w-5 h-5" />
            </button>
            {content.subtext && (
              <p className="text-xs text-slate-500 font-medium">{content.subtext}</p>
            )}
          </div>
        );

      case 'optin-form':
        return (
          <div
            className={`p-6 sm:p-8 space-y-4 border ${getBorderRadiusClass(style.borderRadius || '2xl')} ${getShadowClass(style.shadow || 'lg')}`}
            style={{
              backgroundColor: style.backgroundColor || '#ffffff',
              borderColor: style.borderColor || '#e2e8f0'
            }}
          >
            <div className="text-center space-y-1">
              <h3 className="text-xl font-bold text-slate-900">{content.title || 'Téléchargez votre guide offert'}</h3>
              {content.subtitle && <p className="text-xs text-slate-600">{content.subtitle}</p>}
            </div>

            <form
              onSubmit={e => {
                e.preventDefault();
                if (isInteractive && onTriggerAction) {
                  const form = e.currentTarget;
                  const formData = new FormData(form);
                  onTriggerAction('submit_optin', {
                    name: formData.get('name') || 'Prospect',
                    email: formData.get('email') || 'prospect@gmail.com',
                    phone: formData.get('phone') || '+225 00 00 00 00',
                    redirectStepId: content.redirectStepId
                  });
                }
              }}
              className="space-y-3"
            >
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Votre Prénom & Nom</label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Ex: Jean Kouassi"
                    defaultValue="Alex Belard"
                    className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-slate-900"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Votre Adresse E-mail</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="Ex: jean.kouassi@gmail.com"
                    defaultValue="alex@funnelboost.app"
                    className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-slate-900"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {content.phoneLabel || 'Numéro WhatsApp (pour le lien immédiat)'}
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    name="phone"
                    required
                    placeholder="+225 07 00 00 00 00"
                    defaultValue="+225 07 48 29 10 33"
                    className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-slate-900"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-700 active:scale-98 text-white font-bold text-sm sm:text-base rounded-xl shadow-lg shadow-indigo-600/20 flex items-center justify-center gap-2 transition-all mt-2"
              >
                <span>{content.buttonText || '🚀 Recevoir Mon Accès Immédiat'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <p className="text-[11px] text-slate-400 text-center flex items-center justify-center gap-1 pt-1">
                <Lock className="w-3 h-3 text-emerald-600" /> Vos informations sont strictement confidentielles.
              </p>
            </form>
          </div>
        );

      case 'benefits-aida':
        return (
          <div
            className={`p-5 sm:p-6 space-y-3 ${getBorderRadiusClass(style.borderRadius || 'xl')} border border-slate-200/80`}
            style={{ backgroundColor: style.backgroundColor || '#f8fafc' }}
          >
            {content.title && (
              <h4 className="font-bold text-sm sm:text-base text-slate-900 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-500" />
                <span>{content.title}</span>
              </h4>
            )}
            <ul className="space-y-2.5">
              {(content.items || []).map((item: string, idx: number) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                  <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs">
                    ✓
                  </div>
                  <span className="leading-snug">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        );

      case 'checkout-box':
        return (
          <div
            className={`p-6 sm:p-8 space-y-6 border ${getBorderRadiusClass(style.borderRadius || '2xl')} ${getShadowClass(style.shadow || 'xl')}`}
            style={{ backgroundColor: style.backgroundColor || '#ffffff', borderColor: style.borderColor || '#e2e8f0' }}
          >
            {/* Header / Summary */}
            <div className="flex items-start justify-between border-b border-slate-100 pb-4">
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">
                  Résumé de la Commande
                </span>
                <h3 className="text-lg font-bold text-slate-900 mt-1">{content.productName || 'Pack Funnel Boost Pro'}</h3>
                <p className="text-xs text-slate-500">Accès immédiat + mises à jour incluses</p>
              </div>
              <div className="text-right">
                <div className="text-2xl font-extrabold text-indigo-600">
                  {formatCurrency(content.productPrice || 25000, content.currency || 'FCFA')}
                </div>
                {content.originalPrice && (
                  <div className="text-xs text-slate-400 line-through">
                    {formatCurrency(content.originalPrice, content.currency || 'FCFA')}
                  </div>
                )}
              </div>
            </div>

            {/* Order bump */}
            {content.hasOrderBump && (
              <div className="p-4 bg-amber-50/80 rounded-xl border-2 border-dashed border-amber-300 space-y-1.5 animate-pulse">
                <label className="flex items-start gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="w-5 h-5 text-amber-600 rounded mt-0.5 accent-amber-600"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-amber-950">
                        {content.bumpTitle || 'Oui ! Ajouter l\'accélérateur TikTok Ads'}
                      </span>
                      <span className="text-[11px] font-extrabold bg-amber-200 text-amber-900 px-1.5 py-0.2 rounded">
                        +{formatCurrency(content.bumpPrice || 5000, content.currency || 'FCFA')}
                      </span>
                    </div>
                    <p className="text-[11px] text-amber-800 leading-snug mt-0.5">
                      {content.bumpDescription || '20 scripts vidéo prêts à copier-coller pour décupler vos conversions.'}
                    </p>
                  </div>
                </label>
              </div>
            )}

            {/* Payment Method Badges */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-700">Moyens de paiement acceptés :</label>
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                {[
                  { name: 'Wave', color: 'bg-cyan-50 border-cyan-200 text-cyan-800' },
                  { name: 'Orange Money', color: 'bg-orange-50 border-orange-200 text-orange-800' },
                  { name: 'MTN MoMo', color: 'bg-yellow-50 border-yellow-200 text-yellow-800' },
                  { name: 'Chariow', color: 'bg-indigo-50 border-indigo-200 text-indigo-800' },
                  { name: 'Carte Bancaire', color: 'bg-slate-100 border-slate-200 text-slate-800' }
                ].map(p => (
                  <div key={p.name} className={`p-2 rounded-lg border text-center text-[10px] font-bold ${p.color}`}>
                    {p.name}
                  </div>
                ))}
              </div>
            </div>

            {/* Checkout Action Button */}
            <button
              onClick={() => {
                if (isInteractive && onTriggerAction) {
                  onTriggerAction('submit_checkout', {
                    amount: (content.productPrice || 25000) + (content.hasOrderBump ? (content.bumpPrice || 5000) : 0),
                    product: content.productName,
                    redirectStepId: content.redirectStepId
                  });
                }
              }}
              className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 active:scale-98 text-white font-extrabold text-base rounded-xl shadow-lg shadow-emerald-600/25 flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <Lock className="w-4 h-4" />
              <span>{content.buttonText || 'Payer et Valider Ma Commande'}</span>
            </button>

            <div className="flex items-center justify-center gap-2 text-xs text-slate-500">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>{content.guaranteeText || 'Paiement sécurisé et crypté SSL 256-bit'}</span>
            </div>
          </div>
        );

      case 'upsell-card':
        return (
          <div
            className={`p-6 sm:p-8 space-y-6 border-2 border-indigo-500/80 ${getBorderRadiusClass(style.borderRadius || '2xl')} shadow-2xl`}
            style={{ backgroundColor: style.backgroundColor || '#ffffff' }}
          >
            <div className="text-center space-y-2">
              <span className="text-[11px] font-extrabold uppercase bg-rose-100 text-rose-800 px-3 py-1 rounded-full animate-bounce inline-block">
                ⚡ OFFRE UNIQUE NON RENOUVELABLE
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-tight">
                {content.title || 'Passez au niveau supérieur avec l\'offre VIP'}
              </h3>
              {content.subtitle && <p className="text-xs sm:text-sm text-slate-600">{content.subtitle}</p>}
            </div>

            {/* Price Box */}
            <div className="p-4 bg-indigo-50 rounded-xl text-center">
              <div className="text-3xl font-extrabold text-indigo-700">
                +{formatCurrency(content.price || 45000, content.currency || 'FCFA')}
              </div>
              {content.originalPrice && (
                <div className="text-xs text-slate-400 line-through mt-0.5">
                  Valeur réelle : {formatCurrency(content.originalPrice, content.currency || 'FCFA')}
                </div>
              )}
            </div>

            {/* Features */}
            <div className="space-y-2">
              {(content.features || []).map((feat: string, i: number) => (
                <div key={i} className="flex items-center gap-2 text-xs font-semibold text-slate-800">
                  <div className="w-4 h-4 rounded-full bg-indigo-600 text-white flex items-center justify-center text-[10px] shrink-0">
                    ✓
                  </div>
                  <span>{feat}</span>
                </div>
              ))}
            </div>

            {/* Action Buttons: Yes / No */}
            <div className="space-y-2 pt-2">
              <button
                onClick={() => {
                  if (isInteractive && onTriggerAction) {
                    onTriggerAction('accept_upsell', { price: content.price || 45000 });
                  }
                }}
                className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 active:scale-98 text-white font-extrabold text-sm sm:text-base rounded-xl shadow-lg shadow-indigo-600/25 flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <span>{content.acceptButtonText || 'OUI ! J\'ajoute cette offre VIP (+45 000 FCFA)'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => {
                  if (isInteractive && onTriggerAction) {
                    onTriggerAction('decline_upsell', {});
                  }
                }}
                className="w-full py-2 text-xs text-slate-400 hover:text-slate-700 font-medium transition-colors text-center"
              >
                {content.declineButtonText || 'Non merci, je refuse cette opportunité'}
              </button>
            </div>
          </div>
        );

      case 'testimonials':
        return (
          <div className="space-y-4">
            {content.title && (
              <h3 className="text-xl font-bold text-slate-900 text-center">{content.title}</h3>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {(content.items || []).map((item: any, idx: number) => (
                <div key={idx} className="p-4 bg-white rounded-xl border border-slate-200 shadow-sm space-y-2">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(item.rating || 5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-xs text-slate-600 italic leading-relaxed">
                    &quot;{item.comment}&quot;
                  </p>
                  <div className="flex items-center gap-2 pt-1 border-t border-slate-100">
                    <img
                      src={item.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80'}
                      alt={item.name}
                      className="w-7 h-7 rounded-full object-cover"
                    />
                    <div>
                      <h5 className="text-xs font-bold text-slate-900 leading-tight">{item.name}</h5>
                      <span className="text-[10px] text-slate-400">{item.role}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'guarantee':
        return (
          <div
            className={`p-5 rounded-2xl border flex items-start gap-4 ${getBorderRadiusClass(style.borderRadius || '2xl')}`}
            style={{
              backgroundColor: style.backgroundColor || '#ecfdf5',
              borderColor: style.borderColor || '#a7f3d0'
            }}
          >
            <div className="w-12 h-12 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0 shadow-md">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-sm sm:text-base text-emerald-950">
                {content.title || 'Garantie Satisfait ou Remboursé'}
              </h4>
              <p className="text-xs text-emerald-800 mt-1 leading-relaxed">
                {content.description || 'Si vous n\'obtenez pas de résultats, nous vous remboursons intégralement.'}
              </p>
            </div>
          </div>
        );

      case 'countdown':
        return (
          <div
            className={`p-3 text-center space-y-1.5 ${getBorderRadiusClass(style.borderRadius || 'xl')}`}
            style={{
              backgroundColor: style.backgroundColor || '#fee2e2',
              color: style.textColor || '#991b1b'
            }}
          >
            <span className="text-xs font-bold uppercase tracking-wider">
              {content.label || 'Offre expire dans :'}
            </span>
            <div className="flex items-center justify-center gap-2 font-mono font-extrabold text-xl">
              <span className="bg-white/80 px-2 py-1 rounded-lg">04h</span>:
              <span className="bg-white/80 px-2 py-1 rounded-lg">32m</span>:
              <span className="bg-white/80 px-2 py-1 rounded-lg">18s</span>
            </div>
          </div>
        );

      case 'spacer':
        return <div className="w-full h-8" />;

      case 'booking':
        return (
          <InteractiveBookingBlock
            content={content}
            style={style}
            isInteractive={isInteractive}
            onTriggerAction={onTriggerAction}
          />
        );

      case 'divider':
        return <hr className="border-t border-slate-200 my-4" />;

      default:
        return (
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl text-center text-xs text-slate-500">
            Bloc : {type}
          </div>
        );
    }
  };

  return (
    <div
      onClick={() => onSelect && onSelect(block)}
      className={`relative group transition-all my-2 ${
        isSelected
          ? 'ring-2 ring-indigo-600 ring-offset-2 rounded-xl z-10'
          : 'hover:ring-1 hover:ring-indigo-300 hover:ring-offset-1 rounded-xl'
      }`}
      style={{
        marginTop: style?.marginTop ? `${style.marginTop * 0.25}rem` : undefined,
        marginBottom: style?.marginBottom ? `${style.marginBottom * 0.25}rem` : undefined,
        paddingTop: style?.paddingY ? `${style.paddingY * 0.25}rem` : undefined,
        paddingBottom: style?.paddingY ? `${style.paddingY * 0.25}rem` : undefined,
        paddingLeft: style?.paddingX ? `${style.paddingX * 0.25}rem` : undefined,
        paddingRight: style?.paddingX ? `${style.paddingX * 0.25}rem` : undefined,
      }}
    >
      {/* Floating Toolbar on Hover / Select (only in builder mode) */}
      {!isInteractive && isSelected && (
        <div className="absolute -top-3.5 right-4 z-30 flex items-center gap-0.5 bg-slate-900 text-white rounded-lg shadow-lg px-1.5 py-0.5 text-[10px] animate-in fade-in zoom-in-95">
          <span className="font-bold uppercase tracking-wider text-indigo-300 pr-1.5 border-r border-slate-700">
            {type}
          </span>
          {onMoveUp && (
            <button
              onClick={e => {
                e.stopPropagation();
                onMoveUp(block.id);
              }}
              className="p-1 hover:text-indigo-300"
              title="Monter"
            >
              <ArrowUp className="w-3 h-3" />
            </button>
          )}
          {onMoveDown && (
            <button
              onClick={e => {
                e.stopPropagation();
                onMoveDown(block.id);
              }}
              className="p-1 hover:text-indigo-300"
              title="Descendre"
            >
              <ArrowDown className="w-3 h-3" />
            </button>
          )}
          {onDuplicate && (
            <button
              onClick={e => {
                e.stopPropagation();
                onDuplicate(block.id);
              }}
              className="p-1 hover:text-indigo-300"
              title="Dupliquer"
            >
              <Copy className="w-3 h-3" />
            </button>
          )}
          {onDelete && (
            <button
              onClick={e => {
                e.stopPropagation();
                onDelete(block.id);
              }}
              className="p-1 hover:text-rose-400"
              title="Supprimer"
            >
              <Trash2 className="w-3 h-3" />
            </button>
          )}
        </div>
      )}

      {renderContent()}
    </div>
  );
};

export const CanvasBlockRenderer = React.memo(CanvasBlockRendererComponent, (prevProps, nextProps) => {
  return (
    prevProps.isSelected === nextProps.isSelected &&
    prevProps.isInteractive === nextProps.isInteractive &&
    prevProps.block === nextProps.block
  );
});
