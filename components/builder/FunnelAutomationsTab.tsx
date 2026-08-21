'use client';

import React, { useState } from 'react';
import { 
  Zap, 
  Mail, 
  HardDrive, 
  Calendar as CalendarIcon, 
  Plus, 
  Trash2, 
  CheckCircle2, 
  Play, 
  Settings2, 
  Sparkles, 
  ArrowRight, 
  ShieldCheck, 
  Layers, 
  Send,
  Loader2,
  FileCheck
} from 'lucide-react';
import { Funnel, FunnelAutomation, AutomationTrigger } from '@/types/funnel';
import { useFunnel } from '@/lib/store';
import { automationEngine, gmailService, DEFAULT_EMAIL_TEMPLATES, driveService } from '@/lib/googleWorkspace';
import { useGoogleState } from '@/lib/googleAuth';

interface FunnelAutomationsTabProps {
  funnel: Funnel;
}

function createTestPayload(funnelId: string, email: string) {
  return {
    customerEmail: email,
    customerName: 'Kouassi Jean-Marc',
    productName: 'Pack Formation E-commerce 2026',
    orderId: 'ORD-782910',
    amount: '25 000 FCFA',
    bookingDate: '2026-03-25',
    bookingTime: '14:30',
    funnelId
  };
}

export const FunnelAutomationsTab: React.FC<FunnelAutomationsTabProps> = ({ funnel }) => {
  const { updateFunnel, showToast, products } = useFunnel();
  const googleState = useGoogleState();

  const [automations, setAutomations] = useState<FunnelAutomation[]>(() => 
    funnel.automations || [
      {
        id: 'auto-1',
        funnelId: funnel.id,
        name: 'Workflow Commande & Livraison',
        trigger: 'payment_confirmed',
        isActive: true,
        createdAt: '2026-01-01T00:00:00.000Z',
        executionCount: 24,
        actions: [
          {
            id: 'act-1',
            type: 'send_gmail',
            config: {
              emailSubject: 'Confirmation de votre commande #{{order_id}} 🎉',
              emailBody: DEFAULT_EMAIL_TEMPLATES.order_confirmation.body
            }
          },
          {
            id: 'act-2',
            type: 'deliver_drive_product',
            config: {}
          }
        ]
      },
      {
        id: 'auto-2',
        funnelId: funnel.id,
        name: 'Workflow Accueil & Opt-in',
        trigger: 'contact_created',
        isActive: true,
        createdAt: '2026-01-01T00:00:00.000Z',
        executionCount: 88,
        actions: [
          {
            id: 'act-3',
            type: 'send_gmail',
            config: {
              emailSubject: 'Bienvenue dans Funnel Boost ! 🚀',
              emailBody: DEFAULT_EMAIL_TEMPLATES.welcome.body
            }
          }
        ]
      },
      {
        id: 'auto-3',
        funnelId: funnel.id,
        name: 'Workflow Rendez-vous Google Calendar',
        trigger: 'appointment_booked',
        isActive: true,
        createdAt: '2026-01-01T00:00:00.000Z',
        executionCount: 12,
        actions: [
          {
            id: 'act-4',
            type: 'create_calendar_event',
            config: {
              calendarTitle: 'Session Stratégique avec {{customer_name}}',
              calendarNotes: 'Rendez-vous réservé via le tunnel de vente.',
              calendarDuration: 30
            }
          },
          {
            id: 'act-5',
            type: 'send_gmail',
            config: {
              emailSubject: 'Confirmation de votre rendez-vous Google Meet 📅',
              emailBody: DEFAULT_EMAIL_TEMPLATES.appointment_confirmation.body
            }
          }
        ]
      }
    ]
  );

  const [isExecutingTest, setIsExecutingTest] = useState<string | null>(null);

  const handleToggleAutomation = (autoId: string) => {
    const updated = automations.map(a => a.id === autoId ? { ...a, isActive: !a.isActive } : a);
    setAutomations(updated);
    updateFunnel(funnel.id, { automations: updated });
    showToast({
      type: 'info',
      title: 'Automatisation mise à jour',
      message: 'Statut enregistré pour ce tunnel.'
    });
  };

  const handleTestAutomation = async (auto: FunnelAutomation) => {
    setIsExecutingTest(auto.id);
    try {
      const payload = createTestPayload(funnel.id, googleState.email || 'client.test@example.com');
      const result = await automationEngine.executeTrigger(auto.trigger, payload);

      showToast({
        type: 'success',
        title: 'Test d\'automatisation réussi ! ⚡',
        message: `${result.actionsExecuted} actions exécutées en temps réel.`
      });
    } catch (err: any) {
      showToast({
        type: 'error',
        title: 'Erreur d\'automatisation',
        message: err.message
      });
    } finally {
      setIsExecutingTest(null);
    }
  };

  const getTriggerLabel = (trigger: AutomationTrigger | string) => {
    switch (trigger) {
      case 'payment_confirmed':
      case 'order_completed':
        return 'Paiement / Commande validée (Mobile Money ou Carte)';
      case 'contact_created':
      case 'form_submitted':
      case 'optin_submitted':
        return 'Formulaire Opt-in / Inscription Prospect soumise';
      case 'appointment_booked':
      case 'booking_created':
        return 'Rendez-vous planifié sur Google Calendar';
      default:
        return trigger;
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-indigo-900 to-slate-900 text-white p-6 rounded-3xl border border-indigo-800/40 shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 text-[11px] font-bold">
            <Zap className="w-3.5 h-3.5 text-amber-400" />
            <span>Moteur d&apos;Automatisations Google Workspace</span>
          </div>
          <h3 className="text-lg font-bold">Workflows Automatisés pour « {funnel.name} »</h3>
          <p className="text-xs text-slate-300">
            Déclenchez des envois d&apos;emails Gmail, la délivrance de fichiers Drive et des créations d&apos;événements Calendar en temps réel.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="text-right">
            <div className="text-xs font-bold text-slate-200">Compte Google</div>
            <div className="text-[11px] text-emerald-400">
              {googleState.connected ? `✅ ${googleState.email}` : '⚪ Non connecté'}
            </div>
          </div>
        </div>
      </div>

      {/* Rules list */}
      <div className="space-y-4">
        {automations.map((auto, idx) => (
          <div 
            key={auto.id}
            className={`p-6 bg-white rounded-3xl border transition-all ${
              auto.isActive ? 'border-indigo-100 shadow-sm' : 'border-slate-200 opacity-60'
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-sm">
                  {idx + 1}
                </div>
                <div>
                  <div className="text-[11px] font-bold text-indigo-600 uppercase tracking-wider">
                    Déclencheur (Trigger)
                  </div>
                  <h4 className="text-sm font-bold text-slate-900">
                    {getTriggerLabel(auto.trigger)}
                  </h4>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => handleTestAutomation(auto)}
                  disabled={isExecutingTest === auto.id}
                  className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer disabled:opacity-50 transition-colors"
                >
                  {isExecutingTest === auto.id ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin text-indigo-600" />
                  ) : (
                    <Play className="w-3 h-3 text-emerald-600 fill-emerald-600" />
                  )}
                  <span>Tester le workflow</span>
                </button>

                <label className="relative inline-flex items-center cursor-pointer">
                  <input 
                    type="checkbox" 
                    checked={auto.isActive}
                    onChange={() => handleToggleAutomation(auto.id)}
                    className="sr-only peer"
                  />
                  <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-indigo-600"></div>
                </label>
              </div>
            </div>

            {/* Actions list inside rule */}
            <div className="pt-4 space-y-2.5">
              <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                Actions exécutées en cascade :
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {auto.actions.map((act, aIdx) => (
                  <div 
                    key={aIdx} 
                    className="p-3 bg-slate-50 rounded-2xl border border-slate-200 flex items-start gap-3"
                  >
                    {act.type === 'send_gmail' && (
                      <>
                        <div className="w-8 h-8 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center shrink-0 mt-0.5">
                          <Mail className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-slate-900">Envoi d&apos;email Gmail</div>
                          <div className="text-[11px] text-slate-500 truncate">{act.config.emailSubject || 'Email transactionnel'}</div>
                        </div>
                      </>
                    )}

                    {act.type === 'deliver_drive_product' && (
                      <>
                        <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                          <HardDrive className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-slate-900">Livraison Fichier Google Drive</div>
                          <div className="text-[11px] text-slate-500">Génération du lien sécurisé avec permission lecteur</div>
                        </div>
                      </>
                    )}

                    {act.type === 'create_calendar_event' && (
                      <>
                        <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0 mt-0.5">
                          <CalendarIcon className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-slate-900">Création Rendez-vous Google Calendar</div>
                          <div className="text-[11px] text-slate-500">Ajout automatique d&apos;un lien Google Meet</div>
                        </div>
                      </>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
