'use client';

import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { 
  Funnel, 
  FunnelStep, 
  Contact, 
  Product, 
  Order, 
  UserProfile, 
  NotificationItem, 
  PageBlock,
  CurrencyType,
  Template
} from '@/types/funnel';
import { 
  INITIAL_FUNNELS, 
  INITIAL_CONTACTS, 
  INITIAL_PRODUCTS, 
  INITIAL_ORDERS, 
  INITIAL_USER, 
  INITIAL_NOTIFICATIONS, 
  TEMPLATES_LIBRARY,
  createDefaultBlocksForStepType
} from './mockData';
import { supabaseService, isSupabaseConfigured } from './supabase';
import { initGoogleAuthListener, disconnectGoogleWorkspace } from './googleAuth';

interface Toast {
  id: string;
  type: 'success' | 'error' | 'info' | 'warning';
  title: string;
  message?: string;
}

interface PaymentGatewaysConfig {
  chariow: { enabled: boolean; apiKey: string };
  wave: { enabled: boolean; merchantId: string };
  orangeMoney: { enabled: boolean; merchantKey: string };
  mtnMomo: { enabled: boolean; subscriptionKey: string };
  stripe: { enabled: boolean; publishableKey: string };
  paypal: { enabled: boolean; clientId: string };
}

interface FunnelContextType {
  // User & Auth
  user: UserProfile | null;
  isAuthenticated: boolean;
  login: (email: string, password?: string) => Promise<boolean>;
  signup: (userData: { firstName: string; lastName: string; email: string; password?: string }) => Promise<boolean>;
  loginWithGoogle: (firebaseUser: any) => void;
  logout: () => void;
  updateUser: (data: Partial<UserProfile>) => void;

  // Stats
  stats: {
    totalRevenue: number;
    conversionRate: number;
    activeFunnels: number;
    totalFunnels: number;
    totalContacts: number;
    totalVisitors: number;
    totalOrders: number;
  };

  // Funnels
  funnels: Funnel[];
  activeFunnel: Funnel | null;
  setActiveFunnel: (funnel: Funnel | null) => void;
  getFunnelById: (id: string) => Funnel | undefined;
  createFunnel: (data: { name: string; objective?: Funnel['objective']; templateId?: string; currency?: CurrencyType; description?: string; slug?: string; status?: 'draft' | 'published'; steps?: FunnelStep[] }) => Funnel;
  updateFunnel: (id: string, data: Partial<Funnel>) => void;
  deleteFunnel: (id: string) => void;
  duplicateFunnel: (id: string) => Funnel;
  publishFunnel: (id: string, published: boolean) => void;

  // Funnel Steps
  addStepToFunnel: (funnelId: string, stepData: { name: string; type: FunnelStep['type']; slug?: string }) => FunnelStep;
  updateStep: (funnelId: string, stepId: string, data: Partial<FunnelStep>) => void;
  deleteStep: (funnelId: string, stepId: string) => void;
  deleteStepFromFunnel: (funnelId: string, stepId: string) => void;
  duplicateStep: (funnelId: string, stepId: string) => FunnelStep;
  duplicateStepInFunnel: (funnelId: string, stepId: string) => FunnelStep;
  reorderSteps: (funnelId: string, sourceIndex: number, destinationIndex: number) => void;
  moveStep: (funnelId: string, stepId: string, direction: 'up' | 'down') => void;
  updateStepBlocks: (funnelId: string, stepId: string, blocks: PageBlock[]) => void;

  // Contacts
  contacts: Contact[];
  addContact: (contact: Partial<Contact> & { name: string; email: string; phone: string; funnelName?: string; stepName?: string }) => Contact;
  deleteContact: (id: string) => void;

  // Products
  products: Product[];
  addProduct: (product: Omit<Product, 'id' | 'salesCount' | 'revenue'>) => Product;
  updateProduct: (id: string, data: Partial<Product>) => void;
  deleteProduct: (id: string) => void;

  // Orders
  orders: Order[];
  createOrder: (orderData: Omit<Order, 'id' | 'createdAt' | 'orderNumber'>) => Order;
  addOrder: (orderData: Partial<Order> & { customerName: string; customerEmail: string; customerPhone: string; product: string; amount: number; currency: CurrencyType; paymentMethod: any }) => Order;

  // Templates
  templates: Template[];
  createFunnelFromTemplate: (templateId: string, customName?: string) => Funnel;

  // Notifications
  notifications: NotificationItem[];
  markNotificationAsRead: (id: string) => void;
  markAllNotificationsAsRead: () => void;

  // Gateways
  paymentGateways: PaymentGatewaysConfig;
  updatePaymentGateway: (gateway: keyof PaymentGatewaysConfig, config: any) => void;

