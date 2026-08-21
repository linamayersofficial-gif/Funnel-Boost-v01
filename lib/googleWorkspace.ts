import { getGoogleAccessToken } from './googleAuth';
import { 
  GoogleDriveFile, 
  GoogleCalendarEvent, 
  GoogleIntegrationState,
  FunnelAutomation,
  AutomationTrigger
} from '@/types/funnel';

export interface EmailTemplateVariables {
  customer_name?: string;
  product_name?: string;
  order_id?: string;
  amount?: string | number;
  download_link?: string;
  funnel_name?: string;
  step_name?: string;
  booking_date?: string;
  booking_time?: string;
  meet_link?: string;
  date?: string;
  [key: string]: any;
}

export const DEFAULT_EMAIL_TEMPLATES = {
  order_confirmation: {
    subject: 'Confirmation de votre commande #{{order_id}} - Funnel Boost',
    body: `Bonjour {{customer_name}},

Merci pour votre commande ! Votre paiement d'un montant de {{amount}} pour "{{product_name}}" a été validé avec succès.

Récapitulatif de la commande :
- Numéro de commande : #{{order_id}}
- Produit : {{product_name}}
- Montant : {{amount}}

Si votre produit inclut des fichiers numériques ou des accès, vous recevrez un email dédié avec votre lien de téléchargement sécurisé.

Besoin d'aide ? Répondez directement à cet email.

Cordialement,
L'équipe Funnel Boost`
  },
  product_delivery: {
    subject: 'Vos accès et fichiers pour : {{product_name}} 🚀',
    body: `Bonjour {{customer_name}},

Votre produit "{{product_name}}" est immédiatement disponible !

📁 Lien de téléchargement sécurisé Google Drive :
{{download_link}}

Cliquez sur le lien ci-dessus pour consulter et télécharger vos fichiers haute qualité directement sur votre appareil.

Ce lien vous est personnellement réservé.

Bonne utilisation et à très bientôt !

L'équipe Funnel Boost`
  },
  welcome: {
    subject: 'Bienvenue chez nous, {{customer_name}} ! 🎉',
    body: `Bonjour {{customer_name}},

Nous sommes ravis de vous compter parmi nous !

Vous venez de rejoindre notre communauté via "{{funnel_name}}". Nous allons vous partager nos meilleures stratégies, guides et ressources exclusives.

Restez attentif à vos emails, de belles opportunités arrivent très bientôt.

Bienvenue encore !`
  },
  appointment_confirmation: {
    subject: 'Confirmation de votre rendez-vous : {{booking_date}} à {{booking_time}}',
    body: `Bonjour {{customer_name}},

Votre rendez-vous a bien été confirmé dans notre agenda Google Calendar !

📅 Date : {{booking_date}}
⏰ Heure : {{booking_time}}
🔗 Lien de visioconférence : {{meet_link}}

Nous vous enverrons un rappel avant la session.

À très bientôt !`
  }
};

/**
 * Replace {{variable}} tags in templates
 */
export function renderEmailContent(templateText: string, variables: EmailTemplateVariables): string {
  let result = templateText;
  Object.keys(variables).forEach(key => {
    const value = variables[key] !== undefined && variables[key] !== null ? String(variables[key]) : '';
    const regex = new RegExp(`{{\\s*${key}\\s*}}`, 'gi');
    result = result.replace(regex, value);
  });
  return result;
}

/**
 * Create base64 RFC 2822 email payload for Gmail API
 */
function makeGmailRawEmail(to: string, from: string, subject: string, message: string): string {
  const utf8Subject = `=?utf-8?B?${typeof window !== 'undefined' ? btoa(unescape(encodeURIComponent(subject))) : Buffer.from(subject).toString('base64')}?=`;
  const emailLines = [
    `To: ${to}`,
    `From: ${from || 'me'}`,
    `Subject: ${utf8Subject}`,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
    '',
    message
  ];
  const email = emailLines.join('\r\n');
  
  // Base64url encode
  if (typeof window !== 'undefined') {
    return btoa(unescape(encodeURIComponent(email)))
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/=+$/, '');
  } else {
    return Buffer.from(email)
      .toString('base64')
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/=+$/, '');
  }
}

// ---------------- GMAIL API CLIENT ----------------

