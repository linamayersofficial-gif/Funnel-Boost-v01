'use client';

import React, { useState } from 'react';
import { PageBlock, FunnelStep } from '@/types/funnel';
import { CanvasBlockRenderer } from './CanvasBlockRenderer';
import { Monitor, Tablet, Smartphone, X, ExternalLink, Sparkles } from 'lucide-react';
import Link from 'next/link';

interface PagePreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  blocks: PageBlock[];
  stepName: string;
  funnelId: string;
}

export const PagePreviewModal: React.FC<PagePreviewModalProps> = ({
  isOpen,
  onClose,
  blocks,
  stepName,
  funnelId
}) => {
  const [viewport, setViewport] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');

  if (!isOpen) return null;

  const viewportWidth = {
    desktop: 'max-w-4xl',
    tablet: 'max-w-xl',
    mobile: 'max-w-sm'
  }[viewport];

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex flex-col animate-in fade-in duration-150">
      {/* Top bar */}
      <div className="h-14 bg-slate-900 border-b border-slate-800 px-4 sm:px-6 flex items-center justify-between text-white">
        <div className="flex items-center gap-3">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">
            Prévisualisation en Direct
          </span>
          <h3 className="text-sm font-semibold truncate max-w-xs">{stepName}</h3>
        </div>

        {/* Viewport switcher */}
        <div className="flex items-center bg-slate-800 p-1 rounded-xl border border-slate-700">
          <button
            onClick={() => setViewport('desktop')}
            className={`p-1.5 rounded-lg transition-colors ${
              viewport === 'desktop' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
            title="Format Bureau"
          >
            <Monitor className="w-4 h-4" />
          </button>
          <button
            onClick={() => setViewport('tablet')}
            className={`p-1.5 rounded-lg transition-colors ${
              viewport === 'tablet' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
            title="Format Tablette"
          >
            <Tablet className="w-4 h-4" />
          </button>
          <button
            onClick={() => setViewport('mobile')}
            className={`p-1.5 rounded-lg transition-colors ${
              viewport === 'mobile' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
            title="Format Mobile"
          >
            <Smartphone className="w-4 h-4" />
          </button>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <Link
            href={`/preview/${funnelId}`}
            target="_blank"
            className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl transition-all"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Tester le Tunnel Entier</span>
          </Link>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Simulator canvas */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-8 flex justify-center items-start">
        <div className={`w-full ${viewportWidth} bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-200 transition-all duration-300 min-h-[600px] p-6 sm:p-8 my-auto`}>
          {blocks.map(block => (
            <CanvasBlockRenderer
              key={block.id}
              block={block}
              isInteractive={true}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
