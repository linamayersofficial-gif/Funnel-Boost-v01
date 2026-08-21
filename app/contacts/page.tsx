'use client';

import React, { useState } from 'react';
import { DashboardLayout } from '@/components/navigation/DashboardLayout';
import { useFunnel } from '@/lib/store';
import { 
  Users, 
  Search, 
  Download, 
  Plus, 
  Trash2, 
  Mail, 
  Phone, 
  ExternalLink, 
  Check, 
  Filter,
  MessageSquare
} from 'lucide-react';
import { AddContactModal } from '@/components/modals/AddContactModal';

export default function ContactsPage() {
  const { contacts, deleteContact, openAddContactModal, showToast } = useFunnel();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTag, setSelectedTag] = useState<string>('all');

  // All unique tags
  const allTags = Array.from(new Set(contacts.flatMap(c => c.tags || [])));

  const filteredContacts = contacts.filter(contact => {
    const funnelStr = (contact.sourceTunnelName || contact.funnelName || '').toLowerCase();
    const matchesSearch = 
      contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contact.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contact.phone.toLowerCase().includes(searchTerm.toLowerCase()) ||
      funnelStr.includes(searchTerm.toLowerCase());

    const matchesTag = selectedTag === 'all' || (contact.tags && contact.tags.includes(selectedTag));
    return matchesSearch && matchesTag;
  });

  const handleExportCSV = () => {
    const headers = ['Nom', 'Email', 'Téléphone', 'Tunnel', 'Étape', 'Tags', 'Date'];
    const rows = filteredContacts.map(c => [
      `"${c.name}"`,
      `"${c.email}"`,
      `"${c.phone}"`,
      `"${c.sourceTunnelName || c.funnelName || ''}"`,
      `"${c.sourceStep || c.stepName || ''}"`,
      `"${(c.tags || []).join(';')}"`,
      `"${c.createdAt}"`
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `contacts_funnelboost_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    showToast({
      type: 'success',
      title: 'Exportation CSV réussie !',
      message: `${filteredContacts.length} contacts ont été exportés.`
    });
  };

  const handleOpenWhatsApp = (phone: string, name: string) => {
    const cleanPhone = phone.replace(/[^0-9]/g, '');
    const url = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(`Bonjour ${name}, merci pour votre intérêt pour notre offre Funnel Boost !`)}`;
    window.open(url, '_blank');
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
          <div>
            <h1 className="text-2xl font-extrabold text-slate-950 tracking-tight">
              Contacts & Prospects (CRM)
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              Gérez tous les leads capturés sur vos pages d&apos;opt-in et formulaires de commande.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleExportCSV}
              className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl flex items-center gap-2 transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>Exporter CSV</span>
            </button>
            <button
              onClick={openAddContactModal}
              className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 active:scale-98 text-white text-xs font-bold rounded-xl shadow-md shadow-indigo-600/20 flex items-center gap-2 transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Ajouter un Contact</span>
            </button>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Rechercher par nom, email, téléphone..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto">
            <span className="text-xs font-bold text-slate-400">Tag :</span>
            <select
              value={selectedTag}
              onChange={e => setSelectedTag(e.target.value)}
              className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none"
            >
              <option value="all">Tous les tags ({contacts.length})</option>
              {allTags.map(tag => (
                <option key={tag} value={tag}>{tag}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Contacts Table */}
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-600">
              <thead className="bg-slate-50 text-slate-700 font-bold border-b border-slate-200 uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="p-4 pl-6">Contact</th>
                  <th className="p-4">WhatsApp / Téléphone</th>
                  <th className="p-4">Tunnel & Étape</th>
                  <th className="p-4">Tags</th>
                  <th className="p-4">Date de capture</th>
                  <th className="p-4 pr-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium">
                {filteredContacts.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="p-12 text-center text-slate-400">
                      Aucun contact trouvé.
                    </td>
                  </tr>
                ) : (
                  filteredContacts.map(contact => (
                    <tr key={contact.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="p-4 pl-6">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-indigo-50 text-indigo-700 font-bold text-xs flex items-center justify-center shrink-0">
                            {contact.name.slice(0, 2).toUpperCase()}
                          </div>
                          <div>
                            <span className="font-bold text-slate-900 block text-xs">{contact.name}</span>
                            <span className="text-slate-400 text-[11px]">{contact.email}</span>
                          </div>
                        </div>
                      </td>

                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-slate-800">{contact.phone}</span>
                          <button
                            onClick={() => handleOpenWhatsApp(contact.phone, contact.name)}
                            className="p-1 text-emerald-600 hover:bg-emerald-50 rounded-md transition-colors"
                            title="Ouvrir discussion WhatsApp"
                          >
                            <MessageSquare className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>

                      <td className="p-4">
                        <span className="font-semibold text-slate-800 block">{contact.sourceTunnelName || contact.funnelName || 'Tunnel Principal'}</span>
                        <span className="text-slate-400 text-[11px]">{contact.sourceStep || contact.stepName || 'Page de Capture'}</span>
                      </td>

                      <td className="p-4">
                        <div className="flex flex-wrap gap-1">
                          {(contact.tags || []).map((t, idx) => (
                            <span
                              key={idx}
                              className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200/60"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </td>

                      <td className="p-4 text-slate-400 text-[11px]">
                        {new Date(contact.createdAt).toLocaleDateString('fr-FR', {
                          day: '2-digit',
                          month: 'short',
                          year: 'numeric'
                        })}
                      </td>

                      <td className="p-4 pr-6 text-right">
                        <button
                          onClick={() => {
                            if (confirm(`Supprimer le contact ${contact.name} ?`)) {
                              deleteContact(contact.id);
                              showToast({ type: 'info', title: 'Contact supprimé' });
                            }
                          }}
                          className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                          title="Supprimer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <AddContactModal />
    </DashboardLayout>
  );
}
