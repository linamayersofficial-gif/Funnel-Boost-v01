'use client';

import React from 'react';
import Link from 'next/link';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { FunnelStep } from '@/types/funnel';
import { 
  GripVertical, 
  Edit3, 
  ArrowUp, 
  ArrowDown, 
  Copy, 
  Trash2,
  Check
} from 'lucide-react';

interface SortableStepItemProps {
  step: FunnelStep;
  index: number;
  isFirst: boolean;
  isLast: boolean;
  funnelId: string;
  isEditing: boolean;
  editingName: string;
  onEditingNameChange: (val: string) => void;
  onSaveRename: () => void;
  onStartRename: () => void;
  onMoveUp: () => void;
  onMoveDown: () => void;
  onDuplicate: () => void;
  onDelete: () => void;
}

const SortableStepItemComponent: React.FC<SortableStepItemProps> = ({
  step,
  isFirst,
  isLast,
  funnelId,
  isEditing,
  editingName,
  onEditingNameChange,
  onSaveRename,
  onStartRename,
  onMoveUp,
  onMoveDown,
  onDuplicate,
  onDelete
}) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    setActivatorNodeRef,
    transform,
    transition,
    isDragging
  } = useSortable({
    id: step.id,
    data: {
      type: 'step',
      step
    }
  });

  const style: React.CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 50 : undefined,
    opacity: isDragging ? 0.4 : 1
  };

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
      ref={setNodeRef}
      style={style}
      className={`bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs hover:border-indigo-200 transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-4 group ${
        isDragging ? 'ring-2 ring-indigo-500 shadow-lg' : ''
      }`}
    >
      {/* Left: Drag Handle, Step Number, Title & Type */}
      <div className="flex items-center gap-3.5 min-w-0">
        <button
          ref={setActivatorNodeRef}
          {...attributes}
          {...listeners}
          aria-label="Glisser pour réorganiser l'étape"
          className="p-1.5 rounded-lg text-slate-300 hover:text-indigo-600 hover:bg-indigo-50 transition-colors cursor-grab active:cursor-grabbing shrink-0"
          title="Glisser pour réorganiser"
        >
          <GripVertical className="w-4 h-4" />
        </button>

        <div className="w-9 h-9 rounded-xl bg-slate-900 text-white font-extrabold text-xs flex items-center justify-center shrink-0 shadow-xs">
          {step.stepNumber}
        </div>

        <div className="min-w-0">
          {isEditing ? (
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={editingName}
                onChange={e => onEditingNameChange(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && onSaveRename()}
                autoFocus
                className="px-2.5 py-1 border border-indigo-400 rounded-lg text-xs font-bold focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <button
                onClick={onSaveRename}
                className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold transition-colors"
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
                onClick={onStartRename}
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
            onClick={onMoveUp}
            disabled={isFirst}
            className="p-1.5 text-slate-500 hover:text-slate-900 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            title="Monter"
          >
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={onMoveDown}
            disabled={isLast}
            className="p-1.5 text-slate-500 hover:text-slate-900 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            title="Descendre"
          >
            <ArrowDown className="w-3.5 h-3.5" />
          </button>
        </div>

        <button
          onClick={onDuplicate}
          className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-colors"
          title="Dupliquer l'étape"
        >
          <Copy className="w-4 h-4" />
        </button>

        <button
          onClick={onDelete}
          className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-colors"
          title="Supprimer l'étape"
        >
          <Trash2 className="w-4 h-4" />
        </button>

        {/* Main CTA: Open Visual Editor */}
        <Link
          href={`/funnels/${funnelId}/builder?step=${step.id}`}
          className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 active:scale-98 text-white text-xs font-bold rounded-xl shadow-md shadow-indigo-600/20 flex items-center gap-1.5 transition-all"
        >
          <Edit3 className="w-3.5 h-3.5" />
          <span>Éditeur Visuel</span>
        </Link>
      </div>
    </div>
  );
};

export const SortableStepItem = React.memo(SortableStepItemComponent);
