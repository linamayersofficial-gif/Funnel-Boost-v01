import { Funnel, Contact, Product, Order, Template, UserProfile, NotificationItem, FunnelStep, PageBlock } from '@/types/funnel';

export const INITIAL_USER: UserProfile = {
  name: 'Utilisateur',
  email: '',
  avatar: '',
  role: 'Créateur & Marketer',
  plan: 'Pro',
  company: 'Mon Entreprise',
  phone: ''
};

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [];

// Helper to create sample default blocks for a step
export const createDefaultBlocksForStepType = (type: string, stepTitle: string): PageBlock[] => {
  switch (type) {
    case 'landing':
    case 'optin':
      return [
        {
          id: 'b-head',
          type: 'heading',
          content: {
            title: 'Multipliez vos ventes en ligne en Afrique grâce aux Tunnels Automatisés',
            subtitle: 'Le guide complet pour générer 1 000 000 FCFA/mois sans compétence technique préalable.'
          },
          style: {
            textAlign: 'center',
            fontSize: '4xl',
            fontWeight: 'bold',
            textColor: '#0f172a',
            paddingY: 4
          }
        },
        {
          id: 'b-badge',
          type: 'badge',
          content: {
            text: '🔥 ÉDITION 2026 — 100% ADAPTÉ AU MARCHÉ FRANCOPHONE'
          },
          style: {
            textAlign: 'center',
            backgroundColor: '#fef3c7',
            textColor: '#92400e',
            borderRadius: 'full',
            marginBottom: 2
          }
        },
        {
          id: 'b-media',
          type: 'image',
          content: {
            url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900&auto=format&fit=crop&q=80',
            caption: 'Aperçu du système clé en main livré immédiatement'
          },
          style: {
            borderRadius: 'xl',
            shadow: 'md',
            marginBottom: 4
          }
        },
        {
          id: 'b-optin',
          type: 'optin-form',
          content: {
            title: 'Recevez le guide gratuit + la vidéo de formation',
            subtitle: 'Entrez vos coordonnées pour un accès immédiat par e-mail et WhatsApp',
            buttonText: '🚀 Obtenir Mon Accès Gratuit Maintenant',
            showName: true,
            showPhone: true,
            phoneLabel: 'Numéro WhatsApp (pour le lien)',
            redirectStepId: 'next'
          },
          style: {
            backgroundColor: '#ffffff',
            borderRadius: 'xl',
            shadow: 'lg',
            paddingY: 6,
            paddingX: 6,
            borderColor: '#e2e8f0',
            borderWidth: 1
          }
        },
        {
          id: 'b-benefits',
          type: 'benefits-aida',
          content: {
            title: 'Ce que vous allez découvrir :',
            items: [
              'La méthode étape par étape pour encaisser via Wave, Orange Money et MTN MoMo.',
              'Comment rédiger des pages de vente ultra convaincantes sans être copywriter pro.',
              'Le modèle de tunnel à 3 étapes qui convertit 4x plus qu\'un site e-commerce classique.'
            ]
          },
          style: {
            backgroundColor: '#f8fafc',
            borderRadius: 'lg',
            paddingY: 4,
            paddingX: 4,
            marginTop: 4
          }
        }
      ];

    case 'sales':
      return [
        {
          id: 'b-sales-head',
          type: 'heading',
          content: {
            title: 'Le Système "Funnel Boost Pro" Clé En Main',
            subtitle: 'Transformez vos visiteurs en clients payants en moins de 15 minutes par jour.'
          },
          style: {
            textAlign: 'center',
            fontSize: '4xl',
            fontWeight: 'bold',
            textColor: '#0f172a'
          }
        },
        {
          id: 'b-countdown',
          type: 'countdown',
          content: {
            label: 'Offre promotionnelle spéciale expire dans :',
            hours: 4,
            minutes: 32,
            seconds: 18
          },
          style: {
            backgroundColor: '#fee2e2',
            textColor: '#991b1b',
            borderRadius: 'lg',
            paddingY: 3,
            marginBottom: 4
          }
        },
        {
          id: 'b-sales-video',
          type: 'video',
          content: {
            url: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=900&auto=format&fit=crop&q=80',
            caption: 'Démonstration vidéo du système complet en action'
          },
          style: {
            borderRadius: 'xl',
            shadow: 'lg'
          }
        },
        {
          id: 'b-sales-benefits',
          type: 'benefits-aida',
          content: {
            title: 'Voici tout ce que comprend votre pack :',
            items: [
              'Accès à vie à la plateforme avec mises à jour illimitées',
              '12 templates pré-rédigés pour le marché africain et international',
              'Module de paiement Chariow / Mobile Money pré-intégré',
              'Assistance VIP 7j/7 sur WhatsApp dédiée'
            ]
          },
          style: {
            backgroundColor: '#ffffff',
            borderRadius: 'xl',
            paddingY: 5,
            paddingX: 5,
            borderColor: '#e2e8f0',
            borderWidth: 1,
            shadow: 'md'
          }
        },
        {
          id: 'b-sales-btn',
          type: 'button',
          content: {
            text: '👉 Commander Maintenant (25 000 FCFA au lieu de 75 000 FCFA)',
            action: 'next_step',
            subtext: 'Paiement sécurisé via Mobile Money ou Carte Bancaire'
          },
          style: {
            backgroundColor: '#16a34a',
            textColor: '#ffffff',
            fontSize: 'xl',
            fontWeight: 'bold',
            borderRadius: 'xl',
            shadow: 'lg',
            paddingY: 4,
            paddingX: 8,
            textAlign: 'center'
          }
        },
        {
          id: 'b-testimonials',
          type: 'testimonials',
          content: {
            title: 'Ce que disent nos clients satisfaits',
            items: [
              {
                name: 'Koffi Serge',
                role: 'E-commerçant (Abidjan)',
                comment: 'Grâce à ce tunnel avec Wave et Orange Money, mon chiffre d\'affaires a triplé dès la première semaine.',
                avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80',
                rating: 5
              },
              {
                name: 'Fatou Diallo',
                role: 'Coach Business (Dakar)',
                comment: 'L\'intégration de Chariow et la simplicité de l\'éditeur drag & drop sont bluffantes. Fini les usines à gaz !',
                avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&auto=format&fit=crop&q=80',
                rating: 5
              }
            ]
          },
          style: {
            paddingY: 6
          }
        },
        {
          id: 'b-guarantee',
          type: 'guarantee',
          content: {
            title: 'Garantie "Satisfait ou Remboursé à 100%" pendant 30 jours',
            description: 'Testez le système pendant 30 jours complets. Si vous n\'êtes pas absolument ravi de vos résultats, un simple message WhatsApp suffit pour être remboursé instantanément.'
          },
          style: {
            backgroundColor: '#ecfdf5',
            borderColor: '#a7f3d0',
            borderWidth: 1,
            borderRadius: 'xl',
            paddingY: 4,
            paddingX: 4
          }
        }
      ];

    case 'checkout':
      return [
        {
          id: 'b-chk-head',
          type: 'heading',
          content: {
            title: 'Finalisez votre commande en toute sécurité',
            subtitle: 'Dernière étape avant d\'accéder à votre espace membre.'
          },
          style: {
            textAlign: 'center',
            fontSize: '3xl',
            fontWeight: 'bold',
            textColor: '#0f172a'
          }
        },
        {
          id: 'b-chk-box',
          type: 'checkout-box',
          content: {
            productName: 'Pack E-commerce Funnel Boost Pro',
            productPrice: 25000,
            currency: 'FCFA',
            originalPrice: 75000,
            allowCoupon: true,
            hasOrderBump: true,
            bumpTitle: 'Oui ! Ajouter l\'accélérateur TikTok Ads (+5 000 FCFA)',
            bumpDescription: 'Obtenez nos 20 scripts vidéo viraux prêts à copier-coller pour exploser vos ventes dès ce soir.',
            bumpPrice: 5000,
            guaranteeText: 'Paiement crypté SSL 256-bit • Chariow & Mobile Money certifié',
            buttonText: 'Valider et Payer en 1-Clic'
          },
          style: {
            backgroundColor: '#ffffff',
            borderRadius: '2xl',
            shadow: 'xl',
            paddingY: 6,
            paddingX: 6,
            borderColor: '#e2e8f0',
            borderWidth: 1
          }
        }
      ];

    case 'upsell':
      return [
        {
          id: 'b-up-badge',
          type: 'badge',
          content: {
            text: '⚠️ ATTENTION : NE FERMEZ PAS CETTE PAGE (OFFRE UNIQUE DE MISE À NIVEAU)'
          },
          style: {
            backgroundColor: '#fee2e2',
            textColor: '#b91c1c',
            textAlign: 'center',
            borderRadius: 'full',
            paddingY: 2
          }
        },
        {
          id: 'b-up-card',
          type: 'upsell-card',
          content: {
            title: 'Voulez-vous que notre équipe configure votre tunnel à votre place ?',
            subtitle: 'Passez directement aux résultats sans passer des heures sur les réglages techniques.',
            price: 45000,
            currency: 'FCFA',
            originalPrice: 150000,
            features: [
              'Audit et personnalisation complète de vos pages par un expert',
              'Configuration de vos passerelles de paiement (Wave, MoMo, Orange)',
              'Session de coaching 1-on-1 de 45 minutes sur Google Meet',
              'Suivi prioritaire pendant 30 jours'
            ],
            acceptButtonText: 'OUI ! J\'ajoute cette offre VIP à ma commande (+45 000 FCFA)',
            declineButtonText: 'Non merci, je préfère tout configurer moi-même'
          },
          style: {
            backgroundColor: '#ffffff',
            borderRadius: '2xl',
            shadow: '2xl',
            paddingY: 6,
            paddingX: 6,
            borderColor: '#6366f1',
            borderWidth: 2
          }
        }
      ];

    case 'thankyou':
      return [
        {
          id: 'b-ty-head',
          type: 'heading',
          content: {
            title: '🎉 Félicitations ! Votre commande est confirmée',
            subtitle: 'Vous recevrez vos identifiants d\'accès immédiatement par email et WhatsApp.'
          },
          style: {
            textAlign: 'center',
            fontSize: '4xl',
            fontWeight: 'bold',
            textColor: '#0f172a'
          }
        },
        {
          id: 'b-ty-box',
          type: 'section',
          content: {
            title: 'Détails de votre accès :',
            stepsList: [
              '1. Vérifiez vos emails (y compris le dossier spams/promotions).',
              '2. Rejoignez le groupe WhatsApp VIP pour vos questions.',
              '3. Connectez-vous à la plateforme avec vos identifiants envoyés.'
            ],
            whatsappButtonText: '💬 Rejoindre la communauté WhatsApp VIP',
            whatsappUrl: 'https://chat.whatsapp.com/demo'
          },
          style: {
            backgroundColor: '#f0fdf4',
            borderColor: '#bbf7d0',
            borderWidth: 1,
            borderRadius: '2xl',
            paddingY: 6,
            paddingX: 6
          }
        }
      ];

    default:
      return [
        {
          id: 'b-def-1',
          type: 'heading',
          content: {
            title: stepTitle,
            subtitle: 'Personnalisez cette étape dans l\'éditeur Funnel Builder.'
          },
          style: {
            textAlign: 'center',
            fontSize: '3xl',
            fontWeight: 'bold'
          }
        }
      ];
  }
};

