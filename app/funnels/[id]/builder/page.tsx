'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { useFunnel } from '@/lib/store';
import { PageBlock, BlockType, FunnelStep } from '@/types/funnel';
import { ElementsSidebar } from '@/components/builder/ElementsSidebar';
import { PropertiesPanel } from '@/components/builder/PropertiesPanel';
import { AICopywriterDrawer } from '@/components/builder/AICopywriterDrawer';
import { PagePreviewModal } from '@/components/builder/PagePreviewModal';
import { CanvasBlockRenderer } from '@/components/builder/CanvasBlockRenderer';
import { 
  ArrowLeft, 
  Monitor, 
  Tablet, 
  Smartphone, 
  Eye, 
  Save, 
  Sparkles, 
  RotateCcw, 
  RotateCw, 
  Check, 
  Plus, 
  Layers, 
  Globe, 
  ChevronDown,
  Lock,
  ExternalLink
} from 'lucide-react';
import { SharePublishModal } from '@/components/modals/SharePublishModal';

export default function FunnelBuilderPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const router = useRouter();

  const funnelId = params.id as string;
  const initialStepId = searchParams.get('step');

  const {
    funnels,
    updateStepBlocks,
    updateFunnel,
    showToast
  } = useFunnel();

  const funnel = funnels.find(f => f.id === funnelId);

  // Active step state
  const [currentStepId, setCurrentStepId] = useState<string>(
    initialStepId || (funnel?.steps[0]?.id || '')
  );

  const activeStep = funnel?.steps.find(s => s.id === currentStepId) || funnel?.steps[0];

  // Local blocks state for editing (with undo history)
  const [blocks, setBlocks] = useState<PageBlock[]>(() => activeStep?.blocks || []);
  const [history, setHistory] = useState<PageBlock[][]>(() => [activeStep?.blocks || []]);
  const [historyIndex, setHistoryIndex] = useState<number>(0);

  // Selected block for right sidebar properties
  const [selectedBlockId, setSelectedBlockId] = useState<string | null>(() => activeStep?.blocks[0]?.id || null);

  // Viewport mode: desktop, tablet, mobile
  const [viewport, setViewport] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');

  // Modals
  const [isAICopywriterOpen, setIsAICopywriterOpen] = useState(false);
  const [isPreviewModalOpen, setIsPreviewModalOpen] = useState(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const handleSelectStep = (stepId: string) => {
    setCurrentStepId(stepId);
    const targetStep = funnel?.steps.find(s => s.id === stepId);
    if (targetStep) {
      setBlocks(targetStep.blocks);
      setSelectedBlockId(targetStep.blocks[0]?.id || null);
      setHistory([targetStep.blocks]);
      setHistoryIndex(0);
    }
  };

  if (!funnel || !activeStep) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center text-white">
        <div className="text-center space-y-4">
          <p className="text-sm text-slate-400">Chargement de l&apos;éditeur visuel...</p>
          <Link
            href="/funnels"
            className="px-4 py-2 bg-indigo-600 rounded-xl text-xs font-bold"
          >
            Retour aux tunnels
          </Link>
        </div>
      </div>
    );
  }

  // Update blocks with history tracking
  const pushBlocksChange = (newBlocks: PageBlock[]) => {
    setBlocks(newBlocks);
    const newHistory = history.slice(0, historyIndex + 1);
    setHistory([...newHistory, newBlocks]);
    setHistoryIndex(newHistory.length);
  };

  const handleUndo = () => {
    if (historyIndex > 0) {
      const newIndex = historyIndex - 1;
      setHistoryIndex(newIndex);
      setBlocks(history[newIndex]);
    }
  };

  const handleRedo = () => {
    if (historyIndex < history.length - 1) {
      const newIndex = historyIndex + 1;
      setHistoryIndex(newIndex);
      setBlocks(history[newIndex]);
    }
  };

  // Add block
  const handleAddBlock = (type: BlockType) => {
    const newBlock: PageBlock = {
      id: `blk-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      type,
      content: getInitialBlockContent(type),
      style: getInitialBlockStyle(type)
    };

    const updated = [...blocks, newBlock];
    pushBlocksChange(updated);
    setSelectedBlockId(newBlock.id);
    showToast({
      type: 'success',
      title: 'Bloc ajouté !',
      message: `Élément "${type}" inséré en bas de page.`
    });
  };

  // Update single block
  const handleUpdateBlock = (updatedBlock: PageBlock) => {
    const updated = blocks.map(b => b.id === updatedBlock.id ? updatedBlock : b);
    pushBlocksChange(updated);
  };

  // Delete block
  const handleDeleteBlock = (blockId: string) => {
    const updated = blocks.filter(b => b.id !== blockId);
    pushBlocksChange(updated);
    if (selectedBlockId === blockId) {
      setSelectedBlockId(updated[0]?.id || null);
    }
    showToast({ type: 'info', title: 'Bloc supprimé' });
  };

  // Duplicate block
  const handleDuplicateBlock = (blockId: string) => {
    const blockIndex = blocks.findIndex(b => b.id === blockId);
    if (blockIndex === -1) return;

    const original = blocks[blockIndex];
    const duplicate: PageBlock = {
      ...JSON.parse(JSON.stringify(original)),
      id: `blk-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`
    };

    const updated = [...blocks];
    updated.splice(blockIndex + 1, 0, duplicate);
    pushBlocksChange(updated);
    setSelectedBlockId(duplicate.id);
    showToast({ type: 'success', title: 'Bloc dupliqué' });
  };

  // Move block up / down
  const handleMoveUp = (blockId: string) => {
    const index = blocks.findIndex(b => b.id === blockId);
    if (index <= 0) return;
    const updated = [...blocks];
    const [moved] = updated.splice(index, 1);
    updated.splice(index - 1, 0, moved);
    pushBlocksChange(updated);
  };

  const handleMoveDown = (blockId: string) => {
    const index = blocks.findIndex(b => b.id === blockId);
    if (index === -1 || index >= blocks.length - 1) return;
    const updated = [...blocks];
    const [moved] = updated.splice(index, 1);
    updated.splice(index + 1, 0, moved);
    pushBlocksChange(updated);
  };

  // Insert AI generated blocks
  const handleInsertAIBlocks = (aiBlocks: PageBlock[]) => {
    const updated = [...blocks, ...aiBlocks];
    pushBlocksChange(updated);
    setSelectedBlockId(aiBlocks[0]?.id || null);
  };

  // Save changes to store
  const handleSave = () => {
    setIsSaving(true);
    updateStepBlocks(funnel.id, activeStep.id, blocks);
    setTimeout(() => {
      setIsSaving(false);
      showToast({
        type: 'success',
        title: 'Modifications enregistrées ! 💾',
        message: `L'étape "${activeStep.name}" a été mise à jour.`
      });
    }, 400);
  };

  // Viewport width styling
  const canvasWidthClass = {
    desktop: 'w-full max-w-4xl',
    tablet: 'w-[768px]',
    mobile: 'w-[375px]'
  }[viewport];

  const selectedBlock = blocks.find(b => b.id === selectedBlockId) || null;

  return (
    <div className="h-screen w-screen bg-[#F3F4F6] text-slate-900 flex flex-col overflow-hidden select-none">
      {/* Top Navigation Bar */}
      <header className="h-14 bg-white border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between z-30 shrink-0">
        {/* Left: Brand / Back & Step Selector */}
        <div className="flex items-center gap-3">
          <Link
            href={`/funnels/${funnel.id}`}
            className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors"
            title="Retour à l'architecture du tunnel"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>

          <div className="flex items-center gap-2 border-l border-slate-200 pl-3">
            <Link href="/funnels" className="text-xs font-semibold text-slate-500 hover:text-slate-900 hidden sm:inline">
              Tunnels
            </Link>
            <span className="text-slate-300 hidden sm:inline">/</span>
            <span className="text-xs font-bold text-slate-800 hidden sm:inline truncate max-w-[140px]">
              {funnel.name}
            </span>
            <span className="text-slate-300 hidden sm:inline">/</span>

            {/* Step Switcher Dropdown */}
            <div className="relative">
              <select
                value={currentStepId}
                onChange={e => handleSelectStep(e.target.value)}
                className="bg-slate-50 border border-slate-200 text-slate-800 text-xs font-bold px-2.5 py-1 rounded-md appearance-none pr-7 cursor-pointer focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                {funnel.steps.map(step => (
                  <option key={step.id} value={step.id}>
                    Étape {step.stepNumber} : {step.name}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Center: Viewport Switcher & Undo/Redo */}
        <div className="flex items-center gap-3">
          <div className="flex items-center bg-slate-100 p-0.5 rounded-md border border-slate-200">
            <button
              onClick={() => setViewport('desktop')}
              className={`p-1.5 rounded text-xs font-medium transition-colors ${
                viewport === 'desktop' ? 'bg-white shadow-xs text-indigo-600 font-bold border border-slate-200' : 'text-slate-500 hover:text-slate-800'
              }`}
              title="Bureau (Plein écran)"
            >
              <Monitor className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setViewport('tablet')}
              className={`p-1.5 rounded text-xs font-medium transition-colors ${
                viewport === 'tablet' ? 'bg-white shadow-xs text-indigo-600 font-bold border border-slate-200' : 'text-slate-500 hover:text-slate-800'
              }`}
              title="Tablette (768px)"
            >
              <Tablet className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setViewport('mobile')}
              className={`p-1.5 rounded text-xs font-medium transition-colors ${
                viewport === 'mobile' ? 'bg-white shadow-xs text-indigo-600 font-bold border border-slate-200' : 'text-slate-500 hover:text-slate-800'
              }`}
              title="Mobile (375px)"
            >
              <Smartphone className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="hidden sm:flex items-center bg-slate-100 p-0.5 rounded-md border border-slate-200 text-slate-500">
            <button
              onClick={handleUndo}
              disabled={historyIndex <= 0}
              className="p-1.5 rounded hover:text-slate-900 disabled:opacity-30 transition-colors"
              title="Annuler (Ctrl+Z)"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={handleRedo}
              disabled={historyIndex >= history.length - 1}
              className="p-1.5 rounded hover:text-slate-900 disabled:opacity-30 transition-colors"
              title="Rétablir"
            >
              <RotateCw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Right: Actions (AI, Preview, Publish, Save) */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsAICopywriterOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold rounded-md border border-indigo-200 transition-all"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span className="hidden md:inline">IA Copywriter</span>
          </button>

          <button
            onClick={() => setIsPreviewModalOpen(true)}
            className="px-3 py-1.5 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold rounded-md flex items-center gap-1.5 transition-colors border border-slate-300 shadow-2xs"
            title="Prévisualiser"
          >
            <Eye className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Aperçu</span>
          </button>

          <button
            onClick={handleSave}
            disabled={isSaving}
            className="px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 active:scale-98 text-white text-xs font-bold rounded-md shadow-xs flex items-center gap-1.5 transition-all disabled:opacity-50"
          >
            <Save className="w-3.5 h-3.5" />
            <span>{isSaving ? 'Enregistrement...' : 'Enregistrer'}</span>
          </button>
        </div>
      </header>

      {/* Main Workspace (Left Sidebar + Center Canvas + Right Properties) */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Elements Sidebar */}
        <ElementsSidebar
          steps={funnel.steps}
          currentStepId={currentStepId}
          onSelectStep={handleSelectStep}
          onAddBlock={handleAddBlock}
          onOpenAICopywriter={() => setIsAICopywriterOpen(true)}
        />

        {/* Center Canvas Area */}
        <main className="flex-1 overflow-y-auto bg-[#F3F4F6] p-4 sm:p-6 lg:p-8 flex flex-col items-center justify-start">
          <div className={`${canvasWidthClass} bg-white rounded-xl shadow-lg border border-slate-200 flex flex-col overflow-hidden transition-all duration-300 min-h-[680px] my-auto`}>
            {/* Browser Chrome Header */}
            <div className="h-11 bg-slate-50 border-b border-slate-200/80 flex items-center px-4 gap-2 shrink-0">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              </div>
              <div className="mx-auto bg-white border border-slate-200 px-3 py-1 rounded text-[11px] text-slate-500 font-mono w-64 sm:w-80 text-center truncate">
                funnelboost.app/{funnel.slug}/{activeStep.slug}
              </div>
            </div>

            {/* Content Body */}
            <div className="p-6 sm:p-10 space-y-3 flex-1">
              {blocks.length === 0 ? (
                <div className="p-12 text-center text-slate-400 space-y-3">
                  <Layers className="w-10 h-10 mx-auto text-slate-300" />
                  <h4 className="font-bold text-sm text-slate-700">Votre page est vide</h4>
                  <p className="text-xs text-slate-500 max-w-xs mx-auto">
                    Cliquez sur un bloc dans le menu de gauche ou utilisez l&apos;IA Copywriter pour générer automatiquement la structure.
                  </p>
                  <button
                    onClick={() => handleAddBlock('heading')}
                    className="px-3.5 py-1.5 bg-indigo-600 text-white rounded-md text-xs font-bold inline-flex items-center gap-1.5 shadow-xs"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Ajouter un Titre</span>
                  </button>
                </div>
              ) : (
                blocks.map(block => (
                  <CanvasBlockRenderer
                    key={block.id}
                    block={block}
                    isSelected={selectedBlockId === block.id}
                    isInteractive={false}
                    onSelect={b => setSelectedBlockId(b.id)}
                    onMoveUp={handleMoveUp}
                    onMoveDown={handleMoveDown}
                    onDuplicate={handleDuplicateBlock}
                    onDelete={handleDeleteBlock}
                  />
                ))
              )}
            </div>
          </div>
        </main>

        {/* Right Properties Panel */}
        <PropertiesPanel
          block={selectedBlock}
          funnelId={funnel.id}
          stepId={activeStep.id}
          onUpdateBlock={handleUpdateBlock}
          onDeleteBlock={handleDeleteBlock}
          onDuplicateBlock={handleDuplicateBlock}
          onMoveUp={handleMoveUp}
          onMoveDown={handleMoveDown}
          onClose={() => setSelectedBlockId(null)}
        />
      </div>

      {/* AI Copywriter Drawer */}
      <AICopywriterDrawer
        isOpen={isAICopywriterOpen}
        onClose={() => setIsAICopywriterOpen(false)}
        onInsertBlocks={handleInsertAIBlocks}
      />

      {/* Page Preview Modal */}
      <PagePreviewModal
        isOpen={isPreviewModalOpen}
        onClose={() => setIsPreviewModalOpen(false)}
        blocks={blocks}
        stepName={activeStep.name}
        funnelId={funnel.id}
      />

      {/* Share / Publish Modal */}
      {isShareModalOpen && (
        <SharePublishModal
          isOpen={isShareModalOpen}
          onClose={() => setIsShareModalOpen(false)}
          funnel={funnel}
        />
      )}
    </div>
  );
}

