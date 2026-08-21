export type StepType = 
  | 'landing' 
  | 'optin' 
  | 'sales' 
  | 'checkout' 
  | 'upsell' 
  | 'thankyou';

export type CurrencyType = 'FCFA' | 'EUR' | 'USD';

export type PaymentMethod = 
  | 'orange_money' 
  | 'mtn_momo' 
  | 'wave' 
  | 'chariow' 
  | 'card' 
  | 'paypal';

export interface BlockStyle {
  backgroundColor?: string;
  textColor?: string;
  fontSize?: 'sm' | 'base' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl' | '5xl';
  fontWeight?: 'normal' | 'medium' | 'semibold' | 'bold' | 'extrabold';
  textAlign?: 'left' | 'center' | 'right' | 'justify';
  borderRadius?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
  paddingY?: number; // rem or tailwind scale
  paddingX?: number;
  marginTop?: number;
  marginBottom?: number;
  shadow?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  borderColor?: string;
  borderWidth?: number;
  opacity?: number;
}

export type BlockType = 
  | 'section'
  | 'container'
  | 'grid-2'
  | 'spacer'
  | 'divider'
  | 'heading'
  | 'text'
  | 'image'
  | 'video'
  | 'button'
  | 'badge'
  | 'optin-form'
  | 'benefits-aida'
  | 'pricing-card'
  | 'testimonials'
  | 'faq'
  | 'guarantee'
  | 'countdown'
  | 'checkout-box'
  | 'upsell-card'
  | 'booking';

export interface PageBlock {
  id: string;
  type: BlockType;
  content: Record<string, any>;
  style: BlockStyle;
  responsive?: {
    hideMobile?: boolean;
    hideDesktop?: boolean;
  };
}

export interface FunnelStep {
  id: string;
  funnelId: string;
  stepNumber: number;
  name: string;
  slug: string;
  type: StepType;
  blocks: PageBlock[];
  nextStepId?: string;
  upsellNoStepId?: string; // For downsell or alternative path
  settings?: {
    pageTitle?: string;
    metaDescription?: string;
    formAction?: string;
    formRedirectStepId?: string;
    buttonAction?: string;
    buttonRedirectStepId?: string;
    buttonExternalUrl?: string;
  };
  stats: {
    visitors: number;
    conversions: number;
    conversionRate: number;
  };
}

export interface Funnel {
  id: string;
  name: string;
  slug: string;
  description: string;
  objective: 'leads' | 'sales' | 'calls' | 'signup' | 'custom';
  status: 'draft' | 'published';
  currency: CurrencyType;
  steps: FunnelStep[];
  domain: string;
  customDomain?: string;
  favicon?: string;
  seoTitle?: string;
  seoDescription?: string;
  createdAt: string;
  updatedAt: string;
  automations?: FunnelAutomation[];
  stats: {
    visitors: number;
    leads: number;
    sales: number;
    revenue: number;
    conversionRate: number;
  };
}

export interface Contact {
  id: string;
  name: string;
  email: string;
  phone: string;
  sourceTunnelId: string;
  sourceTunnelName: string;
  sourceStep: string;
  tags: string[];
  createdAt: string;
  status: 'active' | 'converted';
  totalSpent: number;
  notes?: string;
  funnelName?: string;
  stepName?: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  image: string;
  price: number;
  currency: CurrencyType;
  paymentType: 'one_time' | 'subscription' | 'installment';
  funnelId?: string;
  salesCount: number;
  revenue: number;
  stock?: 'unlimited' | number;
  features?: string[];
  // Google Drive Digital Product Delivery
  driveFileId?: string;
  driveFileName?: string;
  driveFileUrl?: string;
  driveFileType?: string;
  driveFileSize?: string;
  driveThumbnailUrl?: string;
}

export interface GoogleIntegrationState {
  connected: boolean;
  email: string | null;
  name: string | null;
  photoUrl: string | null;
  accessToken: string | null;
  services: {
    gmail: boolean;
    drive: boolean;
    calendar: boolean;
  };
  calendarSettings: {
    availableDays: number[]; // 1 = Monday, 5 = Friday
    startTime: string; // "09:00"
    endTime: string; // "18:00"
    slotDuration: number; // in minutes (30, 45, 60)
    bufferTime: number; // in minutes (10)
    timezone: string; // "Africa/Abidjan", "Africa/Dakar", etc.
  };
}

export type AutomationTrigger = 
  | 'payment_confirmed' 
  | 'contact_created' 
  | 'form_submitted' 
  | 'appointment_booked';

export type AutomationActionType = 
  | 'send_gmail' 
  | 'deliver_drive_product' 
  | 'create_calendar_event';

export interface AutomationAction {
  id: string;
  type: AutomationActionType;
  config: {
    emailSubject?: string;
    emailBody?: string;
    emailTemplate?: 'order_confirmation' | 'product_delivery' | 'welcome' | 'appointment_confirmation' | 'custom';
    driveFileId?: string;
    driveFileName?: string;
    driveFileUrl?: string;
    calendarTitle?: string;
    calendarDuration?: number;
    calendarNotes?: string;
  };
}

export interface FunnelAutomation {
  id: string;
  funnelId: string;
  name: string;
  trigger: AutomationTrigger;
  actions: AutomationAction[];
  isActive: boolean;
  createdAt: string;
  lastRun?: string;
  executionCount: number;
}

export interface GoogleCalendarEvent {
  id: string;
  summary: string;
  description?: string;
  start: { dateTime: string; timeZone?: string };
  end: { dateTime: string; timeZone?: string };
  attendees?: { email: string; displayName?: string }[];
  hangoutLink?: string;
  htmlLink?: string;
}

export interface GoogleDriveFile {
  id: string;
  name: string;
  mimeType: string;
  thumbnailLink?: string;
  iconLink?: string;
  webViewLink?: string;
  webContentLink?: string;
  size?: string;
  modifiedTime?: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  product: string;
  amount: number;
  currency: CurrencyType;
  paymentMethod: PaymentMethod;
  status: 'paid' | 'pending' | 'refunded';
  createdAt: string;
  funnelId: string;
  funnelName: string;
  stepName: string;
  hasOrderBump?: boolean;
  hasUpsell?: boolean;
}

export interface Template {
  id: string;
  name: string;
  category: 'ecommerce' | 'coaching' | 'leadgen' | 'services' | 'webinar';
  description: string;
  previewImage: string;
  badge: string;
  stepsCount: number;
  conversionHighlight: string;
  defaultSteps: Omit<FunnelStep, 'id' | 'funnelId'>[];
}

export interface UserProfile {
  name: string;
  email: string;
  avatar: string;
  role: string;
  plan: 'Starter' | 'Pro' | 'Enterprise';
  company?: string;
  phone?: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  type: 'sale' | 'lead' | 'system' | 'funnel';
}
