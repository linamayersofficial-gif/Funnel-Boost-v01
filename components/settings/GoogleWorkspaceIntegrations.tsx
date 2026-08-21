'use client';

import React, { useState, useEffect } from 'react';
import { 
  Mail, 
  HardDrive, 
  Calendar as CalendarIcon, 
  CheckCircle2, 
  XCircle, 
  RefreshCw, 
  ExternalLink, 
  Send, 
  FolderArchive, 
  Plus, 
  Video, 
  Clock, 
  ShieldCheck, 
  Sparkles, 
  Loader2, 
  AlertCircle,
  FileText,
  Trash2,
  Lock,
  ChevronRight,
  Info
} from 'lucide-react';
import { useFunnel } from '@/lib/store';
import { 
  signInWithGoogleWorkspace, 
  disconnectGoogleWorkspace, 
  getStoredGoogleState, 
  saveStoredGoogleState,
  initGoogleAuthListener,
  useGoogleState,
  defaultGoogleState,
  extractGoogleUserProfile
} from '@/lib/googleAuth';
import { gmailService, driveService, calendarService, DEFAULT_EMAIL_TEMPLATES } from '@/lib/googleWorkspace';
import { GoogleIntegrationState, GoogleDriveFile } from '@/types/funnel';
import { supabaseService } from '@/lib/supabase';

