'use client';

import React, { useState } from 'react';
import { useFunnel } from '@/lib/store';
import { Modal } from '@/components/ui/Modal';
import { ArrowRight } from 'lucide-react';

interface AddContactModalProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export const AddContactModal: React.FC<AddContactModalProps> = ({ isOpen, onClose }) => {
  const { addContact, funnels, isAddContactModalOpen, closeAddContactModal } = useFunnel();

  const showModal = isOpen !== undefined ? isOpen : isAddContactModalOpen;
  const handleClose = onClose || closeAddContactModal;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [funnelId, setFunnelId] = useState(funnels[0]?.id || '');
  const [tagsInput, setTagsInput] = useState('Lead Chaud, Manuel');
  const [notes, setNotes] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;

    const targetFunnel = funnels.find(f => f.id === funnelId);
    const tags = tagsInput
      .split(',')
      .map(t => t.trim())
      .filter(Boolean);

    addContact({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim() || '+225 00 00 00 00',
      sourceTunnelId: targetFunnel?.id || 'manual',
      sourceTunnelName: targetFunnel?.name || 'Ajout Manuel',
      sourceStep: 'Formulaire Manuel',
      tags: tags.length > 0 ? tags : ['Prospect'],
      status: 'active',
      totalSpent: 0,
      notes
    });

    handleClose();
  };

  return (
    <Modal
      isOpen={showModal}
      onClose={handleClose}
      title="Ajouter un contact"
      subtitle="Enregistrez un nouveau prospect ou client manuellement"
      maxWidth="md"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
            Nom complet <span className="text-rose-500">*</span>
          </label>
          <input
            type="text"
            required
            placeholder="Ex: Koffi Serge"
            value={name}
            onChange={e => setName(e.target.value)}
            className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
            Adresse e-mail <span className="text-rose-500">*</span>
          </label>
          <input
            type="email"
            required
            placeholder="Ex: serge.koffi@gmail.com"
            value={email}
            onChange={e => setEmail(e.target.value)}
            className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
            Numéro de téléphone / WhatsApp
          </label>
          <input
            type="tel"
            placeholder="Ex: +225 07 12 34 56 78"
            value={phone}
            onChange={e => setPhone(e.target.value)}
            className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
            Tunnel source
          </label>
          <select
            value={funnelId}
            onChange={e => setFunnelId(e.target.value)}
            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
          >
            {funnels.map(f => (
              <option key={f.id} value={f.id}>
                {f.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
            Tags (séparés par des virgules)
          </label>
          <input
            type="text"
            placeholder="Ex: VIP, Webinaire, Abidjan..."
            value={tagsInput}
            onChange={e => setTagsInput(e.target.value)}
            className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
            Notes internes
          </label>
          <textarea
            rows={2}
            placeholder="Remarques éventuelles sur ce contact..."
            value={notes}
            onChange={e => setNotes(e.target.value)}
            className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
          />
        </div>

        <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
          >
            Annuler
          </button>
          <button
            type="submit"
            className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-xl shadow-md shadow-indigo-600/20"
          >
            <span>Enregistrer le contact</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </form>
    </Modal>
  );
};
