'use client';

import React, { useState } from 'react';
import { DashboardLayout } from '@/components/navigation/DashboardLayout';
import { useFunnel } from '@/lib/store';
import { isSupabaseConfigured, supabaseService } from '@/lib/supabase';
import { GoogleWorkspaceIntegrations } from '@/components/settings/GoogleWorkspaceIntegrations';
import { 
  Settings, 
  CreditCard, 
  Globe, 
  ShieldCheck, 
  User, 
  Smartphone, 
  Key, 
  Check, 
  Copy, 
  Save, 
  Sparkles,
  ToggleLeft,
  ToggleRight,
  ExternalLink,
  MessageSquare,
  Database,
  RefreshCw,
  Server,
  Layers,
  CheckCircle2,
  AlertCircle,
  Puzzle
} from 'lucide-react';

interface ProfileFormProps {
  user: any;
  updateUser: (data: any) => void;
  showToast: (toast: any) => void;
}

function ProfileSettingsForm({ user, updateUser, showToast }: ProfileFormProps) {
  const [profile, setProfile] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    company: user?.company || 'Mon Entreprise',
    country: 'Côte d\'Ivoire (Abidjan)',
    defaultCurrency: 'FCFA'
  });

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateUser({
      name: profile.name,
      email: profile.email,
      phone: profile.phone,
      company: profile.company
    });
    showToast({
      type: 'success',
      title: 'Profil mis à jour ! 👤',
      message: 'Vos informations personnelles ont été enregistrées.'
    });
  };

  return (
    <form key={user?.email || 'profile-form'} onSubmit={handleSaveProfile} className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-4 max-w-2xl text-xs">
      <h3 className="font-bold text-base text-slate-900 mb-3">Informations de Facturation & Compte</h3>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block font-bold text-slate-700 mb-1">Nom & Prénom</label>
          <input
            type="text"
            value={profile.name}
            onChange={e => setProfile({ ...profile, name: e.target.value })}
            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
          />
        </div>
        <div>
          <label className="block font-bold text-slate-700 mb-1">Nom de l&apos;Entreprise</label>
          <input
            type="text"
            value={profile.company}
            onChange={e => setProfile({ ...profile, company: e.target.value })}
            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block font-bold text-slate-700 mb-1">E-mail</label>
          <input
            type="email"
            value={profile.email}
            onChange={e => setProfile({ ...profile, email: e.target.value })}
            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
          />
        </div>
        <div>
          <label className="block font-bold text-slate-700 mb-1">Téléphone WhatsApp</label>
          <input
            type="tel"
            value={profile.phone}
            onChange={e => setProfile({ ...profile, phone: e.target.value })}
            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block font-bold text-slate-700 mb-1">Pays / Siège</label>
          <input
            type="text"
            value={profile.country}
            onChange={e => setProfile({ ...profile, country: e.target.value })}
            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
          />
        </div>
        <div>
          <label className="block font-bold text-slate-700 mb-1">Devise Principale</label>
          <select
            value={profile.defaultCurrency}
            onChange={e => setProfile({ ...profile, defaultCurrency: e.target.value })}
            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-bold"
          >
            <option value="FCFA">FCFA (Franc CFA XOF / XAF)</option>
            <option value="EUR">EUR (€)</option>
            <option value="USD">USD ($)</option>
          </select>
        </div>
      </div>

      <div className="pt-3 flex justify-end">
        <button
          type="submit"
          className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow-md transition-all cursor-pointer"
        >
          Mettre à jour le profil
        </button>
      </div>
    </form>
  );
}

