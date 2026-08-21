'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { useFunnel } from '@/lib/store';
import {
  LayoutDashboard,
  GitFork,
  Users,
  CreditCard,
  Package,
  LayoutTemplate,
  BarChart3,
  Settings,
  HelpCircle,
  LogOut,
  Zap,
  Sparkles,
  ChevronRight,
  X,
  ExternalLink,
  ShieldCheck
} from 'lucide-react';
import { Modal } from '@/components/ui/Modal';

interface SidebarProps {
  isMobileOpen?: boolean;
  onCloseMobile?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isMobileOpen, onCloseMobile }) => {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useFunnel();
  const [showHelpModal, setShowHelpModal] = useState(false);

  const navItems = [
    { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { label: 'Mes tunnels', href: '/funnels', icon: GitFork, badge: 'Nouveau' },
    { label: 'Contacts & Leads', href: '/contacts', icon: Users },
    { label: 'Ventes & Commandes', href: '/sales', icon: CreditCard },
    { label: 'Produits', href: '/products', icon: Package },
    { label: 'Templates', href: '/templates', icon: LayoutTemplate },
    { label: 'Analytics', href: '/analytics', icon: BarChart3 },
    { label: 'Paramètres', href: '/settings', icon: Settings },
  ];

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isMobileOpen && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 bg-slate-900/50 z-40 lg:hidden backdrop-blur-xs"
        />
      )}

      <aside
        id="app-sidebar"
        className={`fixed top-0 bottom-0 left-0 z-40 w-64 bg-white text-slate-800 flex flex-col border-r border-slate-200 transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand Logo & Header */}
        <div className="h-14 flex items-center justify-between px-5 border-b border-slate-100">
          <Link href="/dashboard" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-lg overflow-hidden shadow-xs border border-indigo-100 flex items-center justify-center bg-slate-900 shrink-0">
              <Image
                src="/logo.png"
                alt="FunnelBoost Logo"
                width={32}
                height={32}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <span className="font-extrabold text-base tracking-tight text-slate-950">
                FunnelBoost
              </span>
            </div>
          </Link>
          {onCloseMobile && (
            <button
              onClick={onCloseMobile}
              className="lg:hidden text-slate-400 hover:text-slate-700 p-1 rounded-lg"
              aria-label="Fermer le menu"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Main Navigation */}
        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          <div className="px-3 pb-2 text-[10px] font-bold tracking-wider text-slate-400 uppercase">
            Menu Principal
          </div>
          {navItems.map(item => {
            const Icon = item.icon;
            const isActive = pathname === item.href || (item.href !== '/dashboard' && pathname.startsWith(item.href));

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onCloseMobile}
                className={`flex items-center justify-between px-3 py-2 rounded-lg text-xs font-semibold transition-all group ${
                  isActive
                    ? 'bg-indigo-50 text-indigo-700 font-bold border border-indigo-100'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon className={`w-4 h-4 transition-colors ${isActive ? 'text-indigo-600' : 'text-slate-400 group-hover:text-slate-600'}`} />
                  <span>{item.label}</span>
                </div>
                {item.badge && !isActive && (
                  <span className="text-[9px] bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded font-bold border border-slate-200">
                    {item.badge}
                  </span>
                )}
                {isActive && (
                  <ChevronRight className="w-3.5 h-3.5 text-indigo-400" />
                )}
              </Link>
            );
          })}
        </div>

        {/* Bottom Section: Help, Profile & Logout */}
        <div className="p-3 border-t border-slate-100 space-y-1 bg-white">
          <button
            onClick={() => setShowHelpModal(true)}
            className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-50 rounded-lg transition-colors text-left"
          >
            <HelpCircle className="w-4 h-4 text-slate-400" />
            <span>Centre d&apos;aide &amp; Doc</span>
          </button>

          <div className="pt-1 flex items-center justify-between px-2 py-1.5 rounded-lg hover:bg-slate-50 transition-colors">
            <Link href="/settings" className="flex items-center gap-2.5 min-w-0 flex-1">
              {user?.avatar ? (
                <img
                  src={user.avatar}
                  alt={user.name || 'Utilisateur'}
                  className="w-8 h-8 rounded-full object-cover border border-slate-200"
                />
              ) : (
                <div className="w-8 h-8 rounded-full bg-indigo-600 text-white text-xs font-bold flex items-center justify-center shrink-0 border border-indigo-300">
                  {(user?.name || 'U').charAt(0).toUpperCase()}
                </div>
              )}
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold text-slate-900 truncate">{user?.name || 'Mon Compte'}</p>
                <p className="text-[10px] text-slate-400 truncate">{user?.email || 'Connecté'}</p>
              </div>
            </Link>
            <button
              onClick={handleLogout}
              className="text-slate-400 hover:text-rose-600 p-1.5 rounded-lg hover:bg-slate-100 transition-colors"
              title="Se déconnecter"
              aria-label="Se déconnecter"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Help Modal */}
      <Modal
        isOpen={showHelpModal}
        onClose={() => setShowHelpModal(false)}
        title="Centre d'aide Funnel Boost"
        subtitle="Guides et conseils pour maximiser vos conversions de vente"
      >
        <div className="space-y-4 text-sm text-slate-600">
          <div className="p-4 rounded-xl bg-indigo-50 border border-indigo-100 flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
            <div>
              <h4 className="font-semibold text-slate-900">Bienvenue sur le MVP de Funnel Boost</h4>
              <p className="text-xs text-slate-600 mt-1">
                Construisez vos tunnels étape par étape : Capture (Opt-in) ➔ Page de Vente ➔ Checkout Mobile Money (Wave, Orange Money, Chariow) ➔ Upsell 1-Click ➔ Page de Remerciement.
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <h5 className="font-semibold text-slate-900">Ressources recommandées :</h5>
            <ul className="space-y-2 text-xs">
              <li className="p-3 bg-slate-50 hover:bg-slate-100 rounded-lg border border-slate-200 transition-colors flex items-center justify-between cursor-pointer">
                <span>📘 Guide : Configurer Chariow &amp; Mobile Money pour l&apos;Afrique francophone</span>
                <ExternalLink className="w-4 h-4 text-slate-400" />
              </li>
              <li className="p-3 bg-slate-50 hover:bg-slate-100 rounded-lg border border-slate-200 transition-colors flex items-center justify-between cursor-pointer">
                <span>🚀 Les 5 structures de copywriting AIDA & PAS qui convertissent à +20%</span>
                <ExternalLink className="w-4 h-4 text-slate-400" />
              </li>
              <li className="p-3 bg-slate-50 hover:bg-slate-100 rounded-lg border border-slate-200 transition-colors flex items-center justify-between cursor-pointer">
                <span>💬 Assistance WhatsApp Direct : +225 07 00 11 22 33</span>
                <ExternalLink className="w-4 h-4 text-slate-400" />
              </li>
            </ul>
          </div>
          <div className="pt-2 text-right">
            <button
              onClick={() => setShowHelpModal(false)}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-xl text-xs transition-colors"
            >
              Compris, fermer
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
};