export const generateDefaultSteps = (): FunnelStep[] => [
  {
    id: `step-${Date.now()}-1`,
    funnelId: 'temp',
    stepNumber: 1,
    name: 'Page de Capture (Opt-in)',
    slug: 'optin',
    type: 'optin',
    nextStepId: `step-${Date.now()}-2`,
    stats: { visitors: 0, conversions: 0, conversionRate: 0 },
    blocks: createDefaultBlocksForStepType('optin', 'Page de Capture')
  },
  {
    id: `step-${Date.now()}-2`,
    funnelId: 'temp',
    stepNumber: 2,
    name: 'Page de Vente Principale',
    slug: 'offre',
    type: 'sales',
    nextStepId: `step-${Date.now()}-3`,
    stats: { visitors: 0, conversions: 0, conversionRate: 0 },
    blocks: createDefaultBlocksForStepType('sales', 'Offre Spéciale')
  },
  {
    id: `step-${Date.now()}-3`,
    funnelId: 'temp',
    stepNumber: 3,
    name: 'Checkout Mobile Money',
    slug: 'paiement',
    type: 'checkout',
    nextStepId: `step-${Date.now()}-4`,
    stats: { visitors: 0, conversions: 0, conversionRate: 0 },
    blocks: createDefaultBlocksForStepType('checkout', 'Paiement Sécurisé')
  },
  {
    id: `step-${Date.now()}-4`,
    funnelId: 'temp',
    stepNumber: 4,
    name: 'Page de Remerciement',
    slug: 'merci',
    type: 'thankyou',
    stats: { visitors: 0, conversions: 0, conversionRate: 0 },
    blocks: createDefaultBlocksForStepType('thankyou', 'Remerciement')
  }
];