export const gmailService = {
  /**
   * Send an email using the Gmail REST API
   */
  sendEmail: async (params: {
    to: string;
    subject: string;
    body: string;
    fromEmail?: string;
    accessToken?: string;
  }): Promise<{ success: boolean; id?: string; error?: string }> => {
    const token = params.accessToken || getGoogleAccessToken();
    if (!token) {
      // Forward to backend proxy route if client has no direct token or wants server-side handling
      try {
        const res = await fetch('/api/google/gmail/send', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(params)
        });
        const data = await res.json();
        return data;
      } catch (err: any) {
        return { success: false, error: err.message || 'Échec de connexion Gmail' };
      }
    }

    try {
      const raw = makeGmailRawEmail(params.to, params.fromEmail || 'me', params.subject, params.body);
      const response = await fetch('https://gmail.googleapis.com/gmail/v1/users/me/messages/send', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ raw })
      });

      if (!response.ok) {
        const errJson = await response.json().catch(() => ({}));
        throw new Error(errJson?.error?.message || `Erreur HTTP ${response.status}`);
      }

      const result = await response.json();
      return { success: true, id: result.id };
    } catch (error: any) {
      console.error('Gmail send error:', error);
      return { success: false, error: error.message || 'Impossible d\'envoyer l\'email' };
    }
  }
};

// ---------------- GOOGLE DRIVE API CLIENT ----------------

export const driveService = {
  /**
   * List files from user's Google Drive
   */
  listFiles: async (params?: {
    query?: string;
    pageSize?: number;
    accessToken?: string;
  }): Promise<GoogleDriveFile[]> => {
    const token = params?.accessToken || getGoogleAccessToken();
    if (!token) {
      // Call server route fallback
      try {
        const res = await fetch('/api/google/drive/files');
        if (res.ok) {
          const data = await res.json();
          return data.files || [];
        }
      } catch (e) {
        console.warn('Drive fallback error:', e);
      }
      return [];
    }

    try {
      const q = params?.query 
        ? `trashed = false and name contains '${params.query.replace(/'/g, "\\'")}'` 
        : 'trashed = false';

      const fields = 'files(id, name, mimeType, thumbnailLink, iconLink, webViewLink, webContentLink, size, modifiedTime)';
      const url = `https://www.googleapis.com/drive/v3/files?q=${encodeURIComponent(q)}&pageSize=${params?.pageSize || 30}&fields=${encodeURIComponent(fields)}&orderBy=modifiedTime desc`;

      const response = await fetch(url, {
        headers: { Authorization: `Bearer ${token}` }
      });

      if (!response.ok) {
        const errJson = await response.json().catch(() => ({}));
        throw new Error(errJson?.error?.message || `Erreur Google Drive ${response.status}`);
      }

      const data = await response.json();
      return data.files || [];
    } catch (error) {
      console.error('Drive list error:', error);
      return [];
    }
  },

  /**
   * Make a file accessible or generate a shareable viewer/download link
   */
  createSecureShareLink: async (fileId: string, accessToken?: string): Promise<{
    url: string;
    downloadUrl: string;
    fileId: string;
  }> => {
    const token = accessToken || getGoogleAccessToken();
    const defaultUrl = `https://drive.google.com/file/d/${fileId}/view?usp=sharing`;
    const defaultDownloadUrl = `https://drive.google.com/uc?export=download&id=${fileId}`;

    if (!token) {
      return { url: defaultUrl, downloadUrl: defaultDownloadUrl, fileId };
    }

    try {
      // Request permission create for anyone with link (reader) so buyer can download
      await fetch(`https://www.googleapis.com/drive/v3/files/${fileId}/permissions`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          role: 'reader',
          type: 'anyone'
        })
      });

      // Get file webViewLink
      const fileRes = await fetch(`https://www.googleapis.com/drive/v3/files/${fileId}?fields=webViewLink,webContentLink`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (fileRes.ok) {
        const data = await fileRes.json();
        return {
          url: data.webViewLink || defaultUrl,
          downloadUrl: data.webContentLink || defaultDownloadUrl,
          fileId
        };
      }
    } catch (e) {
      console.warn('Could not set permissions, returning direct URL:', e);
    }

    return { url: defaultUrl, downloadUrl: defaultDownloadUrl, fileId };
  }
};

// ---------------- GOOGLE CALENDAR API CLIENT ----------------