export default function SettingsPage() {
  const { user, updateUser, showToast, funnels } = useFunnel();

  const [activeTab, setActiveTab] = useState<'integrations' | 'payments' | 'database' | 'profile' | 'domains' | 'notifications'>('integrations');
  const [isTestingConnection, setIsTestingConnection] = useState(false);
  const [dbStatus, setDbStatus] = useState<'idle' | 'connected' | 'demo'>(isSupabaseConfigured() ? 'connected' : 'demo');

  // Gateways states
  const [gateways, setGateways] = useState({
    chariow: { enabled: true, apiKey: 'ch_live_9482910394821039', webhook: 'https://api.funnelboost.app/v1/webhooks/chariow' },
    wave: { enabled: true, merchantId: 'WAVE_CI_849204', apiKey: 'wave_sec_7482910482' },
    orangeMoney: { enabled: true, merchantKey: 'OM_CI_PRO_748392', token: 'om_token_94829103' },
    mtnMoMo: { enabled: true, apiUser: 'mtn_user_948201', primaryKey: 'momo_pk_74829102' },
    stripe: { enabled: false, pubKey: 'pk_live_51M...', secKey: 'sk_live_51M...' },
    paypal: { enabled: false, clientId: 'client_id_...', secret: 'sec_...' }
  });

  const handleSavePayments = (e: React.FormEvent) => {
    e.preventDefault();
    showToast({
      type: 'success',
      title: 'Paramètres de paiement sauvegardés ! 💳',
      message: 'Vos clés d\'API et passerelles Mobile Money sont à jour.'
    });
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
          <h1 className="text-2xl font-extrabold text-slate-950 tracking-tight">
            Paramètres de la Plateforme
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Configurez vos passerelles de paiement Mobile Money, vos domaines et vos préférences.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-slate-200 gap-6 text-xs font-bold overflow-x-auto pb-0.5">
          {[
            { id: 'integrations', label: 'Intégrations Google Workspace (Gmail, Drive, Calendar)', icon: Puzzle },
            { id: 'payments', label: 'Passerelles de Paiement (Mobile Money)', icon: CreditCard },
            { id: 'database', label: 'Base de Données & Supabase', icon: Database },
            { id: 'profile', label: 'Profil & Entreprise', icon: User },
            { id: 'domains', label: 'Domaines Personnalisés', icon: Globe },
            { id: 'notifications', label: 'Alertes & WhatsApp Webhooks', icon: MessageSquare }
          ].map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`pb-3 transition-colors flex items-center gap-2 whitespace-nowrap cursor-pointer ${
                  activeTab === tab.id
                    ? 'border-b-2 border-indigo-600 text-indigo-600'
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab 0: Integrations Google Workspace */}
        {activeTab === 'integrations' && (
          <GoogleWorkspaceIntegrations />
        )}

        {/* Tab 1: Payments & Gateways */}
        {activeTab === 'payments' && (
          <form onSubmit={handleSavePayments} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Chariow Box */}
              <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center font-bold">
                      CH
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-slate-900">Passerelle Chariow</h4>
                      <p className="text-[11px] text-slate-500">Paiement 1-clic Afrique</p>
                    </div>
                  </div>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={gateways.chariow.enabled}
                      onChange={e => setGateways({
                        ...gateways,
                        chariow: { ...gateways.chariow, enabled: e.target.checked }
                      })}
                      className="w-4 h-4 text-indigo-600 rounded"
                    />
                    <span className="text-xs font-bold text-slate-700">Activé</span>
                  </label>
                </div>

                <div className="space-y-3 text-xs">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Clé API Secrète (Live Secret Key)</label>
                    <input
                      type="password"
                      value={gateways.chariow.apiKey}
                      onChange={e => setGateways({
                        ...gateways,
                        chariow: { ...gateways.chariow, apiKey: e.target.value }
                      })}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-mono text-[11px]"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Webhook URL</label>
                    <input
                      type="text"
                      readOnly
                      value={gateways.chariow.webhook}
                      className="w-full px-3 py-2 bg-slate-100 border border-slate-200 rounded-xl font-mono text-[11px] text-slate-600"
                    />
                  </div>
                </div>
              </div>

              {/* Wave Box */}
              <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-cyan-50 text-cyan-700 flex items-center justify-center font-bold">
                      WV
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-slate-900">Wave Direct (CI & SN)</h4>
                      <p className="text-[11px] text-slate-500">QR Code & Push Paiement Mobile</p>
                    </div>
                  </div>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={gateways.wave.enabled}
                      onChange={e => setGateways({
                        ...gateways,
                        wave: { ...gateways.wave, enabled: e.target.checked }
                      })}
                      className="w-4 h-4 text-cyan-600 rounded"
                    />
                    <span className="text-xs font-bold text-slate-700">Activé</span>
                  </label>
                </div>

                <div className="space-y-3 text-xs">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Merchant ID</label>
                    <input
                      type="text"
                      value={gateways.wave.merchantId}
                      onChange={e => setGateways({
                        ...gateways,
                        wave: { ...gateways.wave, merchantId: e.target.value }
                      })}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-mono text-[11px]"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Clé Secrète API</label>
                    <input
                      type="password"
                      value={gateways.wave.apiKey}
                      onChange={e => setGateways({
                        ...gateways,
                        wave: { ...gateways.wave, apiKey: e.target.value }
                      })}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-mono text-[11px]"
                    />
                  </div>
                </div>
              </div>

              {/* Orange Money */}
              <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-orange-50 text-orange-700 flex items-center justify-center font-bold">
                      OM
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-slate-900">Orange Money OM</h4>
                      <p className="text-[11px] text-slate-500">Web Payment & OTP</p>
                    </div>
                  </div>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={gateways.orangeMoney.enabled}
                      onChange={e => setGateways({
                        ...gateways,
                        orangeMoney: { ...gateways.orangeMoney, enabled: e.target.checked }
                      })}
                      className="w-4 h-4 text-orange-600 rounded"
                    />
                    <span className="text-xs font-bold text-slate-700">Activé</span>
                  </label>
                </div>

                <div className="space-y-3 text-xs">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Merchant Key</label>
                    <input
                      type="text"
                      value={gateways.orangeMoney.merchantKey}
                      onChange={e => setGateways({
                        ...gateways,
                        orangeMoney: { ...gateways.orangeMoney, merchantKey: e.target.value }
                      })}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-mono text-[11px]"
                    />
                  </div>
                </div>
              </div>

              {/* MTN MoMo */}
              <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-yellow-50 text-yellow-800 flex items-center justify-center font-bold">
                      MTN
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-slate-900">MTN Mobile Money</h4>
                      <p className="text-[11px] text-slate-500">API MoMo Collections</p>
                    </div>
                  </div>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={gateways.mtnMoMo.enabled}
                      onChange={e => setGateways({
                        ...gateways,
                        mtnMoMo: { ...gateways.mtnMoMo, enabled: e.target.checked }
                      })}
                      className="w-4 h-4 text-yellow-600 rounded"
                    />
                    <span className="text-xs font-bold text-slate-700">Activé</span>
                  </label>
                </div>

                <div className="space-y-3 text-xs">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Primary Subscription Key</label>
                    <input
                      type="password"
                      value={gateways.mtnMoMo.primaryKey}
                      onChange={e => setGateways({
                        ...gateways,
                        mtnMoMo: { ...gateways.mtnMoMo, primaryKey: e.target.value }
                      })}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-mono text-[11px]"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow-md shadow-indigo-600/20 flex items-center gap-2 transition-all"
              >
                <Save className="w-4 h-4" />
                <span>Enregistrer les Passerelles</span>
              </button>
            </div>
          </form>
        )}

        {/* Tab 2: Profile */}
        {activeTab === 'profile' && (
          <ProfileSettingsForm user={user} updateUser={updateUser} showToast={showToast} />
        )}

        {/* Tab 3: Domains */}
        {activeTab === 'domains' && (
          <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-4 max-w-2xl text-xs">
            <h3 className="font-bold text-base text-slate-900">Gestion des Domaines</h3>
            <p className="text-slate-500">
              Connectez votre nom de domaine pour que vos clients voient votre propre marque sur la barre d&apos;adresse.
            </p>

            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
              <div className="flex justify-between font-bold text-slate-800">
                <span>tunnel.monsite.com</span>
                <span className="text-emerald-600 flex items-center gap-1 font-bold">
                  <Check className="w-3.5 h-3.5" /> SSL Actif & Connecté
                </span>
              </div>
              <p className="text-[11px] text-slate-500">
                Enregistrement DNS CNAME pointé vers <code className="font-mono text-indigo-600">cname.funnelboost.app</code>
              </p>
            </div>
          </div>
        )}

        {/* Tab 2: Database & Supabase */}
        {activeTab === 'database' && (
          <div className="space-y-6 max-w-4xl">
            {/* Connection Status Card */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-bold ${
                    isSupabaseConfigured() ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'
                  }`}>
                    <Database className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-base text-slate-900">Connexion Supabase PostgreSQL</h3>
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        isSupabaseConfigured() 
                          ? 'bg-emerald-100 text-emerald-700' 
                          : 'bg-amber-100 text-amber-700'
                      }`}>
                        {isSupabaseConfigured() ? 'Connecté (Cloud)' : 'Mode Démo & Persistance Locale'}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {isSupabaseConfigured()
                        ? 'Vos données (tunnels, étapes, contacts, commandes) sont synchronisées en direct avec votre base PostgreSQL Supabase.'
                        : 'L\'application fonctionne en mode instantané avec sauvegarde locale. Ajoutez vos clés Supabase dans les variables d\'environnement pour activer la synchronisation Cloud.'}
                    </p>
                  </div>
                </div>

                <button
                  onClick={async () => {
                    setIsTestingConnection(true);
                    try {
                      if (isSupabaseConfigured()) {
                        const result = await supabaseService.fetchFunnels();
                        showToast({
                          type: 'success',
                          title: 'Connexion Supabase opérationnelle !',
                          message: `${result?.length || 0} tunnels trouvés sur la base de données.`
                        });
                      } else {
                        showToast({
                          type: 'info',
                          title: 'Mode Démo actif',
                          message: 'Définissez NEXT_PUBLIC_SUPABASE_URL et NEXT_PUBLIC_SUPABASE_ANON_KEY pour lier votre projet.'
                        });
                      }
                    } catch (e) {
                      showToast({
                        type: 'error',
                        title: 'Erreur de test Supabase',
                        message: 'Impossible de joindre la base de données.'
                      });
                    } finally {
                      setIsTestingConnection(false);
                    }
                  }}
                  disabled={isTestingConnection}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-bold flex items-center gap-2 shrink-0 transition-colors"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isTestingConnection ? 'animate-spin' : ''}`} />
                  <span>{isTestingConnection ? 'Vérification...' : 'Tester la connexion'}</span>
                </button>
              </div>

              {/* Sync All Button */}
              {isSupabaseConfigured() && (
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                  <div className="text-xs text-slate-500">
                    Synchroniser manuellement l&apos;ensemble des données locales avec votre base Supabase.
                  </div>
                  <button
                    onClick={async () => {
                      try {
                        for (const f of funnels) {
                          await supabaseService.saveFunnel(f);
                        }
                        showToast({
                          type: 'success',
                          title: 'Synchronisation terminée !',
                          message: `${funnels.length} tunnels ont été sauvegardés sur Supabase.`
                        });
                      } catch (e) {
                        showToast({
                          type: 'error',
                          title: 'Échec de synchronisation'
                        });
                      }
                    }}
                    className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-bold transition-colors"
                  >
                    Synchroniser mes {funnels.length} tunnels
                  </button>
                </div>
              )}
            </div>

            {/* Tables Status Grid */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-4">
              <h4 className="font-bold text-sm text-slate-900 flex items-center gap-2">
                <Layers className="w-4 h-4 text-indigo-600" />
                <span>Schéma des Tables Supabase</span>
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {[
                  { name: 'profiles', desc: 'Comptes utilisateurs & plans SaaS', status: 'Active' },
                  { name: 'funnels', desc: 'Tunnels de vente & métriques globales', status: 'Active' },
                  { name: 'funnel_steps', desc: 'Pages, blocs & configuration canvas', status: 'Active' },
                  { name: 'products', desc: 'Catalogue de produits & prix', status: 'Active' },
                  { name: 'contacts', desc: 'Leads & prospects capturés', status: 'Active' },
                  { name: 'orders', desc: 'Commandes, Mobile Money & transactions', status: 'Active' },
                  { name: 'notifications', desc: 'Alertes ventes & webhooks', status: 'Active' }
                ].map(table => (
                  <div key={table.name} className="p-3 bg-slate-50/80 rounded-xl border border-slate-200/60 flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-mono font-bold text-xs text-slate-900">{table.name}</div>
                      <div className="text-[11px] text-slate-500 leading-tight mt-0.5">{table.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Config Guide Box */}
            <div className="bg-slate-900 text-slate-100 p-6 rounded-3xl space-y-3">
              <div className="flex items-center gap-2 text-indigo-400 font-bold text-xs uppercase tracking-wider">
                <Server className="w-4 h-4" />
                <span>Configuration des Variables d&apos;Environnement</span>
              </div>
              <p className="text-xs text-slate-300">
                Pour lier votre propre instance Supabase hébergée, ajoutez ces deux variables dans votre fichier <code className="text-emerald-400 font-mono">.env</code> ou dans les paramètres du projet :
              </p>
              <div className="bg-slate-950 p-3.5 rounded-xl font-mono text-[11px] text-slate-200 space-y-1.5 overflow-x-auto border border-slate-800">
                <p><span className="text-indigo-400">NEXT_PUBLIC_SUPABASE_URL</span>=https://xyzcompany.supabase.co</p>
                <p><span className="text-indigo-400">NEXT_PUBLIC_SUPABASE_ANON_KEY</span>=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...</p>
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: Notifications */}
        {activeTab === 'notifications' && (
          <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-4 max-w-2xl text-xs">
            <h3 className="font-bold text-base text-slate-900">Alertes WhatsApp & E-mail</h3>
            <p className="text-slate-500">
              Recevez une notification instantanée sur WhatsApp dès qu&apos;une vente ou un lead est enregistré sur un tunnel.
            </p>

            <div className="space-y-3 pt-2">
              <label className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-200 cursor-pointer">
                <div>
                  <span className="font-bold text-slate-800">Alerte Vente Immédiate (WhatsApp)</span>
                  <p className="text-[11px] text-slate-400">Envoi d&apos;un message avec le prénom et le montant</p>
                </div>
                <input type="checkbox" defaultChecked className="w-4 h-4 text-indigo-600 rounded" />
              </label>

              <label className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-200 cursor-pointer">
                <div>
                  <span className="font-bold text-slate-800">Rapport Quotidien de Synthèse</span>
                  <p className="text-[11px] text-slate-400">Résumé chaque soir à 20h00 avec le CA total de la journée</p>
                </div>
                <input type="checkbox" defaultChecked className="w-4 h-4 text-indigo-600 rounded" />
              </label>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
