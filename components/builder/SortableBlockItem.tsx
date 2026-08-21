'use client';

import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { PageBlock } from '@/types/funnel';
import { CanvasBlockRenderer } from './CanvasBlockRenderer';
import { GripVertical } from 'lucide-react';

interface SortableBlockItemProps {
  block: PageBlock;
  isSelected: boolean;
  onSelect: (block: PageBlock) => void;
  onMoveUp?: (id: string) => void;
  onMoveDown?: (id: string) => void;
  onDuplicate?: (id: string) => void;
  onDelete?: (id: string) => void;
}

const SortableBlockItemComponent: React.FC<SortableBlockItemProps> = ({
  block,
  isSelected,
  onSelect,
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
    isDragging,
    isOver
  } = useSortable({
    id: block.id,
    data: {
      type: 'block',
      block
    }
  });

  const style: React.CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 50 : undefined,
    opacity: isDragging ? 0.35 : 1,
    position: 'relative'
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`relative group/sortable rounded-xl transition-shadow ${
        isOver && !isDragging ? 'ring-2 ring-indigo-400/50 bg-indigo-50/20' : ''
      }`}
    >
      {/* Drag Handle Indicator on Hover (Left Edge) */}
      <div
        ref={setActivatorNodeRef}
        {...attributes}
        {...listeners}
        aria-label="Glisser pour réorganiser le bloc"
        className={`absolute -left-3 top-1/2 -translate-y-1/2 z-25 p-1 rounded-md bg-white border border-slate-200 shadow-xs text-slate-400 hover:text-indigo-600 hover:border-indigo-300 transition-all cursor-grab active:cursor-grabbing opacity-0 group-hover/sortable:opacity-100 ${
          isSelected ? 'opacity-100' : ''
        }`}
        title="Glisser pour déplacer le bloc"
      >
        <GripVertical className="w-3.5 h-3.5" />
      </div>

      <CanvasBlockRenderer
        block={block}
        isSelected={isSelected}
        isInteractive={false}
        onSelect={onSelect}
        onMoveUp={onMoveUp}
        onMoveDown={onMoveDown}
        onDuplicate={onDuplicate}
        onDelete={onDelete}
      />
    </div>
  );
};

export const SortableBlockItem = React.memo(SortableBlockItemComponent, (prevProps, nextProps) => {
  return (
    prevProps.isSelected === nextProps.isSelected &&
    prevProps.block === nextProps.block
  );
});
