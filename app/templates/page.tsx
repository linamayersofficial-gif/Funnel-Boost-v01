'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { DashboardLayout } from '@/components/navigation/DashboardLayout';
import { useFunnel } from '@/lib/store';
import { 
  Sparkles, 
  Layers, 
  ArrowRight, 
  Check, 
  Eye, 
  Copy, 
  ShoppingBag, 
  GraduationCap, 
  Briefcase, 
  Mail,
  Smartphone
} from 'lucide-react';
import { generateDefaultSteps } from '@/lib/mockData';

export default function TemplatesPage() {
  const router = useRouter();
  const { createFunnel, showToast } = useFunnel();

  const [category, setCategory] = useState<'all' | 'ecommerce' | 'formation' | 'leadgen' | 'coaching'>('all');

  const templates = [
    {
      id: 'tpl-ecom-cosmetics',
      name: 'Pack E-commerce Cosmétique Bio & Beauté',
      category: 'ecommerce',
      desc: 'Tunnel 4 étapes avec offre promotionnelle, commande Mobile Money Wave/Orange Money et Order Bump accélérateur.',
      stepsCount: 4,
      conversionEst: '18.4%',
      badge: 'Bestseller Afrique',
      image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800&auto=format&fit=crop&q=80',
      icon: ShoppingBag
    },
    {
      id: 'tpl-info-formation',
      name: 'Académie Business & Formation en Ligne',
      category: 'formation',
      desc: 'Page de vente vidéo VSL, paiement échelonné ou comptant, et Upsell 1-Click vers le mastermind privé.',
      stepsCount: 5,
      conversionEst: '21.2%',
      badge: 'Haute Conversion',
      image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop&q=80',
      icon: GraduationCap
    },
    {
      id: 'tpl-coaching-vip',
      name: 'Tunnel Réservation Coaching & Consulting',
      category: 'coaching',
      desc: 'Page de capture filtrée pour qualifier les prospects et planifier un appel direct sur WhatsApp / Calendly.',
      stepsCount: 3,
      conversionEst: '26.8%',
      badge: 'High Ticket',
      image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=800&auto=format&fit=crop&q=80',
      icon: Briefcase
    },
    {
      id: 'tpl-leadgen-ebook',
      name: 'Opt-in E-book Gratuit & Séquence WhatsApp',
      category: 'leadgen',
      desc: 'Capture ultra-rapide en 2 champs avec redirection immédiate vers le groupe VIP WhatsApp.',
      stepsCount: 2,
      conversionEst: '34.5%',
      badge: 'Capture Rapide',
      image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&auto=format&fit=crop&q=80',
      icon: Mail
    }
  ];

  const filteredTemplates = category === 'all'
    ? templates
    : templates.filter(t => t.category === category);

  const handleUseTemplate = (tpl: typeof templates[0]) => {
    const newFunnel = createFunnel({
      name: tpl.name,
      description: tpl.desc,
      slug: `tpl-${tpl.id}`,
      status: 'draft',
      steps: generateDefaultSteps()
    });

    showToast({
      type: 'success',
      title: 'Template installé avec succès ! 🚀',
      message: `Le tunnel "${tpl.name}" a été ajouté à votre compte.`
    });

    router.push(`/funnels/${newFunnel.id}`);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
          <div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-500" />
              <h1 className="text-2xl font-extrabold text-slate-950 tracking-tight">
                Bibliothèque de Modèles & Tunnels
              </h1>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              Choisissez un modèle éprouvé et commencez à vendre en moins de 10 minutes.
            </p>
          </div>

          {/* Category tabs */}
          <div className="flex items-center bg-slate-100 p-1 rounded-xl text-xs font-bold text-slate-600 overflow-x-auto">
            {[
              { id: 'all', label: 'Tous' },
              { id: 'ecommerce', label: 'E-commerce' },
              { id: 'formation', label: 'Formations' },
              { id: 'coaching', label: 'Coaching' },
              { id: 'leadgen', label: 'Capture Leads' },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setCategory(tab.id as any)}
                className={`px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap ${
                  category === tab.id ? 'bg-white text-indigo-600 shadow-2xs' : 'hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Templates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredTemplates.map(tpl => {
            const Icon = tpl.icon;
            return (
              <div
                key={tpl.id}
                className="bg-white rounded-3xl border border-slate-200/80 overflow-hidden hover:shadow-xl hover:border-indigo-200 transition-all flex flex-col justify-between group"
              >
                <div>
                  {/* Thumbnail Banner */}
                  <div className="relative h-48 bg-slate-900 overflow-hidden">
                    <img
                      src={tpl.image}
                      alt={tpl.name}
                      className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="px-3 py-1 rounded-full bg-slate-950/80 backdrop-blur-md text-white text-[10px] font-extrabold uppercase tracking-wider border border-white/20">
                        {tpl.badge}
                      </span>
                    </div>
                    <div className="absolute bottom-3 right-3">
                      <span className="px-2.5 py-1 rounded-lg bg-emerald-500 text-slate-950 font-extrabold text-xs">
                        Taux moyen : {tpl.conversionEst}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 space-y-3">
                    <div className="flex items-center gap-2 text-xs font-bold text-indigo-600">
                      <Icon className="w-4 h-4" />
                      <span className="uppercase tracking-wider">{tpl.category}</span>
                      <span className="text-slate-400">• {tpl.stepsCount} étapes complètes</span>
                    </div>

                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                      {tpl.name}
                    </h3>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      {tpl.desc}
                    </p>
                  </div>
                </div>

                {/* Footer Action */}
                <div className="p-6 pt-0 border-t border-slate-100 flex items-center justify-between">
                  <div className="text-[11px] text-slate-400 font-medium">
                    Paiement Mobile Money inclus
                  </div>
                  <button
                    onClick={() => handleUseTemplate(tpl)}
                    className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 active:scale-98 text-white font-bold text-xs rounded-xl shadow-md shadow-indigo-600/20 flex items-center gap-2 transition-all cursor-pointer"
                  >
                    <span>Utiliser ce Modèle</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </DashboardLayout>
  );
}
