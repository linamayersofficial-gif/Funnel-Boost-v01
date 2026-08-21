'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useFunnel } from '@/lib/store';
import {
  Menu,
  Search,
  Bell,
  Plus,
  Check,
  CheckCheck,
  Sparkles,
  ExternalLink,
  ChevronDown,
  ShoppingBag,
  Users,
  GitFork,
  ArrowRight
} from 'lucide-react';
import { CurrencyType } from '@/types/funnel';
import { CreateFunnelModal } from '@/components/modals/CreateFunnelModal';

interface HeaderProps {
  onOpenMobileMenu?: () => void;
  title?: string;
  subtitle?: string;
  showCreateButton?: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenMobileMenu,
  title,
  subtitle,
  showCreateButton = true
}) => {
  const router = useRouter();
  const {
    user,
    notifications,
    markNotificationAsRead,
    markAllNotificationsAsRead,
    currentCurrency,
    setCurrentCurrency,
    funnels,
    contacts
  } = useFunnel();

  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const unreadCount = notifications.filter(n => !n.read).length;

  // Global search filtering
  const matchingFunnels = searchQuery.trim()
    ? funnels.filter(f => f.name.toLowerCase().includes(searchQuery.toLowerCase()))
    : [];

  const matchingContacts = searchQuery.trim()
    ? contacts.filter(c => c.name.toLowerCase().includes(searchQuery.toLowerCase()) || c.email.toLowerCase().includes(searchQuery.toLowerCase()))
    : [];

  return (
    <>
      <header id="dashboard-header" className="sticky top-0 z-30 h-14 bg-white border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between gap-4 shrink-0">
        {/* Left Side: Mobile Menu Button & Page Title */}
        <div className="flex items-center gap-3">
          {onOpenMobileMenu && (
            <button
              onClick={onOpenMobileMenu}
              className="lg:hidden p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors"
              aria-label="Ouvrir le menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          )}
          {title && (
            <div>
              <h1 className="text-sm sm:text-base font-bold text-slate-900 leading-tight">{title}</h1>
              {subtitle && <p className="text-[11px] text-slate-500 hidden sm:block">{subtitle}</p>}
            </div>
          )}
        </div>

        {/* Center: Search Bar */}
        <div className="relative flex-1 max-w-md hidden md:block">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Rechercher un tunnel, un contact, une vente..."
              value={searchQuery}
              onChange={e => {
                setSearchQuery(e.target.value);
                setIsSearchOpen(true);
              }}
              onFocus={() => setIsSearchOpen(true)}
              className="w-full pl-9 pr-4 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-slate-800 placeholder:text-slate-400"
            />
          </div>

          {/* Quick Search Results Dropdown */}
          {isSearchOpen && searchQuery.trim().length > 0 && (
            <>
              <div
                className="fixed inset-0 z-20"
                onClick={() => setIsSearchOpen(false)}
              />
              <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-xl shadow-xl border border-slate-200 p-2 z-30 max-h-80 overflow-y-auto">
                <div className="p-2 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  Résultats pour &quot;{searchQuery}&quot;
                </div>

                {matchingFunnels.length > 0 && (
                  <div className="mb-2">
                    <div className="text-xs font-semibold text-slate-500 px-2 py-1 flex items-center gap-1.5">
                      <GitFork className="w-3.5 h-3.5" /> Tunnels ({matchingFunnels.length})
                    </div>
                    {matchingFunnels.map(f => (
                      <button
                        key={f.id}
                        onClick={() => {
                          setIsSearchOpen(false);
                          setSearchQuery('');
                          router.push(`/funnels/${f.id}`);
                        }}
                        className="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-50 text-xs flex items-center justify-between group"
                      >
                        <span className="font-medium text-slate-800 group-hover:text-indigo-600 truncate">{f.name}</span>
                        <span className="text-[10px] text-slate-400">{f.steps.length} étapes</span>
                      </button>
                    ))}
                  </div>
                )}

                {matchingContacts.length > 0 && (
                  <div>
                    <div className="text-xs font-semibold text-slate-500 px-2 py-1 flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5" /> Contacts ({matchingContacts.length})
                    </div>
                    {matchingContacts.map(c => (
                      <button
                        key={c.id}
                        onClick={() => {
                          setIsSearchOpen(false);
                          setSearchQuery('');
                          router.push('/contacts');
                        }}
                        className="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-50 text-xs flex items-center justify-between group"
                      >
                        <div>
                          <p className="font-medium text-slate-800 group-hover:text-indigo-600">{c.name}</p>
                          <p className="text-[10px] text-slate-400">{c.email}</p>
                        </div>
                        <span className="text-[10px] bg-emerald-50 text-emerald-700 px-1.5 py-0.5 rounded font-medium">
                          {c.phone}
                        </span>
                      </button>
                    ))}
                  </div>
                )}

                {matchingFunnels.length === 0 && matchingContacts.length === 0 && (
                  <div className="py-6 text-center text-xs text-slate-400">
                    Aucun résultat trouvé pour cette recherche.
                  </div>
                )}
              </div>
            </>
          )}
        </div>

        {/* Right Side: Currency Selector, Notifications, Action Button, Profile */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* Currency Toggle */}
          <div className="flex items-center bg-slate-100 p-0.5 rounded-md border border-slate-200 text-xs font-semibold">
            {(['FCFA', 'EUR', 'USD'] as CurrencyType[]).map(curr => (
              <button
                key={curr}
                onClick={() => setCurrentCurrency(curr)}
                className={`px-2 py-1 rounded text-[11px] font-semibold transition-all ${
                  currentCurrency === curr
                    ? 'bg-white text-indigo-700 shadow-xs font-bold border border-slate-200'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                {curr}
              </button>
            ))}
          </div>

          {/* Notifications Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsNotifOpen(!isNotifOpen)}
              className="relative p-1.5 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
              aria-label="Notifications"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 w-3.5 h-3.5 bg-rose-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center ring-2 ring-white">
                  {unreadCount}
                </span>
              )}
            </button>

            {isNotifOpen && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setIsNotifOpen(false)}
                />
                <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-xl shadow-xl border border-slate-200 p-3 z-50 animate-in fade-in zoom-in-95 duration-150">
                  <div className="flex items-center justify-between px-2 pb-2.5 border-b border-slate-100">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-xs uppercase tracking-wider text-slate-900">Notifications</span>
                      {unreadCount > 0 && (
                        <span className="text-[10px] bg-indigo-50 text-indigo-600 font-bold px-2 py-0.5 rounded-full">
                          {unreadCount} non lues
                        </span>
                      )}
                    </div>
                    {unreadCount > 0 && (
                      <button
                        onClick={markAllNotificationsAsRead}
                        className="text-xs text-indigo-600 hover:text-indigo-800 font-medium flex items-center gap-1"
                      >
                        <CheckCheck className="w-3.5 h-3.5" /> Tout marquer comme lu
                      </button>
                    )}
                  </div>

                  <div className="divide-y divide-slate-100 max-h-80 overflow-y-auto my-1">
                    {notifications.length === 0 ? (
                      <p className="py-6 text-center text-xs text-slate-400">Aucune notification.</p>
                    ) : (
                      notifications.map(notif => (
                        <div
                          key={notif.id}
                          onClick={() => markNotificationAsRead(notif.id)}
                          className={`p-2.5 rounded-lg transition-colors cursor-pointer text-left ${
                            notif.read ? 'bg-white hover:bg-slate-50' : 'bg-indigo-50/50 hover:bg-indigo-50/80'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <h5 className={`text-xs font-semibold ${notif.read ? 'text-slate-800' : 'text-indigo-950 font-bold'}`}>
                              {notif.title}
                            </h5>
                            <span className="text-[10px] text-slate-400 shrink-0">{notif.timestamp}</span>
                          </div>
                          <p className="text-xs text-slate-600 mt-1 leading-relaxed">{notif.message}</p>
                        </div>
                      ))
                    )}
                  </div>

                  <div className="pt-2 border-t border-slate-100 text-center">
                    <Link
                      href="/sales"
                      onClick={() => setIsNotifOpen(false)}
                      className="text-xs text-indigo-600 hover:text-indigo-800 font-semibold flex items-center justify-center gap-1"
                    >
                      Voir toutes les ventes récentes <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Primary Action Button: + Créer un tunnel */}
          {showCreateButton && (
            <button
              onClick={() => setIsCreateModalOpen(true)}
              className="flex items-center gap-1.5 px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 active:scale-98 text-white text-xs font-semibold rounded-md shadow-xs transition-all"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">Créer un tunnel</span>
              <span className="sm:hidden">Tunnel</span>
            </button>
          )}

          {/* User Mini Avatar */}
          <Link
            href="/settings"
            className="flex items-center gap-2 p-0.5 rounded-full hover:ring-2 hover:ring-indigo-500/20 transition-all ml-1"
            title={user?.name || 'Mon Profil'}
          >
            <div className="w-7 h-7 rounded-full bg-slate-200 overflow-hidden border border-slate-300 flex items-center justify-center">
              {user?.avatar ? (
                <img
                  src={user.avatar}
                  alt={user?.name || 'Avatar'}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="w-full h-full bg-indigo-600 text-white text-xs font-bold flex items-center justify-center">
                  {(user?.name || 'U').charAt(0).toUpperCase()}
                </div>
              )}
            </div>
          </Link>
        </div>
      </header>

      {/* Funnel Creation Modal */}
      <CreateFunnelModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
      />
    </>
  );
};