export const GoogleWorkspaceIntegrations: React.FC = () => {
  const { showToast, updateUser } = useFunnel();

  const googleState = useGoogleState();
  const [isConnecting, setIsConnecting] = useState(false);
  const [activeSubTab, setActiveSubTab] = useState<'gmail' | 'drive' | 'calendar'>('gmail');

  // Test Email Modal State
  const [isTestEmailOpen, setIsTestEmailOpen] = useState(false);
  const [testToEmail, setTestToEmail] = useState('');
  const [testSubject, setTestSubject] = useState('Test d\'envoi Funnel Boost via Gmail API 🚀');
  const [testBody, setTestBody] = useState(DEFAULT_EMAIL_TEMPLATES.order_confirmation.body);
  const [isSendingTestEmail, setIsSendingTestEmail] = useState(false);

  // Drive Browser Modal State
  const [isDriveBrowserOpen, setIsDriveBrowserOpen] = useState(false);
  const [driveFiles, setDriveFiles] = useState<GoogleDriveFile[]>([]);
  const [isLoadingDrive, setIsLoadingDrive] = useState(false);

  // Test Calendar Event State
  const [isTestEventOpen, setIsTestEventOpen] = useState(false);
  const [testEventTitle, setTestEventTitle] = useState('Session Stratégique Funnel Boost VIP');
  const [testEventEmail, setTestEventEmail] = useState('');
  const [testEventDate, setTestEventDate] = useState('2026-03-25');
  const [testEventTime, setTestEventTime] = useState('10:00');
  const [isCreatingEvent, setIsCreatingEvent] = useState(false);

  // Calendar Availability Settings
  const [calSettings, setCalSettings] = useState(defaultGoogleState.calendarSettings);

  useEffect(() => {
    // Listen for auth state changes
    const unsub = initGoogleAuthListener();
    return () => unsub();
  }, []);

  const handleConnect = async () => {
    setIsConnecting(true);
    try {
      const { user, accessToken, state } = await signInWithGoogleWorkspace();
      const profile = extractGoogleUserProfile(user);
      
      // Update global user profile in store
      updateUser({
        name: profile.name,
        email: profile.email,
        avatar: profile.photoUrl
      });

      // Sync with Supabase if configured
      await supabaseService.saveGoogleIntegration({
        googleAccountEmail: profile.email || '',
        googleAccountName: profile.name || '',
        avatarUrl: profile.photoUrl || '',
        accessToken: accessToken,
        calendarSettings: state.calendarSettings
      });

      showToast({
        type: 'success',
        title: 'Compte Google connecté avec succès ! 🎉',
        message: `Connecté en tant que ${profile.email || profile.name}. Gmail, Drive et Calendar sont actifs.`
      });
    } catch (err: any) {
      console.error('Connection error:', err);
      showToast({
        type: 'error',
        title: 'Échec de connexion Google',
        message: err.message || 'Impossible de se connecter au compte Google.'
      });
    } finally {
      setIsConnecting(false);
    }
  };

  const handleDisconnect = async () => {
    try {
      await disconnectGoogleWorkspace();
      showToast({
        type: 'info',
        title: 'Compte Google déconnecté',
        message: 'Vos autorisations Gmail, Drive et Calendar ont été désactivées.'
      });
    } catch (err) {
      console.error('Disconnect error:', err);
    }
  };

  const handleSaveCalendarSettings = () => {
    saveStoredGoogleState({ calendarSettings: calSettings });
    if (googleState.email) {
      supabaseService.saveGoogleIntegration({
        googleAccountEmail: googleState.email,
        calendarSettings: calSettings
      });
    }
    showToast({
      type: 'success',
      title: 'Disponibilités mises à jour ! 📅',
      message: 'Vos règles de créneaux Google Calendar sont enregistrées.'
    });
  };

  const handleSendTestEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!testToEmail) return;

    setIsSendingTestEmail(true);
    try {
      const res = await gmailService.sendEmail({
        to: testToEmail,
        subject: testSubject,
        body: testBody
      });

      if (res.success) {
        showToast({
          type: 'success',
          title: 'Email Gmail envoyé avec succès ! 📨',
          message: `Email transactionnel délivré à ${testToEmail}`
        });
        setIsTestEmailOpen(false);
      } else {
        showToast({
          type: 'error',
          title: 'Erreur d\'envoi Gmail',
          message: res.error || 'Vérifiez la connexion de votre compte Google.'
        });
      }
    } catch (err: any) {
      showToast({
        type: 'error',
        title: 'Erreur technique Gmail',
        message: err.message
      });
    } finally {
      setIsSendingTestEmail(false);
    }
  };

  const handleBrowseDrive = async () => {
    setIsDriveBrowserOpen(true);
    setIsLoadingDrive(true);
    try {
      const files = await driveService.listFiles();
      setDriveFiles(files);
    } catch (err) {
      console.error('Drive files error:', err);
    } finally {
      setIsLoadingDrive(false);
    }
  };

  const handleCreateTestAppointment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!testEventEmail || !testEventDate || !testEventTime) return;

    setIsCreatingEvent(true);
    try {
      const [h, m] = testEventTime.split(':').map(Number);
      const [year, month, day] = testEventDate.split('-').map(Number);

      const start = new Date(year, month - 1, day, h, m, 0);
      const end = new Date(year, month - 1, day, h, m + (calSettings.slotDuration || 30), 0);

      const res = await calendarService.createAppointment({
        summary: testEventTitle,
        description: 'Rendez-vous test créé depuis les paramètres Funnel Boost.',
        startTime: start.toISOString(),
        endTime: end.toISOString(),
        attendeeEmail: testEventEmail,
        attendeeName: testEventEmail.split('@')[0]
      });

      if (res.success) {
        showToast({
          type: 'success',
          title: 'Rendez-vous créé dans Google Calendar ! 📅',
          message: `Événement planifié avec lien Google Meet pour ${testEventEmail}`
        });
        setIsTestEventOpen(false);
      } else {
        showToast({
          type: 'error',
          title: 'Erreur Google Calendar',
          message: res.error || 'Échec de synchronisation.'
        });
      }
    } catch (err: any) {
      showToast({
        type: 'error',
        title: 'Erreur Agenda',
        message: err.message
      });
    } finally {
      setIsCreatingEvent(false);
    }
  };

  const toggleDayOfWeek = (day: number) => {
    const current = calSettings.availableDays || [1, 2, 3, 4, 5];
    const exists = current.includes(day);
    const updated = exists ? current.filter(d => d !== day) : [...current, day].sort();
    setCalSettings({ ...calSettings, availableDays: updated });
  };

  const daysLabels = [
    { num: 1, label: 'Lundi' },
    { num: 2, label: 'Mardi' },
    { num: 3, label: 'Mercredi' },
    { num: 4, label: 'Jeudi' },
    { num: 5, label: 'Vendredi' },
    { num: 6, label: 'Samedi' },
    { num: 0, label: 'Dimanche' }
  ];

  return (
    <div className="space-y-6">
      {/* Master Google OAuth Card */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-indigo-950 text-white p-6 sm:p-8 rounded-3xl shadow-xl space-y-6 border border-slate-700/50 relative overflow-hidden">
        {/* Glow accent */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 rounded-full border border-white/15 text-xs font-semibold text-indigo-300">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>OAuth 2.0 Officiel Google Workspace</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight">
              Intégrations Google Workspace
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
              Connectez votre compte Google pour débloquer l&apos;envoi automatique d&apos;emails transactionnels Gmail, la livraison sécurisée de fichiers Google Drive et la prise de rendez-vous en direct Google Calendar.
            </p>
          </div>

          <div className="shrink-0">
            {googleState.connected ? (
              <div className="flex flex-col sm:items-end gap-2">
                <div className="flex items-center gap-3 bg-white/10 p-2 pl-3 pr-4 rounded-2xl border border-white/10 backdrop-blur-xs">
                  {googleState.photoUrl ? (
                    <img 
                      src={googleState.photoUrl} 
                      alt="Google Avatar" 
                      className="w-8 h-8 rounded-full border border-white/20"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-indigo-500 text-white flex items-center justify-center font-bold text-xs">
                      G
                    </div>
                  )}
                  <div>
                    <div className="text-xs font-bold text-white leading-tight">{googleState.name || 'Compte Google'}</div>
                    <div className="text-[11px] text-slate-300">{googleState.email}</div>
                  </div>
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse ml-2" />
                </div>
                <button
                  type="button"
                  onClick={handleDisconnect}
                  className="text-xs text-rose-300 hover:text-rose-200 underline font-medium cursor-pointer"
                >
                  Déconnecter ce compte
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={handleConnect}
                disabled={isConnecting}
                className="px-6 py-3.5 bg-white hover:bg-slate-100 text-slate-900 rounded-2xl font-extrabold text-sm shadow-xl flex items-center justify-center gap-3 transition-all cursor-pointer disabled:opacity-50"
              >
                {isConnecting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-indigo-600" />
                    <span>Connexion Google en cours...</span>
                  </>
                ) : (
                  <>
                    <svg className="w-5 h-5" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                    </svg>
                    <span>Connecter mon Compte Google</span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        {/* Status Indicators Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-white/10 text-xs">
          <div className="flex items-center gap-2 bg-white/5 p-2.5 rounded-xl border border-white/5">
            <Mail className="w-4 h-4 text-indigo-400 shrink-0" />
            <div>
              <span className="font-bold text-white">Gmail API</span>
              <div className="text-[10px] text-slate-300">
                {googleState.connected ? '✅ Prêt pour emails auto' : '⚪ En attente'}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-white/5 p-2.5 rounded-xl border border-white/5">
            <HardDrive className="w-4 h-4 text-emerald-400 shrink-0" />
            <div>
              <span className="font-bold text-white">Google Drive API</span>
              <div className="text-[10px] text-slate-300">
                {googleState.connected ? '✅ Prêt pour fichiers & ebooks' : '⚪ En attente'}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-white/5 p-2.5 rounded-xl border border-white/5">
            <CalendarIcon className="w-4 h-4 text-amber-400 shrink-0" />
            <div>
              <span className="font-bold text-white">Google Calendar & Meet</span>
              <div className="text-[10px] text-slate-300">
                {googleState.connected ? '✅ Prêt pour réservations RDV' : '⚪ En attente'}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-2 overflow-x-auto">
        <button
          type="button"
          onClick={() => setActiveSubTab('gmail')}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
            activeSubTab === 'gmail'
              ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <Mail className="w-3.5 h-3.5" />
          <span>1. Gmail (Emails Transactionnels)</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveSubTab('drive')}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
            activeSubTab === 'drive'
              ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <HardDrive className="w-3.5 h-3.5" />
          <span>2. Google Drive (Produits & Fichiers)</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveSubTab('calendar')}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
            activeSubTab === 'calendar'
              ? 'bg-amber-600 text-white shadow-md shadow-amber-600/20'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <CalendarIcon className="w-3.5 h-3.5" />
          <span>3. Google Calendar (Rendez-vous & Meet)</span>
        </button>
      </div>

      {/* TAB 1: GMAIL */}
      {activeSubTab === 'gmail' && (
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">Envoi Automatique d&apos;Emails Transactionnels</h3>
                  <p className="text-xs text-slate-500">Envoyez des confirmations de commande, liens de livraison et messages de bienvenue via Gmail.</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsTestEmailOpen(true)}
                className="px-4 py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-xl text-xs font-bold flex items-center gap-2 border border-indigo-200 transition-colors cursor-pointer self-start sm:self-auto"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Tester l&apos;envoi d&apos;un email</span>
              </button>
            </div>

            {/* Supported Variables Banner */}
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
              <span className="text-[11px] font-extrabold uppercase text-slate-700 tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                Variables dynamiques disponibles dans vos modèles d&apos;emails
              </span>
              <div className="flex flex-wrap gap-2 text-xs">
                {[
                  { tag: '{{customer_name}}', desc: 'Nom du client' },
                  { tag: '{{product_name}}', desc: 'Produit commandé' },
                  { tag: '{{order_id}}', desc: 'Numéro de commande' },
                  { tag: '{{amount}}', desc: 'Montant payé (ex: 25 000 FCFA)' },
                  { tag: '{{download_link}}', desc: 'Lien Google Drive sécurisé' },
                  { tag: '{{booking_date}}', desc: 'Date du rendez-vous' },
                  { tag: '{{booking_time}}', desc: 'Heure du créneau' },
                  { tag: '{{meet_link}}', desc: 'Lien Google Meet' }
                ].map(item => (
                  <div key={item.tag} className="px-2.5 py-1 bg-white rounded-lg border border-slate-200 font-mono text-[11px] text-slate-800 shadow-2xs">
                    <span className="font-bold text-indigo-600">{item.tag}</span>
                    <span className="text-slate-400 ml-1.5">({item.desc})</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Templates List */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                Modèles de courriels prêts à l&apos;emploi
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-white rounded-2xl border border-slate-200 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-900">Confirmation de commande & paiement</span>
                    <span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">Actif</span>
                  </div>
                  <p className="text-[11px] text-slate-500 line-clamp-2">
                    {DEFAULT_EMAIL_TEMPLATES.order_confirmation.body}
                  </p>
                </div>

                <div className="p-4 bg-white rounded-2xl border border-slate-200 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-900">Livraison de produit numérique Google Drive</span>
                    <span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">Actif</span>
                  </div>
                  <p className="text-[11px] text-slate-500 line-clamp-2">
                    {DEFAULT_EMAIL_TEMPLATES.product_delivery.body}
                  </p>
                </div>

                <div className="p-4 bg-white rounded-2xl border border-slate-200 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-900">Email de Bienvenue & Accès Tunnel</span>
                    <span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">Actif</span>
                  </div>
                  <p className="text-[11px] text-slate-500 line-clamp-2">
                    {DEFAULT_EMAIL_TEMPLATES.welcome.body}
                  </p>
                </div>

                <div className="p-4 bg-white rounded-2xl border border-slate-200 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-900">Confirmation de Rendez-vous Google Calendar</span>
                    <span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">Actif</span>
                  </div>
                  <p className="text-[11px] text-slate-500 line-clamp-2">
                    {DEFAULT_EMAIL_TEMPLATES.appointment_confirmation.body}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: GOOGLE DRIVE */}
      {activeSubTab === 'drive' && (
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <HardDrive className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">Distribution Sécurisée Google Drive</h3>
                  <p className="text-xs text-slate-500">Liez vos ebooks PDF, formations vidéo, packs templates et délivrez des liens sécurisés à vos acheteurs.</p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleBrowseDrive}
                className="px-4 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 rounded-xl text-xs font-bold flex items-center gap-2 border border-emerald-200 transition-colors cursor-pointer self-start sm:self-auto"
              >
                <FolderArchive className="w-3.5 h-3.5" />
                <span>Explorer mes fichiers Drive</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-1.5">
                <div className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center text-xs font-bold">1</div>
                <h5 className="font-bold text-xs text-slate-900">Liaison en 1-Clic</h5>
                <p className="text-[11px] text-slate-500">Dans l&apos;onglet Produits, sélectionnez n&apos;importe quel fichier PDF ou ZIP de votre Drive.</p>
              </div>

              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-1.5">
                <div className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center text-xs font-bold">2</div>
                <h5 className="font-bold text-xs text-slate-900">Paiement Mobile Money</h5>
                <p className="text-[11px] text-slate-500">Le client effectue son paiement par Wave, Orange Money ou Carte Bancaire sur le checkout.</p>
              </div>

              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-1.5">
                <div className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center text-xs font-bold">3</div>
                <h5 className="font-bold text-xs text-slate-900">Livraison Automatique</h5>
                <p className="text-[11px] text-slate-500">Funnel Boost génère l&apos;autorisation de lecture et expédie le lien de téléchargement par email.</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: GOOGLE CALENDAR */}
      {activeSubTab === 'calendar' && (
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center">
                  <CalendarIcon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">Prise de Rendez-vous & Google Meet</h3>
                  <p className="text-xs text-slate-500">Définissez vos plages horaires de disponibilité et connectez vos formulaires de réservation.</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsTestEventOpen(true)}
                className="px-4 py-2 bg-amber-50 hover:bg-amber-100 text-amber-800 rounded-xl text-xs font-bold flex items-center gap-2 border border-amber-200 transition-colors cursor-pointer self-start sm:self-auto"
              >
                <Video className="w-3.5 h-3.5" />
                <span>Tester la création d&apos;un RDV</span>
              </button>
            </div>

            {/* Availability Settings Form */}
            <div className="space-y-4">
              <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                Configuration de vos Créneaux Horaires
              </h4>

              {/* Working Days */}
              <div className="space-y-2">
                <label className="block text-xs font-semibold text-slate-700">
                  Jours de disponibilité de la semaine
                </label>
                <div className="flex flex-wrap gap-2">
                  {daysLabels.map(d => {
                    const isSelected = (calSettings.availableDays || []).includes(d.num);
                    return (
                      <button
                        key={d.num}
                        type="button"
                        onClick={() => toggleDayOfWeek(d.num)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-amber-500 text-white shadow-xs'
                            : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                        }`}
                      >
                        {d.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Hours & Duration Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Heure de Début</label>
                  <input
                    type="time"
                    value={calSettings.startTime || '09:00'}
                    onChange={e => setCalSettings({ ...calSettings, startTime: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Heure de Fin</label>
                  <input
                    type="time"
                    value={calSettings.endTime || '18:00'}
                    onChange={e => setCalSettings({ ...calSettings, endTime: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Durée par session</label>
                  <select
                    value={calSettings.slotDuration || 30}
                    onChange={e => setCalSettings({ ...calSettings, slotDuration: Number(e.target.value) })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium"
                  >
                    <option value={15}>15 minutes</option>
                    <option value={30}>30 minutes</option>
                    <option value={45}>45 minutes</option>
                    <option value={60}>60 minutes (1 heure)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Pause tampon entre RDV</label>
                  <select
                    value={calSettings.bufferTime || 10}
                    onChange={e => setCalSettings({ ...calSettings, bufferTime: Number(e.target.value) })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium"
                  >
                    <option value={0}>0 minute</option>
                    <option value={5}>5 minutes</option>
                    <option value={10}>10 minutes</option>
                    <option value={15}>15 minutes</option>
                  </select>
                </div>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={handleSaveCalendarSettings}
                  className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold shadow-md cursor-pointer"
                >
                  Enregistrer les disponibilités
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: TEST EMAIL */}
      {isTestEmailOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white w-full max-w-lg rounded-3xl p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                  <Mail className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-bold text-slate-900">Envoi de Test via Gmail API</h3>
              </div>
              <button
                type="button"
                onClick={() => setIsTestEmailOpen(false)}
                className="text-xs text-slate-400 hover:text-slate-700"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSendTestEmail} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Destinataire (votre adresse email)</label>
                <input
                  type="email"
                  required
                  placeholder="votre-email@gmail.com"
                  value={testToEmail}
                  onChange={e => setTestToEmail(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Objet de l&apos;email</label>
                <input
                  type="text"
                  required
                  value={testSubject}
                  onChange={e => setTestSubject(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Corps du message</label>
                <textarea
                  rows={6}
                  required
                  value={testBody}
                  onChange={e => setTestBody(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsTestEmailOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  disabled={isSendingTestEmail}
                  className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold flex items-center gap-2 disabled:opacity-50"
                >
                  {isSendingTestEmail ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Envoi en cours...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      <span>Envoyer l&apos;email maintenant</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: DRIVE BROWSER */}
      {isDriveBrowserOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white w-full max-w-2xl rounded-3xl p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <HardDrive className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-bold text-slate-900">Explorateur Google Drive</h3>
              </div>
              <button
                type="button"
                onClick={() => setIsDriveBrowserOpen(false)}
                className="text-xs text-slate-400 hover:text-slate-700"
              >
                ✕
              </button>
            </div>

            {isLoadingDrive ? (
              <div className="py-12 flex flex-col items-center justify-center text-xs text-slate-400 gap-2">
                <Loader2 className="w-6 h-6 animate-spin text-emerald-600" />
                <span>Chargement de vos fichiers Google Drive...</span>
              </div>
            ) : driveFiles.length === 0 ? (
              <div className="py-8 text-center text-xs text-slate-500">
                Aucun fichier trouvé sur votre Drive.
              </div>
            ) : (
              <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
                {driveFiles.map(file => (
                  <div key={file.id} className="p-3 bg-slate-50 hover:bg-slate-100/80 rounded-xl border border-slate-200 flex items-center justify-between transition-colors">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-8 h-8 rounded-lg bg-white border border-slate-200 text-emerald-600 flex items-center justify-center shrink-0">
                        <FileText className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-slate-900 truncate">{file.name}</div>
                        <div className="text-[10px] text-slate-400">
                          {file.size ? `${(Number(file.size) / (1024 * 1024)).toFixed(1)} MB • ` : ''}
                          Modifié le {file.modifiedTime ? new Date(file.modifiedTime).toLocaleDateString('fr-FR') : ''}
                        </div>
                      </div>
                    </div>
                    {file.webViewLink && (
                      <a
                        href={file.webViewLink}
                        target="_blank"
                        rel="noreferrer"
                        className="px-3 py-1 bg-white border border-slate-200 hover:border-indigo-400 text-indigo-600 rounded-lg text-xs font-semibold flex items-center gap-1 shrink-0 shadow-2xs"
                      >
                        <span>Ouvrir</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                ))}
              </div>
            )}

            <div className="flex justify-end pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setIsDriveBrowserOpen(false)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: TEST CALENDAR EVENT */}
      {isTestEventOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white w-full max-w-lg rounded-3xl p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                  <Video className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-bold text-slate-900">Planifier un RDV Google Calendar + Meet</h3>
              </div>
              <button
                type="button"
                onClick={() => setIsTestEventOpen(false)}
                className="text-xs text-slate-400 hover:text-slate-700"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateTestAppointment} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Titre de la session</label>
                <input
                  type="text"
                  required
                  value={testEventTitle}
                  onChange={e => setTestEventTitle(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Email du participant</label>
                <input
                  type="email"
                  required
                  placeholder="participant@gmail.com"
                  value={testEventEmail}
                  onChange={e => setTestEventEmail(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Date</label>
                  <input
                    type="date"
                    required
                    value={testEventDate}
                    onChange={e => setTestEventDate(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Heure</label>
                  <input
                    type="time"
                    required
                    value={testEventTime}
                    onChange={e => setTestEventTime(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsTestEventOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  disabled={isCreatingEvent}
                  className="px-5 py-2.5 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-bold flex items-center gap-2 disabled:opacity-50"
                >
                  {isCreatingEvent ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Création Google Agenda...</span>
                    </>
                  ) : (
                    <>
                      <Video className="w-3.5 h-3.5" />
                      <span>Créer l&apos;événement + Meet</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
