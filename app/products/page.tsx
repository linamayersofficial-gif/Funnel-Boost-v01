'use client';

import React, { useState } from 'react';
import { DashboardLayout } from '@/components/navigation/DashboardLayout';
import { useFunnel } from '@/lib/store';
import { Product } from '@/types/funnel';
import { 
  Package, 
  Plus, 
  Search, 
  Trash2, 
  Tag, 
  CreditCard, 
  TrendingUp, 
  Layers, 
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { formatCurrency } from '@/lib/mockData';
import { NewProductModal } from '@/components/modals/NewProductModal';

export default function ProductsPage() {
  const { products, deleteProduct, openNewProductModal, showToast } = useFunnel();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
          <div>
            <h1 className="text-2xl font-extrabold text-slate-950 tracking-tight">
              Catalogue Produits & Offres
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              Créez et configurez les produits numériques, formations ou biens physiques vendus dans vos tunnels.
            </p>
          </div>

          <button
            onClick={openNewProductModal}
            className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 active:scale-98 text-white text-xs font-bold rounded-xl shadow-md shadow-indigo-600/20 flex items-center gap-2 transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Nouveau Produit</span>
          </button>
        </div>

        {/* Search */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs">
          <div className="relative max-w-sm">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Rechercher un produit..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
            />
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map(product => (
            <div
              key={product.id}
              className="bg-white rounded-3xl border border-slate-200/80 hover:border-indigo-200 hover:shadow-lg transition-all p-6 flex flex-col justify-between space-y-4 group"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
                    {product.paymentType === 'subscription' ? 'Abonnement' : 'Paiement Unique'}
                  </span>
                  <span className="text-xs font-mono text-emerald-600 font-bold">
                    {product.salesCount} ventes
                  </span>
                </div>

                <div>
                  <h3 className="font-bold text-base text-slate-900 group-hover:text-indigo-600 transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                    {product.description}
                  </p>
                </div>

                <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100 flex items-baseline justify-between">
                  <div>
                    <span className="text-xl font-extrabold text-slate-900">
                      {formatCurrency(product.price, product.currency)}
                    </span>
                    {product.paymentType === 'subscription' && (
                      <span className="text-xs text-slate-400 font-medium"> / mois</span>
                    )}
                  </div>
                  <span className="text-[11px] text-slate-400 font-semibold">Devise : {product.currency}</span>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <button
                  onClick={() => {
                    if (confirm(`Supprimer le produit "${product.name}" ?`)) {
                      deleteProduct(product.id);
                      showToast({ type: 'info', title: 'Produit supprimé' });
                    }
                  }}
                  className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-colors"
                  title="Supprimer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>

                <button
                  onClick={() => {
                    showToast({
                      type: 'success',
                      title: 'Prêt à être inséré',
                      message: `Le produit "${product.name}" est disponible dans vos Checkout et Upsell.`
                    });
                  }}
                  className="px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-xl transition-colors"
                >
                  Associer à un tunnel
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <NewProductModal />
    </DashboardLayout>
  );
}