  // Currency
  currentCurrency: CurrencyType;
  setCurrentCurrency: (currency: CurrencyType) => void;

  // Modal controls
  isCreateFunnelModalOpen: boolean;
  openCreateFunnelModal: () => void;
  closeCreateFunnelModal: () => void;

  isAddStepModalOpen: boolean;
  targetFunnelIdForAddStep: string | null;
  openAddStepModal: (funnelId?: string) => void;
  closeAddStepModal: () => void;

  isAddContactModalOpen: boolean;
  openAddContactModal: () => void;
  closeAddContactModal: () => void;

  isNewProductModalOpen: boolean;
  openNewProductModal: () => void;
  closeNewProductModal: () => void;

  // Toasts
  toasts: Toast[];
  showToast: (toast: Omit<Toast, 'id'>) => void;
  dismissToast: (id: string) => void;
}

const FunnelContext = createContext<FunnelContextType | undefined>(undefined);

const STORAGE_KEYS = {
  FUNNELS: 'funnelboost_funnels_v2',
  CONTACTS: 'funnelboost_contacts_v2',
  PRODUCTS: 'funnelboost_products_v2',
  ORDERS: 'funnelboost_orders_v2',
  USER: 'funnelboost_user_v2',
  GATEWAYS: 'funnelboost_gateways_v2',
  NOTIFICATIONS: 'funnelboost_notifs_v2'
};

const DEFAULT_GATEWAYS: PaymentGatewaysConfig = {
  chariow: { enabled: true, apiKey: 'chr_live_94810284019284' },
  wave: { enabled: true, merchantId: 'wave_ci_merch_88294' },
  orangeMoney: { enabled: true, merchantKey: 'om_ci_api_7721' },
  mtnMomo: { enabled: true, subscriptionKey: 'momo_sub_3310' },
  stripe: { enabled: false, publishableKey: 'pk_test_51NxYz8391823' },
  paypal: { enabled: false, clientId: 'sb-client-id-demo' }
};

