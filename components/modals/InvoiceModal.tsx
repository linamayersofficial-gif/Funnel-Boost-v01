'use client';

import React from 'react';
import { Modal } from '@/components/ui/Modal';
import { Order } from '@/types/funnel';
import { Printer, Download, CheckCircle, Zap, ShieldCheck } from 'lucide-react';
import { formatCurrency } from '@/lib/mockData';

interface InvoiceModalProps {
  isOpen: boolean;
  onClose: () => void;
  order: Order | null;
}

export const InvoiceModal: React.FC<InvoiceModalProps> = ({ isOpen, onClose, order }) => {
  if (!order) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`Reçu de Commande #${order.orderNumber}`}
      subtitle={`Enregistré le ${new Date(order.createdAt).toLocaleDateString('fr-FR')}`}
      maxWidth="xl"
    >
      <div id="printable-invoice" className="space-y-6 text-slate-800">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 pb-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white">
              <Zap className="w-4 h-4" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 text-sm">Funnel Boost</h4>
              <p className="text-[10px] text-slate-500">Facturation SaaS & E-commerce</p>
            </div>
          </div>
          <div className="text-right">
            <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
              <CheckCircle className="w-3.5 h-3.5" /> Payé
            </span>
            <p className="text-[11px] text-slate-500 mt-1 font-mono">{order.orderNumber}</p>
          </div>
        </div>

        {/* Customer & Payment Info */}
        <div className="grid grid-cols-2 gap-4 text-xs">
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
            <span className="text-slate-400 font-bold uppercase text-[10px]">Client</span>
            <p className="font-semibold text-slate-900 mt-1">{order.customerName}</p>
            <p className="text-slate-600">{order.customerEmail}</p>
            <p className="text-slate-600">{order.customerPhone}</p>
          </div>

          <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
            <span className="text-slate-400 font-bold uppercase text-[10px]">Moyen de Paiement</span>
            <p className="font-semibold text-slate-900 mt-1 uppercase">
              {order.paymentMethod.replace('_', ' ')}
            </p>
            <p className="text-slate-600">Tunnel : {order.funnelName}</p>
            <p className="text-slate-600">Étape : {order.stepName}</p>
          </div>
        </div>

        {/* Product Table */}
        <div className="border border-slate-200 rounded-xl overflow-hidden text-xs">
          <table className="w-full text-left">
            <thead className="bg-slate-100 text-slate-600 font-semibold border-b border-slate-200">
              <tr>
                <th className="p-3">Désignation</th>
                <th className="p-3 text-center">Qté</th>
                <th className="p-3 text-right">Montant</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="p-3 font-medium text-slate-900">
                  {order.product}
                  {order.hasOrderBump && (
                    <span className="block text-[11px] text-indigo-600 font-normal mt-0.5">
                      + Accélérateur TikTok (Order Bump)
                    </span>
                  )}
                  {order.hasUpsell && (
                    <span className="block text-[11px] text-violet-600 font-normal mt-0.5">
                      + Coaching VIP Express (Upsell 1-Click)
                    </span>
                  )}
                </td>
                <td className="p-3 text-center">1</td>
                <td className="p-3 text-right font-semibold">
                  {formatCurrency(order.amount, order.currency)}
                </td>
              </tr>
            </tbody>
            <tfoot className="bg-slate-50 font-bold text-slate-900 border-t border-slate-200">
              <tr>
                <td colSpan={2} className="p-3 text-right">Total Réglé :</td>
                <td className="p-3 text-right text-indigo-600 font-extrabold text-sm">
                  {formatCurrency(order.amount, order.currency)}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>

        {/* Security badge */}
        <div className="flex items-center gap-2 p-3 bg-emerald-50/50 rounded-xl border border-emerald-100 text-[11px] text-emerald-800">
          <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>Paiement sécurisé crypté SSL via passerelle Mobile Money certifiée Chariow & Wave.</span>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
          <button
            onClick={handlePrint}
            className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl flex items-center gap-1.5 transition-colors"
          >
            <Printer className="w-4 h-4" />
            <span>Imprimer</span>
          </button>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-xl transition-colors"
          >
            Fermer
          </button>
        </div>
      </div>
    </Modal>
  );
};
