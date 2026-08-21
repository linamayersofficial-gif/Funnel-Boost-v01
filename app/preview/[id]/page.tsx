'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { useFunnel } from '@/lib/store';
import { CanvasBlockRenderer } from '@/components/builder/CanvasBlockRenderer';
import { automationEngine } from '@/lib/googleWorkspace';
import { 
  Zap, 
  Lock, 
  ShieldCheck, 
  ArrowRight, 
  CheckCircle2, 
  ArrowLeft, 
  RotateCcw,
  Sparkles,
  Phone,
  CreditCard
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function PublicFunnelSimulatorPage() {
  const params = useParams();
  const router = useRouter();
  const funnelId = params.id as string;

  const { funnels, addContact, addOrder, showToast } = useFunnel();
  const funnel = funnels.find(f => f.id === funnelId);

  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [customerData, setCustomerData] = useState<{
    name: string;
    email: string;
    phone: string;
  }>({
    name: 'Alexandre Belard',
    email: 'alex@funnelboost.app',
    phone: '+225 07 48 29 10 33'
  });

  const [currentOrderId, setCurrentOrderId] = useState<string | null>(null);

  const currentStep = funnel?.steps[currentStepIndex] || funnel?.steps[0];

  // If we reach the thank you step, trigger celebration confetti!
  useEffect(() => {
    if (currentStep?.type === 'thankyou') {
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 }
      });
    }
  }, [currentStep?.type]);

  if (!funnel || !currentStep) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-4">
        <div className="text-center space-y-4">
          <h2 className="text-xl font-bold">Tunnel introuvable</h2>
          <Link href="/dashboard" className="px-4 py-2 bg-indigo-600 rounded-xl text-xs font-bold">
            Retour au tableau de bord
          </Link>
        </div>
      </div>
    );
  }

  const handleNextStep = () => {
    if (currentStepIndex < funnel.steps.length - 1) {
      setCurrentStepIndex(currentStepIndex + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleTriggerAction = async (actionType: string, payload?: any) => {
    if (actionType === 'submit_optin') {
      const email = payload.email || customerData.email;
      const name = payload.name || customerData.name;
      const phone = payload.phone || customerData.phone;

      // Register lead contact in CRM
      addContact({
        name,
        email,
        phone,
        funnelName: funnel.name,
        stepName: currentStep.name,
        tags: ['Opt-in Lead', 'Mobile Money Ready']
      });

      setCustomerData({ name, email, phone });

      showToast({
        type: 'success',
        title: 'Inscription validée ! 🎉',
        message: 'Vos accès sont en cours d\'envoi.'
      });

      // Trigger Google Workspace automation
      automationEngine.executeTrigger('optin_submitted', {
        customerEmail: email,
        customerName: name,
        funnelId: funnel.id
      }).catch(console.error);

      handleNextStep();
    } else if (actionType === 'submit_checkout') {
      const amountVal = payload.amount || 25000;
      const prodName = payload.product || 'Pack E-commerce Pro';

      // Register initial sale order
      const newOrder = addOrder({
        customerName: customerData.name,
        customerEmail: customerData.email,
        customerPhone: customerData.phone,
        funnelName: funnel.name,
        stepName: currentStep.name,
        product: prodName,
        amount: amountVal,
        currency: 'FCFA',
        paymentMethod: 'wave',
        hasOrderBump: true,
        hasUpsell: false
      });

      setCurrentOrderId(newOrder.id);

      showToast({
        type: 'success',
        title: 'Paiement Wave validé ! ✅',
        message: 'Email de confirmation et livraison de produit en cours via Gmail & Drive...'
      });

      // Trigger Google Workspace order automation
      automationEngine.executeTrigger('order_completed', {
        customerEmail: customerData.email,
        customerName: customerData.name,
        productName: prodName,
        orderId: newOrder.id,
        amount: `${amountVal.toLocaleString()} FCFA`,
        funnelId: funnel.id
      }).catch(console.error);

      handleNextStep();
    } else if (actionType === 'booking_submitted') {
      showToast({
        type: 'success',
        title: 'Rendez-vous planifié ! 📅',
        message: 'Invitation Google Calendar et lien Google Meet envoyés par email.'
      });

      // Trigger Google Workspace booking automation
      automationEngine.executeTrigger('booking_created', {
        customerEmail: payload?.customerEmail || customerData.email,
        customerName: payload?.customerName || customerData.name,
        bookingDate: payload?.date,
        bookingTime: payload?.time,
        meetLink: payload?.meetLink,
        funnelId: funnel.id
      }).catch(console.error);

      handleNextStep();
    } else if (actionType === 'accept_upsell') {
      // Add upsell VIP
      showToast({
        type: 'success',
        title: 'Option VIP ajoutée en 1-Clic ! ⭐',
        message: 'Le montant de 45 000 FCFA a été ajouté à votre commande.'
      });
      handleNextStep();
    } else if (actionType === 'decline_upsell') {
      handleNextStep();
    } else {
      handleNextStep();
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 flex flex-col">
      {/* Top Test Simulation Bar */}
      <div className="bg-slate-950 text-white px-4 py-2 text-xs flex items-center justify-between sticky top-0 z-50 border-b border-slate-800 shadow-md">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 font-bold text-indigo-400">
            <Zap className="w-4 h-4 text-amber-400" />
            <span className="hidden sm:inline">Simulateur Visiteur en Direct</span>
          </div>
          <span className="text-slate-600">|</span>
          <span className="text-slate-300 font-semibold truncate max-w-xs">
            {funnel.name}
          </span>
        </div>

        {/* Step Progress Dots */}
        <div className="flex items-center gap-2">
          <span className="text-slate-400 hidden md:inline">
            Étape {currentStepIndex + 1}/{funnel.steps.length} : {currentStep.name}
          </span>
          <div className="flex items-center gap-1">
            {funnel.steps.map((s, idx) => (
              <button
                key={s.id}
                onClick={() => setCurrentStepIndex(idx)}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  idx === currentStepIndex
                    ? 'bg-indigo-500 w-6'
                    : idx < currentStepIndex
                    ? 'bg-emerald-500'
                    : 'bg-slate-700'
                }`}
                title={`Aller à l'étape ${idx + 1}: ${s.name}`}
              />
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setCurrentStepIndex(0)}
            className="p-1 text-slate-400 hover:text-white rounded-lg"
            title="Recommencer depuis le début"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
          <Link
            href={`/funnels/${funnel.id}`}
            className="px-3 py-1 bg-slate-800 hover:bg-slate-700 text-white text-[11px] font-bold rounded-lg transition-colors"
          >
            Retour au Builder
          </Link>
        </div>
      </div>

      {/* Main Simulated Page Container */}
      <main className="flex-1 max-w-3xl w-full mx-auto p-4 sm:p-8 my-6">
        <div className="bg-white rounded-3xl shadow-xl border border-slate-200/80 p-6 sm:p-10 space-y-4">
          {currentStep.blocks.length === 0 ? (
            <div className="p-8 text-center text-slate-400">
              Cette étape ne contient aucun bloc.
            </div>
          ) : (
            currentStep.blocks.map(block => (
              <CanvasBlockRenderer
                key={block.id}
                block={block}
                isInteractive={true}
                onTriggerAction={handleTriggerAction}
              />
            ))
          )}
        </div>
      </main>

      {/* Footer simulation */}
      <footer className="py-6 text-center text-xs text-slate-400 border-t border-slate-200 bg-white">
        <div className="flex items-center justify-center gap-2 mb-1">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span className="font-semibold text-slate-700">Sécurisé par Funnel Boost & Chariow Gateway</span>
        </div>
        <p>© 2026 {funnel.name}. Tous droits réservés.</p>
      </footer>
    </div>
  );
}