export const calendarService = {
  /**
   * List upcoming events from primary Google Calendar
   */
  listEvents: async (params?: {
    timeMin?: string;
    timeMax?: string;
    maxResults?: number;
    accessToken?: string;
  }): Promise<GoogleCalendarEvent[]> => {
    const token = params?.accessToken || getGoogleAccessToken();
    if (!token) {
      try {
        const res = await fetch('/api/google/calendar/events');
        if (res.ok) {
          const data = await res.json();
          return data.events || [];
        }
      } catch (e) {
        console.warn('Calendar list fallback error:', e);
      }
      return [];
    }

    try {
      const timeMin = params?.timeMin || new Date().toISOString();
      const maxResults = params?.maxResults || 50;
      const url = `https://www.googleapis.com/calendar/v3/calendars/primary/events?timeMin=${encodeURIComponent(timeMin)}&singleEvents=true&orderBy=startTime&maxResults=${maxResults}`;

      const response = await fetch(url, {
        headers: { Authorization: `Bearer ${token}` }
      });

      if (!response.ok) {
        const errJson = await response.json().catch(() => ({}));
        throw new Error(errJson?.error?.message || 'Erreur Google Calendar');
      }

      const data = await response.json();
      return data.items || [];
    } catch (error) {
      console.error('Calendar list error:', error);
      return [];
    }
  },

  /**
   * Calculate available booking time slots for a given date based on calendar settings and busy times
   */
  getAvailableSlotsForDate: async (
    dateStr: string, // YYYY-MM-DD
    settings: GoogleIntegrationState['calendarSettings'],
    accessToken?: string
  ): Promise<{ time: string; startIso: string; endIso: string; isAvailable: boolean }[]> => {
    const token = accessToken || getGoogleAccessToken();
    
    // Parse target date
    const [year, month, day] = dateStr.split('-').map(Number);
    const targetDate = new Date(year, month - 1, day);
    const dayOfWeek = targetDate.getDay(); // 0 = Sunday, 1 = Mon ...

    // Check if day is in available days
    if (!settings.availableDays.includes(dayOfWeek)) {
      return [];
    }

    // Generate slots
    const [startH, startM] = (settings.startTime || '09:00').split(':').map(Number);
    const [endH, endM] = (settings.endTime || '18:00').split(':').map(Number);
    const duration = settings.slotDuration || 30;
    const buffer = settings.bufferTime || 10;
    const step = duration + buffer;

    const startMinutes = startH * 60 + startM;
    const endMinutes = endH * 60 + endM;

    // Fetch busy times if token available
    let busyRanges: { start: number; end: number }[] = [];

    if (token) {
      try {
        const dayStartIso = new Date(year, month - 1, day, 0, 0, 0).toISOString();
        const dayEndIso = new Date(year, month - 1, day, 23, 59, 59).toISOString();

        const freeBusyRes = await fetch('https://www.googleapis.com/calendar/v3/freeBusy', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            timeMin: dayStartIso,
            timeMax: dayEndIso,
            timeZone: settings.timezone || 'Africa/Abidjan',
            items: [{ id: 'primary' }]
          })
        });

        if (freeBusyRes.ok) {
          const fbData = await freeBusyRes.json();
          const busyList = fbData.calendars?.primary?.busy || [];
          busyRanges = busyList.map((b: any) => {
            const bStart = new Date(b.start);
            const bEnd = new Date(b.end);
            return {
              start: bStart.getHours() * 60 + bStart.getMinutes(),
              end: bEnd.getHours() * 60 + bEnd.getMinutes()
            };
          });
        }
      } catch (e) {
        console.warn('FreeBusy query warning:', e);
      }
    }

    const slots: { time: string; startIso: string; endIso: string; isAvailable: boolean }[] = [];

    for (let m = startMinutes; m + duration <= endMinutes; m += step) {
      const slotH = Math.floor(m / 60);
      const slotM = m % 60;
      const timeLabel = `${String(slotH).padStart(2, '0')}:${String(slotM).padStart(2, '0')}`;

      const slotStartDate = new Date(year, month - 1, day, slotH, slotM, 0);
      const slotEndDate = new Date(year, month - 1, day, slotH, slotM + duration, 0);

      // Check conflict
      const slotEndMin = m + duration;
      const isConflict = busyRanges.some(busy => {
        return (m < busy.end && slotEndMin > busy.start);
      });

      // Avoid slots in the past
      const now = new Date();
      const isPast = slotStartDate < now;

      slots.push({
        time: timeLabel,
        startIso: slotStartDate.toISOString(),
        endIso: slotEndDate.toISOString(),
        isAvailable: !isConflict && !isPast
      });
    }

    return slots;
  },

  /**
   * Create an event / appointment in Google Calendar
   */
  createAppointment: async (params: {
    summary: string;
    description?: string;
    startTime: string; // ISO string
    endTime: string; // ISO string
    attendeeEmail: string;
    attendeeName?: string;
    timezone?: string;
    accessToken?: string;
  }): Promise<{ success: boolean; event?: GoogleCalendarEvent; error?: string }> => {
    const token = params.accessToken || getGoogleAccessToken();
    if (!token) {
      try {
        const res = await fetch('/api/google/calendar/events', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(params)
        });
        const data = await res.json();
        return data;
      } catch (err: any) {
        return { success: false, error: err.message };
      }
    }

    try {
      const bodyPayload = {
        summary: params.summary,
        description: params.description || `Rendez-vous réservé via Funnel Boost avec ${params.attendeeName || params.attendeeEmail}`,
        start: {
          dateTime: params.startTime,
          timeZone: params.timezone || 'Africa/Abidjan'
        },
        end: {
          dateTime: params.endTime,
          timeZone: params.timezone || 'Africa/Abidjan'
        },
        attendees: [
          { email: params.attendeeEmail, displayName: params.attendeeName }
        ],
        conferenceData: {
          createRequest: {
            requestId: `fb-${Date.now()}`,
            conferenceSolutionKey: { type: 'hangoutsMeet' }
          }
        },
        reminders: {
          useDefault: false,
          overrides: [
            { method: 'email', minutes: 24 * 60 },
            { method: 'popup', minutes: 30 }
          ]
        }
      };

      const response = await fetch(
        'https://www.googleapis.com/calendar/v3/calendars/primary/events?conferenceDataVersion=1&sendUpdates=all',
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(bodyPayload)
        }
      );

      if (!response.ok) {
        const errJson = await response.json().catch(() => ({}));
        throw new Error(errJson?.error?.message || 'Erreur lors de la création Google Calendar');
      }

      const event = await response.json();
      return { success: true, event };
    } catch (error: any) {
      console.error('Calendar create event error:', error);
      return { success: false, error: error.message || 'Impossible de créer le rendez-vous' };
    }
  }
};

