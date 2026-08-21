'use client';

import React, { useState } from 'react';
import { DashboardLayout } from '@/components/navigation/DashboardLayout';
import { useFunnel } from '@/lib/store';
import { Order } from '@/types/funnel';
import { 
  CreditCard, 
  Search, 
  Download, 
  FileText, 
  CheckCircle2, 
  TrendingUp, 
  Filter, 
  Smartphone,
  Eye,
  ShieldCheck
} from 'lucide-react';
import { formatCurrency } from '@/lib/mockData';
import { InvoiceModal } from '@/components/modals/InvoiceModal';

export default function SalesPage() {
  const { orders, showToast } = useFunnel();

  const [searchTerm, setSearchTerm] = useState('');
  const [methodFilter, setMethodFilter] = useState<string>('all');
  const [selectedOrderForInvoice, setSelectedOrderForInvoice] = useState<Order | null>(null);

  const filteredOrders = orders.filter(order => {
    const matchesSearch =
      order.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customerEmail.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.product.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesMethod = methodFilter === 'all' || order.paymentMethod === methodFilter;
    return matchesSearch && matchesMethod;
  });

  const totalSalesAmount = filteredOrders.reduce((sum, o) => sum + o.amount, 0);

  const handleExportCSV = () => {
    const headers = ['N Commande', 'Client', 'Email', 'Tel', 'Produit', 'Montant', 'Devise', 'Paiement', 'Tunnel', 'Date'];
    const rows = filteredOrders.map(o => [
      `"${o.orderNumber}"`,
      `"${o.customerName}"`,
      `"${o.customerEmail}"`,
      `"${o.customerPhone}"`,
      `"${o.product}"`,
      `"${o.amount}"`,
      `"${o.currency}"`,
      `"${o.paymentMethod}"`,
      `"${o.funnelName}"`,
      `"${o.createdAt}"`
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `commandes_funnelboost_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    showToast({
      type: 'success',
      title: 'Exportation réussie !',
      message: `${filteredOrders.length} commandes exportées au format CSV.`
    });
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
          <div>
            <h1 className="text-2xl font-extrabold text-slate-950 tracking-tight">
              Ventes & Transactions
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              Suivi détaillé de toutes les commandes passées via vos tunnels et passerelles Mobile Money.
            </p>
          </div>

          <button
            onClick={handleExportCSV}
            className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl flex items-center gap-2 transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>Exporter CSV</span>
          </button>
        </div>

        {/* KPI mini row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 bg-white rounded-2xl border border-slate-200/80 shadow-xs">
            <span className="text-[10px] font-bold uppercase text-slate-400">Total Encaissé</span>
            <div className="text-xl font-extrabold text-slate-900 mt-1">
              {formatCurrency(totalSalesAmount, 'FCFA')}
            </div>
          </div>
          <div className="p-4 bg-white rounded-2xl border border-slate-200/80 shadow-xs">
            <span className="text-[10px] font-bold uppercase text-slate-400">Nombre de Commandes</span>
            <div className="text-xl font-extrabold text-indigo-600 mt-1">
              {filteredOrders.length} transactions
            </div>
          </div>
          <div className="p-4 bg-white rounded-2xl border border-slate-200/80 shadow-xs">
            <span className="text-[10px] font-bold uppercase text-slate-400">Panier Moyen</span>
            <div className="text-xl font-extrabold text-emerald-600 mt-1">
              {filteredOrders.length > 0
                ? formatCurrency(Math.round(totalSalesAmount / filteredOrders.length), 'FCFA')
                : '0 FCFA'}
            </div>
          </div>
        </div>

        {/* Search & Filter */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Rechercher par n° commande, client, produit..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto">
            <span className="text-xs font-bold text-slate-400">Moyen de paiement :</span>
            <select
              value={methodFilter}
              onChange={e => setMethodFilter(e.target.value)}
              className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none"
            >
              <option value="all">Tous ({orders.length})</option>
              <option value="wave">Wave (CI & SN)</option>
              <option value="orange_money">Orange Money</option>
              <option value="mtn_momo">MTN MoMo</option>
              <option value="chariow">Chariow</option>
              <option value="stripe">Carte / Stripe</option>
            </select>
          </div>
        </div>

        {/* Orders Table */}
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-600">
              <thead className="bg-slate-50 text-slate-700 font-bold border-b border-slate-200 uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="p-4 pl-6">N° Commande</th>
                  <th className="p-4">Client</th>
                  <th className="p-4">Produit & Options</th>
                  <th className="p-4">Paiement</th>
                  <th className="p-4">Montant</th>
                  <th className="p-4">Statut</th>
                  <th className="p-4 pr-6 text-right">Reçu</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium">
                {filteredOrders.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="p-12 text-center text-slate-400">
                      Aucune commande trouvée.
                    </td>
                  </tr>
                ) : (
                  filteredOrders.map(order => (
                    <tr key={order.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="p-4 pl-6 font-mono font-bold text-slate-900 text-xs">
                        {order.orderNumber}
                      </td>

                      <td className="p-4">
                        <span className="font-bold text-slate-900 block">{order.customerName}</span>
                        <span className="text-slate-400 text-[11px]">{order.customerPhone}</span>
                      </td>

                      <td className="p-4">
                        <span className="font-semibold text-slate-800 block">{order.product}</span>
                        <div className="flex gap-1.5 mt-0.5">
                          {order.hasOrderBump && (
                            <span className="text-[9px] font-bold px-1.5 py-0.2 bg-amber-50 text-amber-800 border border-amber-200 rounded">
                              Order Bump
                            </span>
                          )}
                          {order.hasUpsell && (
                            <span className="text-[9px] font-bold px-1.5 py-0.2 bg-violet-50 text-violet-800 border border-violet-200 rounded">
                              Upsell 1-Click
                            </span>
                          )}
                        </div>
                      </td>

                      <td className="p-4 uppercase font-bold text-[10px] text-slate-700">
                        {order.paymentMethod.replace('_', ' ')}
                      </td>

                      <td className="p-4 font-bold text-slate-900">
                        {formatCurrency(order.amount, order.currency)}
                      </td>

                      <td className="p-4">
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                          <CheckCircle2 className="w-3 h-3" /> Payé
                        </span>
                      </td>

                      <td className="p-4 pr-6 text-right">
                        <button
                          onClick={() => setSelectedOrderForInvoice(order)}
                          className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-lg text-xs flex items-center gap-1 ml-auto transition-colors"
                        >
                          <FileText className="w-3.5 h-3.5" />
                          <span>Voir Reçu</span>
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

      {/* Invoice Receipt Modal */}
      {selectedOrderForInvoice && (
        <InvoiceModal
          isOpen={!!selectedOrderForInvoice}
          onClose={() => setSelectedOrderForInvoice(null)}
          order={selectedOrderForInvoice}
        />
      )}
    </DashboardLayout>
  );
}