export const FunnelProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const toastCounterRef = useRef(0);
  const [funnels, setFunnels] = useState<Funnel[]>(() => {
    if (typeof window !== 'undefined') {
      try {
        const stored = localStorage.getItem(STORAGE_KEYS.FUNNELS);
        if (stored) return JSON.parse(stored);
      } catch (e) {}
    }
    return INITIAL_FUNNELS;
  });
  const [activeFunnel, setActiveFunnel] = useState<Funnel | null>(null);
  const [contacts, setContacts] = useState<Contact[]>(() => {
    if (typeof window !== 'undefined') {
      try {
        const stored = localStorage.getItem(STORAGE_KEYS.CONTACTS);
        if (stored) return JSON.parse(stored);
      } catch (e) {}
    }
    return INITIAL_CONTACTS;
  });
  const [products, setProducts] = useState<Product[]>(() => {
    if (typeof window !== 'undefined') {
      try {
        const stored = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
        if (stored) return JSON.parse(stored);
      } catch (e) {}
    }
    return INITIAL_PRODUCTS;
  });
  const [orders, setOrders] = useState<Order[]>(() => {
    if (typeof window !== 'undefined') {
      try {
        const stored = localStorage.getItem(STORAGE_KEYS.ORDERS);
        if (stored) return JSON.parse(stored);
      } catch (e) {}
    }
    return INITIAL_ORDERS;
  });
  const [user, setUser] = useState<UserProfile | null>(() => {
    if (typeof window !== 'undefined') {
      try {
        const stored = localStorage.getItem(STORAGE_KEYS.USER);
        if (stored) return JSON.parse(stored);
      } catch (e) {}
    }
    return INITIAL_USER;
  });
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      try {
        const stored = localStorage.getItem(STORAGE_KEYS.USER);
        if (stored) {
          const parsed = JSON.parse(stored);
          return !!(parsed && parsed.email);
        }
      } catch (e) {}
    }
    return false;
  });
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [paymentGateways, setPaymentGateways] = useState<PaymentGatewaysConfig>(DEFAULT_GATEWAYS);
  const [currentCurrency, setCurrentCurrency] = useState<CurrencyType>('FCFA');
  const [toasts, setToasts] = useState<Toast[]>([]);

  // Modal open states
  const [isCreateFunnelModalOpen, setIsCreateFunnelModalOpen] = useState(false);
  const [isAddStepModalOpen, setIsAddStepModalOpen] = useState(false);
  const [targetFunnelIdForAddStep, setTargetFunnelIdForAddStep] = useState<string | null>(null);
  const [isAddContactModalOpen, setIsAddContactModalOpen] = useState(false);
  const [isNewProductModalOpen, setIsNewProductModalOpen] = useState(false);

  // Aggregated stats calculated purely from user data (0 if empty)
  const totalRevenue = funnels.reduce((sum, f) => sum + (f.stats?.revenue || 0), 0);
  const totalVisitors = funnels.reduce((sum, f) => sum + (f.stats?.visitors || 0), 0);
  const totalOrders = orders.length;
  const activeFunnels = funnels.filter(f => f.status === 'published').length;
  const totalFunnels = funnels.length;
  const totalContacts = contacts.length;
  const avgConversion = funnels.length > 0
    ? Number((funnels.reduce((sum, f) => sum + (f.stats?.conversionRate || 0), 0) / funnels.length).toFixed(1))
    : 0;

  const stats = {
    totalRevenue,
    conversionRate: avgConversion,
    activeFunnels,
    totalFunnels,
    totalContacts,
    totalVisitors,
    totalOrders
  };

  // Sync Google Auth listener into store user state
  useEffect(() => {
    const unsubscribe = initGoogleAuthListener(
      (firebaseUser) => {
        if (firebaseUser) {
          const googleName = firebaseUser.displayName || (firebaseUser.email ? firebaseUser.email.split('@')[0].replace(/[._-]/g, ' ') : 'Utilisateur Google');
          const googleEmail = firebaseUser.email || '';
          const googlePhoto = firebaseUser.photoURL || '';

          setUser(prev => {
            const updated: UserProfile = {
              name: googleName,
              email: googleEmail,
              avatar: googlePhoto,
              role: prev?.role || 'Créateur & Marketer',
              plan: prev?.plan || 'Pro',
              company: prev?.company || 'Mon Entreprise',
              phone: prev?.phone || ''
            };
            try {
              localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(updated));
            } catch (e) {}
            return updated;
          });
          setIsAuthenticated(true);
        }
      },
      () => {
        // Disconnected
      }
    );

    return () => {
      if (unsubscribe) unsubscribe();
    };
  }, []);

  // Initial sync with Supabase when configured
  useEffect(() => {
    if (!isSupabaseConfigured()) return;

    const loadSupabaseData = async () => {
      try {
        const [cloudFunnels, cloudContacts, cloudProducts, cloudOrders] = await Promise.all([
          supabaseService.fetchFunnels(),
          supabaseService.fetchContacts(),
          supabaseService.fetchProducts(),
          supabaseService.fetchOrders()
        ]);

        if (cloudFunnels && cloudFunnels.length > 0) {
          setFunnels(cloudFunnels);
          setActiveFunnel(cloudFunnels[0]);
        }
        if (cloudContacts && cloudContacts.length > 0) {
          setContacts(cloudContacts);
        }
        if (cloudProducts && cloudProducts.length > 0) {
          setProducts(cloudProducts);
        }
        if (cloudOrders && cloudOrders.length > 0) {
          setOrders(cloudOrders);
        }
      } catch (e) {
        console.warn('Initial Supabase sync check:', e);
      }
    };

    loadSupabaseData();
  }, []);

  // Save to local storage on changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.FUNNELS, JSON.stringify(funnels));
    } catch (e) {}
  }, [funnels]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.CONTACTS, JSON.stringify(contacts));
    } catch (e) {}
  }, [contacts]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
    } catch (e) {}
  }, [products]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
    } catch (e) {}
  }, [orders]);

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
      } else {
        localStorage.removeItem(STORAGE_KEYS.USER);
      }
    } catch (e) {}
  }, [user]);

  // Toast Helpers
  const showToast = (toast: Omit<Toast, 'id'>) => {
    toastCounterRef.current += 1;
    const id = `toast-${toastCounterRef.current}`;
    setToasts(prev => [...prev, { ...toast, id }]);
    setTimeout(() => {
      dismissToast(id);
    }, 4000);
  };

  const dismissToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Auth
  const loginWithGoogle = (firebaseUser: any) => {
    if (!firebaseUser) return;
    const googleName = firebaseUser.displayName || (firebaseUser.email ? firebaseUser.email.split('@')[0].replace(/[._-]/g, ' ') : 'Utilisateur Google');
    const googleEmail = firebaseUser.email || '';
    const googlePhoto = firebaseUser.photoURL || '';

    const newUser: UserProfile = {
      name: googleName,
      email: googleEmail,
      avatar: googlePhoto,
      role: 'Créateur & Marketer',
      plan: 'Pro',
      company: 'Mon Entreprise',
      phone: ''
    };
    setUser(newUser);
    setIsAuthenticated(true);
    try {
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(newUser));
    } catch (e) {}
    showToast({
      type: 'success',
      title: 'Connexion Google réussie',
      message: `Bienvenue, ${googleName} !`
    });
  };

  const login = async (email: string): Promise<boolean> => {
    const namePart = email.split('@')[0].replace(/[._-]/g, ' ');
    const formattedName = namePart.charAt(0).toUpperCase() + namePart.slice(1);
    const loggedUser: UserProfile = {
      name: formattedName || 'Utilisateur',
      email: email,
      avatar: '',
      role: 'Marketer & Créateur',
      plan: 'Pro',
      company: 'Mon Entreprise'
    };
    setUser(loggedUser);
    setIsAuthenticated(true);
    try {
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(loggedUser));
    } catch (e) {}
    showToast({
      type: 'success',
      title: 'Connexion réussie',
      message: `Bienvenue sur FunnelBoost, ${loggedUser.name} !`
    });
    return true;
  };

  const signup = async (userData: { firstName: string; lastName: string; email: string }): Promise<boolean> => {
    const newUser: UserProfile = {
      name: `${userData.firstName} ${userData.lastName}`.trim() || 'Utilisateur',
      email: userData.email,
      avatar: '',
      role: 'Fondateur',
      plan: 'Starter',
      company: 'Ma Nouvelle Entreprise'
    };
    setUser(newUser);
    setIsAuthenticated(true);
    try {
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(newUser));
    } catch (e) {}
    showToast({
      type: 'success',
      title: 'Compte créé avec succès',
      message: `Bienvenue sur FunnelBoost, ${newUser.name} !`
    });
    return true;
  };

  const logout = async () => {
    try {
      await disconnectGoogleWorkspace();
    } catch (e) {}
    setUser(null);
    setIsAuthenticated(false);
    try {
      localStorage.removeItem(STORAGE_KEYS.USER);
    } catch (e) {}
    showToast({
      type: 'info',
      title: 'Déconnexion effectuée',
      message: 'À bientôt sur FunnelBoost !'
    });
  };

  const updateUser = (data: Partial<UserProfile>) => {
    if (!user) return;
    const updated = { ...user, ...data };
    setUser(updated);
    try {
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(updated));
    } catch (e) {}
    showToast({ type: 'success', title: 'Profil mis à jour' });
  };

  // Funnel Operations
  const getFunnelById = (id: string) => {
    return funnels.find(f => f.id === id);
  };

  const createFunnel = ({
    name,
    objective = 'sales',
    templateId,
    currency = 'FCFA',
    description,
    slug: customSlug,
    status = 'draft',
    steps: customSteps
  }: {
    name: string;
    objective?: Funnel['objective'];
    templateId?: string;
    currency?: CurrencyType;
    description?: string;
    slug?: string;
    status?: 'draft' | 'published';
    steps?: FunnelStep[];
  }): Funnel => {
    const slug = customSlug || (name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') || 'nouveau-tunnel');
    const newId = `funnel-${Date.now()}`;

    let initialSteps: FunnelStep[] = customSteps || [];

    if (initialSteps.length === 0 && templateId) {
      const tpl = TEMPLATES_LIBRARY.find(t => t.id === templateId);
      if (tpl) {
        initialSteps = tpl.defaultSteps.map((s, idx) => ({
          ...s,
          id: `step-${newId}-${idx + 1}`,
          funnelId: newId,
          nextStepId: idx < tpl.defaultSteps.length - 1 ? `step-${newId}-${idx + 2}` : undefined
        }));
      }
    }

    if (initialSteps.length === 0) {
      // Create clean starting step (Page de Capture)
      initialSteps = [
        {
          id: `step-${newId}-1`,
          funnelId: newId,
          stepNumber: 1,
          name: 'Page de Capture (Opt-in)',
          slug: 'optin',
          type: 'optin',
          stats: { visitors: 0, conversions: 0, conversionRate: 0 },
          blocks: createDefaultBlocksForStepType('optin', 'Page de Capture')
        },
        {
          id: `step-${newId}-2`,
          funnelId: newId,
          stepNumber: 2,
          name: 'Page de Remerciement',
          slug: 'merci',
          type: 'thankyou',
          stats: { visitors: 0, conversions: 0, conversionRate: 0 },
          blocks: createDefaultBlocksForStepType('thankyou', 'Page de Remerciement')
        }
      ];
      initialSteps[0].nextStepId = initialSteps[1].id;
    }

    const newFunnel: Funnel = {
      id: newId,
      name,
      slug,
      description: description || `Tunnel créé le ${new Date().toLocaleDateString('fr-FR')}`,
      objective: objective || 'sales',
      status: status || 'draft',
      currency,
      domain: `https://demo.funnelboost.app/${slug}`,
      seoTitle: `${name} | Propulsé par Funnel Boost`,
      seoDescription: `Découvrez ${name}, optimisé pour la conversion.`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      stats: {
        visitors: 0,
        leads: 0,
        sales: 0,
        revenue: 0,
        conversionRate: 0
      },
      steps: initialSteps
    };

    setFunnels(prev => [newFunnel, ...prev]);
    setActiveFunnel(newFunnel);
    if (isSupabaseConfigured()) {
      supabaseService.saveFunnel(newFunnel);
    }
    showToast({
      type: 'success',
      title: 'Tunnel créé !',
      message: `Le tunnel "${name}" est prêt à être configuré.`
    });
    return newFunnel;
  };

  const createFunnelFromTemplate = (templateId: string, customName?: string): Funnel => {
    const tpl = TEMPLATES_LIBRARY.find(t => t.id === templateId);
    const name = customName || tpl?.name || 'Tunnel Modèle Pro';
    return createFunnel({
      name,
      objective: (tpl?.category === 'ecommerce' ? 'sales' : tpl?.category === 'coaching' ? 'calls' : 'leads'),
      templateId,
      currency: 'FCFA'
    });
  };

  const updateFunnel = (id: string, data: Partial<Funnel>) => {
    setFunnels(prev =>
      prev.map(f => {
        if (f.id === id) {
          const updated = { ...f, ...data, updatedAt: new Date().toISOString() };
          if (activeFunnel?.id === id) setActiveFunnel(updated);
          if (isSupabaseConfigured()) {
            supabaseService.saveFunnel(updated);
          }
          return updated;
        }
        return f;
      })
    );
    showToast({ type: 'success', title: 'Tunnel mis à jour' });
  };

  const deleteFunnel = (id: string) => {
    const target = funnels.find(f => f.id === id);
    setFunnels(prev => prev.filter(f => f.id !== id));
    if (activeFunnel?.id === id) {
      setActiveFunnel(funnels.find(f => f.id !== id) || null);
    }
    if (isSupabaseConfigured()) {
      supabaseService.deleteFunnel(id);
    }
    showToast({
      type: 'info',
      title: 'Tunnel supprimé',
      message: `Le tunnel "${target?.name || ''}" a été supprimé.`
    });
  };

  const duplicateFunnel = (id: string): Funnel => {
    const target = funnels.find(f => f.id === id);
    if (!target) throw new Error('Tunnel non trouvé');

    const newId = `funnel-${Date.now()}`;
    const duplicated: Funnel = {
      ...target,
      id: newId,
      name: `${target.name} (Copie)`,
      slug: `${target.slug}-copie`,
      status: 'draft',
      domain: `https://demo.funnelboost.app/${target.slug}-copie`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      stats: { visitors: 0, leads: 0, sales: 0, revenue: 0, conversionRate: 0 },
      steps: target.steps.map((s, idx) => ({
        ...s,
        id: `step-${newId}-${idx + 1}`,
        funnelId: newId,
        stats: { visitors: 0, conversions: 0, conversionRate: 0 }
      }))
    };

    // Re-link steps ids
    for (let i = 0; i < duplicated.steps.length; i++) {
      if (i < duplicated.steps.length - 1) {
        duplicated.steps[i].nextStepId = duplicated.steps[i + 1].id;
      }
    }

    setFunnels(prev => [duplicated, ...prev]);
    showToast({
      type: 'success',
      title: 'Tunnel dupliqué',
      message: `Une copie de "${target.name}" a été créée.`
    });
    return duplicated;
  };

  const publishFunnel = (id: string, published: boolean) => {
    setFunnels(prev =>
      prev.map(f => {
        if (f.id === id) {
          const updated: Funnel = { ...f, status: published ? 'published' : 'draft', updatedAt: new Date().toISOString() };
          if (activeFunnel?.id === id) setActiveFunnel(updated);
          return updated;
        }
        return f;
      })
    );
    showToast({
      type: published ? 'success' : 'info',
      title: published ? '🚀 Tunnel Publié !' : 'Tunnel Dépublié',
      message: published ? 'Votre tunnel est maintenant accessible en ligne.' : 'Le tunnel est maintenant en mode brouillon.'
    });
  };

  // Step Operations
  const addStepToFunnel = (
    funnelId: string,
    stepData: { name: string; type: FunnelStep['type']; slug?: string }
  ): FunnelStep => {
    const funnel = funnels.find(f => f.id === funnelId);
    const stepCount = funnel?.steps.length || 0;
    const stepSlug = stepData.slug || stepData.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const newStepId = `step-${funnelId}-${Date.now()}`;

    const newStep: FunnelStep = {
      id: newStepId,
      funnelId,
      stepNumber: stepCount + 1,
      name: stepData.name,
      slug: stepSlug,
      type: stepData.type,
      blocks: createDefaultBlocksForStepType(stepData.type, stepData.name),
      stats: { visitors: 0, conversions: 0, conversionRate: 0 }
    };

    setFunnels(prev =>
      prev.map(f => {
        if (f.id === funnelId) {
          const updatedSteps = [...f.steps];
          // Connect previous last step to this new step
          if (updatedSteps.length > 0) {
            updatedSteps[updatedSteps.length - 1].nextStepId = newStepId;
          }
          updatedSteps.push(newStep);
          const updatedFunnel = { ...f, steps: updatedSteps, updatedAt: new Date().toISOString() };
          if (activeFunnel?.id === funnelId) setActiveFunnel(updatedFunnel);
          return updatedFunnel;
        }
        return f;
      })
    );

    showToast({
      type: 'success',
      title: 'Étape ajoutée',
      message: `L'étape "${stepData.name}" a été ajoutée au tunnel.`
    });
    return newStep;
  };

  const updateStep = (funnelId: string, stepId: string, data: Partial<FunnelStep>) => {
    setFunnels(prev =>
      prev.map(f => {
        if (f.id === funnelId) {
          const updatedSteps = f.steps.map(s => (s.id === stepId ? { ...s, ...data } : s));
          const updatedFunnel = { ...f, steps: updatedSteps, updatedAt: new Date().toISOString() };
          if (activeFunnel?.id === funnelId) setActiveFunnel(updatedFunnel);
          return updatedFunnel;
        }
        return f;
      })
    );
  };

  const deleteStep = (funnelId: string, stepId: string) => {
    setFunnels(prev =>
      prev.map(f => {
        if (f.id === funnelId) {
          const filtered = f.steps.filter(s => s.id !== stepId);
          // Renumber remaining steps and fix chains
          const renumbered = filtered.map((s, idx) => ({
            ...s,
            stepNumber: idx + 1,
            nextStepId: idx < filtered.length - 1 ? filtered[idx + 1].id : undefined
          }));
          const updatedFunnel = { ...f, steps: renumbered, updatedAt: new Date().toISOString() };
          if (activeFunnel?.id === funnelId) setActiveFunnel(updatedFunnel);
          return updatedFunnel;
        }
        return f;
      })
    );
    showToast({ type: 'info', title: 'Étape supprimée' });
  };

  const duplicateStep = (funnelId: string, stepId: string): FunnelStep => {
    const funnel = funnels.find(f => f.id === funnelId);
    const targetStep = funnel?.steps.find(s => s.id === stepId);
    if (!targetStep) throw new Error('Étape non trouvée');

    const newStepId = `step-${funnelId}-${Date.now()}`;
    const duplicatedStep: FunnelStep = {
      ...targetStep,
      id: newStepId,
      name: `${targetStep.name} (Copie)`,
      slug: `${targetStep.slug}-copie`,
      stepNumber: (funnel?.steps.length || 0) + 1,
      stats: { visitors: 0, conversions: 0, conversionRate: 0 },
      blocks: JSON.parse(JSON.stringify(targetStep.blocks))
    };

    setFunnels(prev =>
      prev.map(f => {
        if (f.id === funnelId) {
          const updatedSteps = [...f.steps, duplicatedStep];
          const updatedFunnel = { ...f, steps: updatedSteps, updatedAt: new Date().toISOString() };
          if (activeFunnel?.id === funnelId) setActiveFunnel(updatedFunnel);
          return updatedFunnel;
        }
        return f;
      })
    );
    showToast({ type: 'success', title: 'Étape dupliquée' });
    return duplicatedStep;
  };

  const reorderSteps = (funnelId: string, sourceIndex: number, destinationIndex: number) => {
    setFunnels(prev =>
      prev.map(f => {
        if (f.id === funnelId) {
          const result = Array.from(f.steps);
          const [removed] = result.splice(sourceIndex, 1);
          result.splice(destinationIndex, 0, removed);

          // Update step numbers and chain
          const renumbered = result.map((step, idx) => ({
            ...step,
            stepNumber: idx + 1,
            nextStepId: idx < result.length - 1 ? result[idx + 1].id : undefined
          }));

          const updatedFunnel = { ...f, steps: renumbered, updatedAt: new Date().toISOString() };
          if (activeFunnel?.id === funnelId) setActiveFunnel(updatedFunnel);
          return updatedFunnel;
        }
        return f;
      })
    );
    showToast({ type: 'info', title: 'Étapes réorganisées' });
  };

  const moveStep = (funnelId: string, stepId: string, direction: 'up' | 'down') => {
    const funnel = funnels.find(f => f.id === funnelId);
    if (!funnel) return;
    const index = funnel.steps.findIndex(s => s.id === stepId);
    if (index === -1) return;
    const newIndex = direction === 'up' ? index - 1 : index + 1;
    if (newIndex < 0 || newIndex >= funnel.steps.length) return;
    reorderSteps(funnelId, index, newIndex);
  };

  const deleteStepFromFunnel = (funnelId: string, stepId: string) => {
    deleteStep(funnelId, stepId);
  };

  const duplicateStepInFunnel = (funnelId: string, stepId: string) => {
    return duplicateStep(funnelId, stepId);
  };

  const updateStepBlocks = (funnelId: string, stepId: string, blocks: PageBlock[]) => {
    setFunnels(prev =>
      prev.map(f => {
        if (f.id === funnelId) {
          const updatedSteps = f.steps.map(s => (s.id === stepId ? { ...s, blocks } : s));
          const updatedFunnel = { ...f, steps: updatedSteps, updatedAt: new Date().toISOString() };
          if (activeFunnel?.id === funnelId) setActiveFunnel(updatedFunnel);
          if (isSupabaseConfigured()) {
            supabaseService.saveFunnel(updatedFunnel);
          }
          return updatedFunnel;
        }
        return f;
      })
    );
  };

  // Contacts
  const addContact = (contactData: Partial<Contact> & { name: string; email: string; phone: string; funnelName?: string; stepName?: string }): Contact => {
    const newContact: Contact = {
      id: `cnt-${Date.now()}`,
      name: contactData.name,
      email: contactData.email,
      phone: contactData.phone,
      sourceTunnelId: contactData.sourceTunnelId || 'funnel-1',
      sourceTunnelName: contactData.funnelName || contactData.sourceTunnelName || 'Tunnel Principal',
      sourceStep: contactData.stepName || contactData.sourceStep || 'Capture',
      tags: contactData.tags || ['Lead Qualifié'],
      status: contactData.status || 'active',
      totalSpent: contactData.totalSpent || 0,
      notes: contactData.notes,
      createdAt: new Date().toISOString()
    };
    setContacts(prev => [newContact, ...prev]);
    if (isSupabaseConfigured()) {
      supabaseService.saveContact(newContact);
    }
    showToast({
      type: 'success',
      title: 'Nouveau contact capturé !',
      message: `${newContact.name} a été ajouté à votre liste de prospects.`
    });
    return newContact;
  };

  const deleteContact = (id: string) => {
    setContacts(prev => prev.filter(c => c.id !== id));
    showToast({ type: 'info', title: 'Contact supprimé' });
  };

  // Products
  const addProduct = (productData: Omit<Product, 'id' | 'salesCount' | 'revenue'>): Product => {
    const newProduct: Product = {
      ...productData,
      id: `prod-${Date.now()}`,
      salesCount: 0,
      revenue: 0
    };
    setProducts(prev => [newProduct, ...prev]);
    if (isSupabaseConfigured()) {
      supabaseService.saveProduct(newProduct);
    }
    showToast({
      type: 'success',
      title: 'Produit créé',
      message: `Le produit "${newProduct.name}" est prêt à être associé à vos tunnels.`
    });
    return newProduct;
  };

  const updateProduct = (id: string, data: Partial<Product>) => {
    setProducts(prev =>
      prev.map(p => {
        if (p.id === id) {
          const updated = { ...p, ...data };
          if (isSupabaseConfigured()) {
            supabaseService.saveProduct(updated);
          }
          return updated;
        }
        return p;
      })
    );
    showToast({ type: 'success', title: 'Produit mis à jour' });
  };

  const deleteProduct = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
    showToast({ type: 'info', title: 'Produit supprimé' });
  };

  // Orders
  const createOrder = (orderData: Omit<Order, 'id' | 'createdAt' | 'orderNumber'>): Order => {
    const orderNum = `FB-${Math.floor(10000 + Math.random() * 90000)}`;
    const newOrder: Order = {
      ...orderData,
      id: `ord-${Date.now()}`,
      orderNumber: orderNum,
      createdAt: new Date().toISOString()
    };

    setOrders(prev => [newOrder, ...prev]);
    if (isSupabaseConfigured()) {
      supabaseService.saveOrder(newOrder);
    }

    // Update notification
    const newNotif: NotificationItem = {
      id: `notif-${Date.now()}`,
      title: 'Nouvelle commande enregistrée !',
      message: `${newOrder.customerName} a payé ${newOrder.amount.toLocaleString()} ${newOrder.currency} (${newOrder.paymentMethod.toUpperCase()}).`,
      timestamp: 'À l\'instant',
      read: false,
      type: 'sale'
    };
    setNotifications(prev => [newNotif, ...prev]);

    // Update funnel stats
    setFunnels(prev =>
      prev.map(f => {
        if (f.id === newOrder.funnelId) {
          return {
            ...f,
            stats: {
              ...f.stats,
              sales: (f.stats?.sales || 0) + 1,
              revenue: (f.stats?.revenue || 0) + newOrder.amount
            }
          };
        }
        return f;
      })
    );

    return newOrder;
  };

  const addOrder = (orderData: Partial<Order> & { customerName: string; customerEmail: string; customerPhone: string; product: string; amount: number; currency: CurrencyType; paymentMethod: any }): Order => {
    return createOrder({
      customerName: orderData.customerName,
      customerEmail: orderData.customerEmail,
      customerPhone: orderData.customerPhone,
      product: orderData.product,
      amount: orderData.amount,
      currency: orderData.currency,
      paymentMethod: orderData.paymentMethod,
      status: 'paid',
      funnelId: orderData.funnelId || 'funnel-1',
      funnelName: orderData.funnelName || 'Tunnel Principal',
      stepName: orderData.stepName || 'Checkout',
      hasOrderBump: orderData.hasOrderBump,
      hasUpsell: orderData.hasUpsell
    });
  };

  // Notifications
  const markNotificationAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => (n.id === id ? { ...n, read: true } : n)));
  };

  const markAllNotificationsAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    showToast({ type: 'info', title: 'Toutes les notifications sont lues' });
  };

  // Gateways
  const updatePaymentGateway = (gateway: keyof PaymentGatewaysConfig, config: any) => {
    setPaymentGateways(prev => ({
      ...prev,
      [gateway]: { ...prev[gateway], ...config }
    }));
    showToast({ type: 'success', title: 'Passerelle de paiement mise à jour' });
  };

  // Modal actions
  const openCreateFunnelModal = () => setIsCreateFunnelModalOpen(true);
  const closeCreateFunnelModal = () => setIsCreateFunnelModalOpen(false);

  const openAddStepModal = (funnelId?: string) => {
    setTargetFunnelIdForAddStep(funnelId || activeFunnel?.id || funnels[0]?.id || null);
    setIsAddStepModalOpen(true);
  };
  const closeAddStepModal = () => {
    setIsAddStepModalOpen(false);
    setTargetFunnelIdForAddStep(null);
  };

  const openAddContactModal = () => setIsAddContactModalOpen(true);
  const closeAddContactModal = () => setIsAddContactModalOpen(false);

  const openNewProductModal = () => setIsNewProductModalOpen(true);
  const closeNewProductModal = () => setIsNewProductModalOpen(false);

  return (
    <FunnelContext.Provider
      value={{
        user,
        isAuthenticated,
        login,
        signup,
        loginWithGoogle,
        logout,
        updateUser,
        stats,
        funnels,
        activeFunnel,
        setActiveFunnel,
        getFunnelById,
        createFunnel,
        updateFunnel,
        deleteFunnel,
        duplicateFunnel,
        publishFunnel,
        addStepToFunnel,
        updateStep,
        deleteStep,
        deleteStepFromFunnel,
        duplicateStep,
        duplicateStepInFunnel,
        reorderSteps,
        moveStep,
        updateStepBlocks,
        contacts,
        addContact,
        deleteContact,
        products,
        addProduct,
        updateProduct,
        deleteProduct,
        orders,
        createOrder,
        addOrder,
        templates: TEMPLATES_LIBRARY,
        createFunnelFromTemplate,
        notifications,
        markNotificationAsRead,
        markAllNotificationsAsRead,
        paymentGateways,
        updatePaymentGateway,
        currentCurrency,
        setCurrentCurrency,
        isCreateFunnelModalOpen,
        openCreateFunnelModal,
        closeCreateFunnelModal,
        isAddStepModalOpen,
        targetFunnelIdForAddStep,
        openAddStepModal,
        closeAddStepModal,
        isAddContactModalOpen,
        openAddContactModal,
        closeAddContactModal,
        isNewProductModalOpen,
        openNewProductModal,
        closeNewProductModal,
        toasts,
        showToast,
        dismissToast
      }}
    >
      {children}
    </FunnelContext.Provider>
  );
};

export const useFunnel = () => {
  const context = useContext(FunnelContext);
  if (!context) {
    throw new Error('useFunnel must be used within a FunnelProvider');
  }
  return context;
};