export const INITIAL_FUNNELS: Funnel[] = [];

export const INITIAL_CONTACTS: Contact[] = [];

export const INITIAL_PRODUCTS: Product[] = [];

export const INITIAL_ORDERS: Order[] = [];

export const TEMPLATES_LIBRARY: Template[] = [
  {
    id: 'tpl-ecommerce-momo',
    name: 'E-commerce Mobile Money Direct',
    category: 'ecommerce',
    description: 'Le tunnel parfait pour vendre des produits physiques ou digitaux avec encaissement direct Wave, Orange Money et MTN MoMo.',
    previewImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&auto=format&fit=crop&q=80',
    badge: '🏆 Le + Populaire',
    stepsCount: 4,
    conversionHighlight: '24.6% de taux moyen de conversion',
    defaultSteps: [
      {
        stepNumber: 1,
        name: 'Page de Vente Produit',
        slug: 'offre-produit',
        type: 'sales',
        stats: { visitors: 0, conversions: 0, conversionRate: 0 },
        blocks: createDefaultBlocksForStepType('sales', 'Page de Vente Produit')
      },
      {
        stepNumber: 2,
        name: 'Checkout Mobile Money',
        slug: 'paiement-momo',
        type: 'checkout',
        stats: { visitors: 0, conversions: 0, conversionRate: 0 },
        blocks: createDefaultBlocksForStepType('checkout', 'Checkout Mobile Money')
      },
      {
        stepNumber: 3,
        name: 'Upsell Flash 1-Click',
        slug: 'offre-speciale-upsell',
        type: 'upsell',
        stats: { visitors: 0, conversions: 0, conversionRate: 0 },
        blocks: createDefaultBlocksForStepType('upsell', 'Upsell Flash')
      },
      {
        stepNumber: 4,
        name: 'Confirmation de Commande',
        slug: 'merci-commande',
        type: 'thankyou',
        stats: { visitors: 0, conversions: 0, conversionRate: 0 },
        blocks: createDefaultBlocksForStepType('thankyou', 'Confirmation de Commande')
      }
    ]
  },
  {
    id: 'tpl-lead-magnet',
    name: 'Capture de Leads & WhatsApp Group',
    category: 'leadgen',
    description: 'Collectez des prospects ultra-qualifiés avec nom, e-mail et numéro WhatsApp pour vos relances automatiques.',
    previewImage: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=600&auto=format&fit=crop&q=80',
    badge: '⚡ Ultra Rapide',
    stepsCount: 2,
    conversionHighlight: '38.2% d\'opt-in moyen',
    defaultSteps: [
      {
        stepNumber: 1,
        name: 'Page de Capture Haute Conversion',
        slug: 'guide-gratuit',
        type: 'optin',
        stats: { visitors: 0, conversions: 0, conversionRate: 0 },
        blocks: createDefaultBlocksForStepType('optin', 'Page de Capture Haute Conversion')
      },
      {
        stepNumber: 2,
        name: 'Page Remerciement + Redirection WhatsApp',
        slug: 'merci-acces-whatsapp',
        type: 'thankyou',
        stats: { visitors: 0, conversions: 0, conversionRate: 0 },
        blocks: createDefaultBlocksForStepType('thankyou', 'Redirection WhatsApp')
      }
    ]
  },
  {
    id: 'tpl-coaching-high-ticket',
    name: 'Tunnel Coaching & Appel Stratégique',
    category: 'coaching',
    description: 'Qualifiez vos prospects avec un formulaire sur-mesure avant de leur proposer un créneau de rendez-vous.',
    previewImage: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=600&auto=format&fit=crop&q=80',
    badge: '💎 High-Ticket',
    stepsCount: 3,
    conversionHighlight: '18.9% de rendez-vous réservés',
    defaultSteps: [
      {
        stepNumber: 1,
        name: 'Page de Présentation du Programme',
        slug: 'programme-excellence',
        type: 'landing',
        stats: { visitors: 0, conversions: 0, conversionRate: 0 },
        blocks: createDefaultBlocksForStepType('landing', 'Présentation Programme')
      },
      {
        stepNumber: 2,
        name: 'Questionnaire de Candidature',
        slug: 'candidature',
        type: 'optin',
        stats: { visitors: 0, conversions: 0, conversionRate: 0 },
        blocks: createDefaultBlocksForStepType('optin', 'Questionnaire Candidature')
      },
      {
        stepNumber: 3,
        name: 'Confirmation et Instructions Appel',
        slug: 'instructions-appel',
        type: 'thankyou',
        stats: { visitors: 0, conversions: 0, conversionRate: 0 },
        blocks: createDefaultBlocksForStepType('thankyou', 'Instructions Appel')
      }
    ]
  },
  {
    id: 'tpl-webinar-funnel',
    name: 'Tunnel Webinaire & Masterclass Live',
    category: 'webinar',
    description: 'Inscrivez des centaines de participants à votre direct puis redirigez vers l\'offre spéciale.',
    previewImage: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600&auto=format&fit=crop&q=80',
    badge: '🎥 Masterclass',
    stepsCount: 3,
    conversionHighlight: '32.1% d\'inscrits en direct',
    defaultSteps: [
      {
        stepNumber: 1,
        name: 'Inscription Webinaire Live',
        slug: 'inscription-live',
        type: 'optin',
        stats: { visitors: 0, conversions: 0, conversionRate: 0 },
        blocks: createDefaultBlocksForStepType('optin', 'Inscription Webinaire Live')
      },
      {
        stepNumber: 2,
        name: 'Page de Redirection Offre Masterclass',
        slug: 'offre-masterclass',
        type: 'sales',
        stats: { visitors: 0, conversions: 0, conversionRate: 0 },
        blocks: createDefaultBlocksForStepType('sales', 'Offre Masterclass')
      },
      {
        stepNumber: 3,
        name: 'Remerciement & Accès Replay',
        slug: 'merci-replay',
        type: 'thankyou',
        stats: { visitors: 0, conversions: 0, conversionRate: 0 },
        blocks: createDefaultBlocksForStepType('thankyou', 'Accès Replay')
      }
    ]
  }
];

// Helper to format currency
export const formatCurrency = (amount: number, currency: string = 'FCFA'): string => {
  if (currency === 'FCFA') {
    return `${amount.toLocaleString('fr-FR')} FCFA`;
  }
  if (currency === 'EUR') {
    return `${amount.toLocaleString('fr-FR')} €`;
  }
  if (currency === 'USD') {
    return `$${amount.toLocaleString('en-US')}`;
  }
  return `${amount} ${currency}`;
};
