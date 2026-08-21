import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { Funnel, FunnelStep, Contact, Order, Product, UserProfile } from '@/types/funnel';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

let supabaseInstance: SupabaseClient | null = null;

export const isSupabaseConfigured = (): boolean => {
  return Boolean(
    supabaseUrl && 
    supabaseAnonKey && 
    supabaseUrl.startsWith('https://') && 
    !supabaseUrl.includes('placeholder')
  );
};

export const getSupabaseClient = (): SupabaseClient | null => {
  if (!isSupabaseConfigured()) {
    return null;
  }
  if (!supabaseInstance) {
    supabaseInstance = createClient(supabaseUrl, supabaseAnonKey);
  }
  return supabaseInstance;
};

/**
 * Service pour la synchronisation des données Supabase
 */
export const supabaseService = {
  // --- Tunnels (Funnels) ---
  async fetchFunnels(): Promise<Funnel[] | null> {
    const client = getSupabaseClient();
    if (!client) return null;

    try {
      const { data: funnelsData, error: funnelsError } = await client
        .from('funnels')
        .select(`
          *,
          funnel_steps (*)
        `)
        .order('created_at', { ascending: false });

      if (funnelsError) {
        console.warn('Supabase fetchFunnels error:', funnelsError);
        return null;
      }

      if (!funnelsData || funnelsData.length === 0) return [];

      return funnelsData.map((f: any) => ({
        id: f.id,
        name: f.name,
        slug: f.slug,
        description: f.description || '',
        objective: f.objective || 'sales',
        status: f.status || 'draft',
        currency: f.currency || 'FCFA',
        domain: f.domain || '',
        customDomain: f.custom_domain,
        favicon: f.favicon,
        seoTitle: f.seo_title,
        seoDescription: f.seo_description,
        stats: f.stats || { visitors: 0, leads: 0, sales: 0, revenue: 0, conversionRate: 0 },
        createdAt: f.created_at,
        updatedAt: f.updated_at,
        steps: (f.funnel_steps || [])
          .sort((a: any, b: any) => a.step_number - b.step_number)
          .map((s: any) => ({
            id: s.id,
            stepNumber: s.step_number,
            name: s.name,
            slug: s.slug,
            type: s.type,
            blocks: s.blocks || [],
            nextStepId: s.next_step_id,
            upsellNoStepId: s.upsell_no_step_id,
            settings: s.settings || {},
            stats: s.stats || { visitors: 0, conversions: 0, conversionRate: 0 }
          }))
      }));
    } catch (err) {
      console.warn('Erreur lors du chargement des tunnels depuis Supabase:', err);
      return null;
    }
  },

  async saveFunnel(funnel: Funnel, userId?: string): Promise<boolean> {
    const client = getSupabaseClient();
    if (!client) return false;

    try {
      // Upsert funnel
      const { error: funnelError } = await client
        .from('funnels')
        .upsert({
          id: funnel.id,
          name: funnel.name,
          slug: funnel.slug,
          description: funnel.description,
          objective: funnel.objective,
          status: funnel.status,
          currency: funnel.currency,
          domain: funnel.domain,
          custom_domain: funnel.customDomain,
          favicon: funnel.favicon,
          seo_title: funnel.seoTitle,
          seo_description: funnel.seoDescription,
          stats: funnel.stats,
          user_id: userId || (await client.auth.getUser()).data.user?.id
        });

      if (funnelError) {
        console.warn('Erreur upsert funnel:', funnelError);
        return false;
      }

      // Upsert steps
      if (funnel.steps && funnel.steps.length > 0) {
        const stepsPayload = funnel.steps.map(step => ({
          id: step.id,
          funnel_id: funnel.id,
          step_number: step.stepNumber,
          name: step.name,
          slug: step.slug,
          type: step.type,
          blocks: step.blocks,
          next_step_id: step.nextStepId || null,
          upsell_no_step_id: step.upsellNoStepId || null,
          settings: step.settings,
          stats: step.stats
        }));

        const { error: stepsError } = await client
          .from('funnel_steps')
          .upsert(stepsPayload);

        if (stepsError) {
          console.warn('Erreur upsert funnel steps:', stepsError);
        }
      }

      return true;
    } catch (err) {
      console.warn('Erreur saveFunnel Supabase:', err);
      return false;
    }
  },

  async deleteFunnel(funnelId: string): Promise<boolean> {
    const client = getSupabaseClient();
    if (!client) return false;

    try {
      const { error } = await client.from('funnels').delete().eq('id', funnelId);
      return !error;
    } catch (err) {
      console.warn('Erreur deleteFunnel Supabase:', err);
      return false;
    }
  },

  // --- Contacts ---
  async fetchContacts(): Promise<Contact[] | null> {
    const client = getSupabaseClient();
    if (!client) return null;

    try {
      const { data, error } = await client
        .from('contacts')
        .select('*')
        .order('created_at', { ascending: false });

      if (error || !data) return null;

      return data.map((c: any) => ({
        id: c.id,
        name: c.name,
        email: c.email,
        phone: c.phone || '',
        sourceTunnelId: c.funnel_id || c.source_tunnel_id || 'funnel-1',
        sourceTunnelName: c.source_tunnel_name || '',
        sourceStep: c.source_step || '',
        tags: c.tags || [],
        status: c.status || 'active',
        totalSpent: Number(c.total_spent || 0),
        notes: c.notes || '',
        createdAt: c.created_at,
        funnelName: c.source_tunnel_name,
        stepName: c.source_step
      }));
    } catch (err) {
      console.warn('Erreur fetchContacts Supabase:', err);
      return null;
    }
  },

  async saveContact(contact: Contact): Promise<boolean> {
    const client = getSupabaseClient();
    if (!client) return false;

    try {
      const { error } = await client.from('contacts').upsert({
        id: contact.id,
        name: contact.name,
        email: contact.email,
        phone: contact.phone,
        source_tunnel_name: contact.sourceTunnelName,
        source_step: contact.sourceStep,
        tags: contact.tags,
        status: contact.status,
        total_spent: contact.totalSpent,
        notes: contact.notes
      });
      return !error;
    } catch (err) {
      console.warn('Erreur saveContact Supabase:', err);
      return false;
    }
  },

  // --- Commandes (Orders) ---
  async fetchOrders(): Promise<Order[] | null> {
    const client = getSupabaseClient();
    if (!client) return null;

    try {
      const { data, error } = await client
        .from('orders')
        .select('*')
        .order('created_at', { ascending: false });

      if (error || !data) return null;

      return data.map((o: any) => ({
        id: o.id,
        orderNumber: o.order_number,
        customerName: o.customer_name,
        customerEmail: o.customer_email,
        customerPhone: o.customer_phone || '',
        product: o.product_name || o.product || 'Produit',
        amount: Number(o.amount || 0),
        currency: o.currency || 'FCFA',
        paymentMethod: o.payment_method,
        status: o.status,
        funnelId: o.funnel_id || 'funnel-1',
        funnelName: o.funnel_name || '',
        stepName: o.step_name || '',
        hasOrderBump: Boolean(o.has_order_bump),
        hasUpsell: Boolean(o.has_upsell),
        createdAt: o.created_at
      }));
    } catch (err) {
      console.warn('Erreur fetchOrders Supabase:', err);
      return null;
    }
  },

  async saveOrder(order: Order): Promise<boolean> {
    const client = getSupabaseClient();
    if (!client) return false;

    try {
      const { error } = await client.from('orders').upsert({
        id: order.id,
        order_number: order.orderNumber,
        customer_name: order.customerName,
        customer_email: order.customerEmail,
        customer_phone: order.customerPhone,
        product_name: order.product,
        amount: order.amount,
        currency: order.currency,
        payment_method: order.paymentMethod,
        status: order.status,
        funnel_id: order.funnelId,
        funnel_name: order.funnelName,
        step_name: order.stepName,
        has_order_bump: order.hasOrderBump,
        has_upsell: order.hasUpsell
      });
      return !error;
    } catch (err) {
      console.warn('Erreur saveOrder Supabase:', err);
      return false;
    }
  },

  // --- Produits (Products) ---
  async fetchProducts(): Promise<Product[] | null> {
    const client = getSupabaseClient();
    if (!client) return null;

    try {
      const { data, error } = await client
        .from('products')
        .select('*')
        .order('created_at', { ascending: false });

      if (error || !data) return null;

      return data.map((p: any) => ({
        id: p.id,
        name: p.name,
        description: p.description || '',
        image: p.image || '',
        price: Number(p.price || 0),
        currency: p.currency || 'FCFA',
        paymentType: p.payment_type || 'one_time',
        salesCount: p.sales_count || 0,
        revenue: Number(p.revenue || 0),
        stock: p.stock || 'unlimited',
        features: p.features || [],
        driveFileId: p.drive_file_id,
        driveFileName: p.drive_file_name,
        driveFileUrl: p.drive_file_url,
        driveFileType: p.drive_file_type,
        driveFileSize: p.drive_file_size,
        driveThumbnailUrl: p.drive_thumbnail_url
      }));
    } catch (err) {
      console.warn('Erreur fetchProducts Supabase:', err);
      return null;
    }
  },

  async saveProduct(product: Product): Promise<boolean> {
    const client = getSupabaseClient();
    if (!client) return false;

    try {
      const { error } = await client.from('products').upsert({
        id: product.id,
        name: product.name,
        description: product.description,
        image: product.image,
        price: product.price,
        currency: product.currency,
        payment_type: product.paymentType,
        sales_count: product.salesCount,
        revenue: product.revenue,
        stock: product.stock,
        features: product.features,
        drive_file_id: product.driveFileId,
        drive_file_name: product.driveFileName,
        drive_file_url: product.driveFileUrl,
        drive_file_type: product.driveFileType,
        drive_file_size: product.driveFileSize,
        drive_thumbnail_url: product.driveThumbnailUrl
      });
      return !error;
    } catch (err) {
      console.warn('Erreur saveProduct Supabase:', err);
      return false;
    }
  },

  // --- Google Integrations ---
  async fetchGoogleIntegration(userId?: string) {
    const client = getSupabaseClient();
    if (!client) return null;

    try {
      let query = client.from('google_integrations').select('*').limit(1);
      if (userId) query = query.eq('user_id', userId);
      const { data, error } = await query;
      if (error || !data || data.length === 0) return null;
      return data[0];
    } catch (err) {
      console.warn('Erreur fetchGoogleIntegration Supabase:', err);
      return null;
    }
  },

  async saveGoogleIntegration(data: {
    userId?: string;
    googleAccountEmail: string;
    googleAccountName?: string;
    avatarUrl?: string;
    accessToken?: string;
    refreshToken?: string;
    scopes?: string[];
    calendarSettings?: any;
  }) {
    const client = getSupabaseClient();
    if (!client) return false;

    try {
      const { error } = await client.from('google_integrations').upsert({
        user_id: data.userId || 'default-user',
        provider: 'google',
        google_account_email: data.googleAccountEmail,
        google_account_name: data.googleAccountName,
        avatar_url: data.avatarUrl,
        access_token: data.accessToken,
        refresh_token: data.refreshToken,
        scopes: data.scopes,
        calendar_settings: data.calendarSettings,
        updated_at: new Date().toISOString()
      }, { onConflict: 'user_id' });
      return !error;
    } catch (err) {
      console.warn('Erreur saveGoogleIntegration Supabase:', err);
      return false;
    }
  }
};