// ---------------- AUTOMATIONS RUNNER ENGINE ----------------

export const automationEngine = {
  /**
   * Run all matching automations for a given trigger in a funnel
   */
  trigger: async (
    trigger: AutomationTrigger | string,
    payload: {
      funnelId: string;
      funnelName?: string;
      customerName: string;
      customerEmail: string;
      customerPhone?: string;
      productName?: string;
      orderId?: string;
      amount?: string | number;
      currency?: string;
      driveFileId?: string;
      bookingDate?: string;
      bookingTime?: string;
      bookingStartIso?: string;
      bookingEndIso?: string;
      meetLink?: string;
    },
    automationsList?: FunnelAutomation[]
  ): Promise<{ executed: number; results: any[] }> => {
    // 1. Find matching automations
    let automations = automationsList || [];
    if (automations.length === 0 && typeof window !== 'undefined') {
      try {
        const raw = localStorage.getItem(`fb_funnel_automations_${payload.funnelId}`);
        if (raw) automations = JSON.parse(raw);
      } catch (e) {
        console.warn('Failed to load local automations:', e);
      }
    }

    const matching = automations.filter(a => a.isActive && a.trigger === trigger);
    const results: any[] = [];

    // If no explicit local automations are defined, execute default workspace action
    if (matching.length === 0) {
      if (trigger === 'order_completed') {
        try {
          const body = renderEmailContent(DEFAULT_EMAIL_TEMPLATES.order_confirmation.body, {
            customer_name: payload.customerName,
            product_name: payload.productName || 'Pack VIP',
            order_id: payload.orderId || 'CMD-001',
            amount: payload.amount ? String(payload.amount) : '25 000 FCFA',
            download_link: payload.driveFileId ? `https://drive.google.com/file/d/${payload.driveFileId}/view?usp=sharing` : ''
          });
          const res = await gmailService.sendEmail({
            to: payload.customerEmail,
            subject: `Confirmation de votre commande #${payload.orderId || '001'} 🎉`,
            body
          });
          results.push({ action: 'send_gmail', success: res.success });
        } catch (e) {
          console.warn('Default order automation error:', e);
        }
      } else if (trigger === 'optin_submitted') {
        try {
          const body = renderEmailContent(DEFAULT_EMAIL_TEMPLATES.welcome.body, {
            customer_name: payload.customerName,
            funnel_name: payload.funnelName || 'Funnel Boost'
          });
          const res = await gmailService.sendEmail({
            to: payload.customerEmail,
            subject: 'Bienvenue dans Funnel Boost ! 🚀',
            body
          });
          results.push({ action: 'send_gmail', success: res.success });
        } catch (e) {
          console.warn('Default optin automation error:', e);
        }
      }
    }

    for (const auto of matching) {
      for (const action of auto.actions) {
        try {
          if (action.type === 'send_gmail') {
            // Render template
            const rawSubject = action.config.emailSubject || DEFAULT_EMAIL_TEMPLATES.order_confirmation.subject;
            const rawBody = action.config.emailBody || DEFAULT_EMAIL_TEMPLATES.order_confirmation.body;

            const subject = renderEmailContent(rawSubject, {
              customer_name: payload.customerName,
              product_name: payload.productName || 'Produit',
              order_id: payload.orderId || 'CMD-001',
              amount: payload.amount ? `${payload.amount} ${payload.currency || 'FCFA'}` : '',
              download_link: payload.driveFileId ? `https://drive.google.com/file/d/${payload.driveFileId}/view?usp=sharing` : '',
              booking_date: payload.bookingDate || '',
              booking_time: payload.bookingTime || '',
              meet_link: payload.meetLink || 'https://meet.google.com',
              funnel_name: payload.funnelName || 'Tunnel Boost'
            });

            const body = renderEmailContent(rawBody, {
              customer_name: payload.customerName,
              product_name: payload.productName || 'Produit',
              order_id: payload.orderId || 'CMD-001',
              amount: payload.amount ? `${payload.amount} ${payload.currency || 'FCFA'}` : '',
              download_link: payload.driveFileId ? `https://drive.google.com/file/d/${payload.driveFileId}/view?usp=sharing` : '',
              booking_date: payload.bookingDate || '',
              booking_time: payload.bookingTime || '',
              meet_link: payload.meetLink || 'https://meet.google.com',
              funnel_name: payload.funnelName || 'Tunnel Boost'
            });

            const res = await gmailService.sendEmail({
              to: payload.customerEmail,
              subject,
              body
            });

            results.push({ action: 'send_gmail', success: res.success, to: payload.customerEmail, id: res.id });
          } else if (action.type === 'deliver_drive_product') {
            const fileId = action.config.driveFileId || payload.driveFileId;
            if (fileId) {
              const linkRes = await driveService.createSecureShareLink(fileId);
              
              // Automatically send delivery email with secure download link
              const body = renderEmailContent(DEFAULT_EMAIL_TEMPLATES.product_delivery.body, {
                customer_name: payload.customerName,
                product_name: payload.productName || 'Votre produit numérique',
                download_link: linkRes.url || linkRes.downloadUrl,
                order_id: payload.orderId || 'CMD-001'
              });

              await gmailService.sendEmail({
                to: payload.customerEmail,
                subject: renderEmailContent(DEFAULT_EMAIL_TEMPLATES.product_delivery.subject, { product_name: payload.productName || 'Produit' }),
                body
              });

              results.push({ action: 'deliver_drive_product', success: true, url: linkRes.url });
            }
          } else if (action.type === 'create_calendar_event') {
            if (payload.bookingStartIso && payload.bookingEndIso) {
              const calRes = await calendarService.createAppointment({
                summary: action.config.calendarTitle || `Rendez-vous Coaching - ${payload.customerName}`,
                description: action.config.calendarNotes || `Réservation confirmée avec ${payload.customerName} (${payload.customerPhone || ''})`,
                startTime: payload.bookingStartIso,
                endTime: payload.bookingEndIso,
                attendeeEmail: payload.customerEmail,
                attendeeName: payload.customerName
              });

              results.push({ action: 'create_calendar_event', success: calRes.success, eventId: calRes.event?.id });
            }
          }
        } catch (actionErr) {
          console.error(`Action error in automation ${auto.id}:`, actionErr);
          results.push({ action: action.type, success: false, error: String(actionErr) });
        }
      }
    }

    return { executed: matching.length || results.length, results };
  },

  /**
   * Helper alias for executing a trigger with common payload parameters
   */
  executeTrigger: async (
    trigger: AutomationTrigger | string,
    payload: {
      funnelId: string;
      funnelName?: string;
      customerName: string;
      customerEmail: string;
      customerPhone?: string;
      productName?: string;
      orderId?: string;
      amount?: string | number;
      currency?: string;
      driveFileId?: string;
      bookingDate?: string;
      bookingTime?: string;
      bookingStartIso?: string;
      bookingEndIso?: string;
      meetLink?: string;
    }
  ): Promise<{ actionsExecuted: number; results: any[] }> => {
    const res = await automationEngine.trigger(trigger, payload);
    return { actionsExecuted: res.executed, results: res.results };
  }
};