// Helpers for default content & styling
function getInitialBlockContent(type: BlockType): any {
  switch (type) {
    case 'heading':
      return {
        title: 'Le Système Tout-En-Un Pour Automatiser Vos Ventes',
        subtitle: 'Une solution clé en main prête à l\'emploi pour encaisser sans effort'
      };
    case 'text':
      return {
        text: 'Découvrez comment plus de 1 200 entrepreneurs en Côte d\'Ivoire, au Sénégal et au Cameroun ont multiplié leurs revenus en ligne grâce à cette méthodologie simple et éprouvée.'
      };
    case 'badge':
      return { text: '⚡ NOUVELLE OFFRE EXCLUSIVE 2026' };
    case 'image':
      return {
        url: 'https://images.unsplash.com/photo-1556742049-0a67e557229b?w=900&auto=format&fit=crop&q=80',
        caption: 'Tableau de bord et encaissement en direct'
      };
    case 'video':
      return {
        url: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=900&auto=format&fit=crop&q=80',
        caption: 'Regardez la démonstration de 3 minutes'
      };
    case 'button':
      return {
        text: '🚀 Réserver Ma Place Maintenant',
        subtext: 'Paiement sécurisé via Mobile Money (Wave, Orange, MoMo)',
        action: 'next_step'
      };
    case 'optin-form':
      return {
        title: 'Recevez Votre Guide Gratuit Immédiatement',
        subtitle: 'Entrez vos coordonnées pour recevoir l\'accès instantané par WhatsApp et E-mail',
        buttonText: 'Recevoir Mon Guide Gratuit',
        phoneLabel: 'Numéro WhatsApp (avec indicatif)'
      };
    case 'checkout-box':
      return {
        productName: 'Pack E-commerce Pro 2026',
        productPrice: 25000,
        originalPrice: 75000,
        currency: 'FCFA',
        buttonText: 'Payer 25 000 FCFA & Accéder au Pack',
        hasOrderBump: true,
        bumpTitle: 'Ajouter le script vidéo TikTok Ads (+5 000 FCFA)',
        bumpPrice: 5000,
        bumpDescription: '20 modèles de vidéos pour faire décoller vos ventes en 48h.',
        guaranteeText: 'Paiement Chariow & Mobile Money 100% garanti'
      };
    case 'upsell-card':
      return {
        title: 'Attendez ! Ajoutez le Coaching VIP Privé 1-on-1',
        subtitle: 'Une heure d\'audit personnalisé de votre tunnel avec notre expert.',
        price: 45000,
        originalPrice: 150000,
        currency: 'FCFA',
        features: [
          'Audit complet de vos pages de vente',
          'Optimisation de vos campagnes publicitaires',
          'Accès direct WhatsApp pendant 30 jours'
        ],
        acceptButtonText: 'OUI ! J\'ajoute le Coaching VIP (+45 000 FCFA)',
        declineButtonText: 'Non merci, je refuse cette offre unique'
      };
    case 'benefits-aida':
      return {
        title: 'Ce que vous allez accomplir avec cette offre :',
        items: [
          'Créer votre premier tunnel de vente en moins de 15 minutes chrono.',
          'Accepter les paiements Wave et Orange Money sans friction.',
          'Augmenter votre panier moyen de 30% grâce aux Upsells 1-Click.'
        ]
      };
    case 'testimonials':
      return {
        title: 'Ils ont transformé leur business avec Funnel Boost',
        items: [
          {
            name: 'Fatou Diallo',
            role: 'E-commerçante • Dakar',
            comment: 'J\'ai triplé mes ventes de cosmétiques en passant à Funnel Boost avec le paiement Wave intégré.',
            rating: 5,
            avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80'
          },
          {
            name: 'Koffi Assi',
            role: 'Formateur Digital • Abidjan',
            comment: 'L\'Upsell 1-Click est une machine à cash. Plus de 35% de mes élèves prennent l\'option VIP !',
            rating: 5,
            avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80'
          }
        ]
      };
    case 'guarantee':
      return {
        title: 'Garantie Satisfait ou Remboursé 30 Jours',
        description: 'Testez la méthode pendant 30 jours complets. Si vous n\'êtes pas à 100% conquis, envoyez un simple message WhatsApp et nous vous remboursons intégralement.'
      };
    case 'countdown':
      return { label: 'Offre spéciale expire dans :' };
    default:
      return {};
  }
}

function getInitialBlockStyle(type: BlockType): any {
  switch (type) {
    case 'heading':
      return { textAlign: 'center', fontSize: '3xl', fontWeight: 'bold', textColor: '#0f172a' };
    case 'button':
      return { backgroundColor: '#16a34a', textColor: '#ffffff', borderRadius: 'xl', fontSize: 'lg', paddingY: 3, paddingX: 6, shadow: 'md' };
    case 'badge':
      return { backgroundColor: '#fef3c7', textColor: '#92400e', borderRadius: 'full', textAlign: 'center' };
    case 'checkout-box':
      return { backgroundColor: '#ffffff', borderColor: '#6366f1', borderWidth: 2, borderRadius: '2xl', shadow: 'xl', paddingY: 6, paddingX: 6 };
    case 'upsell-card':
      return { backgroundColor: '#ffffff', borderRadius: '2xl', shadow: 'xl', paddingY: 6, paddingX: 6 };
    default:
      return { textAlign: 'left', fontSize: 'base', borderRadius: 'xl' };
  }
}
