import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  try {
    const authHeader = req.headers.get('Authorization');
    const token = authHeader?.replace('Bearer ', '');
    const { searchParams } = new URL(req.url);
    const timeMin = searchParams.get('timeMin') || new Date().toISOString();

    if (!token) {
      return NextResponse.json({
        connected: false,
        events: []
      });
    }

    const url = `https://www.googleapis.com/calendar/v3/calendars/primary/events?timeMin=${encodeURIComponent(timeMin)}&singleEvents=true&orderBy=startTime&maxResults=50`;

    const res = await fetch(url, {
      headers: { Authorization: `Bearer ${token}` }
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      return NextResponse.json({ error: err?.error?.message || 'Erreur Google Calendar' }, { status: res.status });
    }

    const data = await res.json();
    return NextResponse.json({
      connected: true,
      events: data.items || []
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Erreur Calendar' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const authHeader = req.headers.get('Authorization');
    const token = authHeader?.replace('Bearer ', '');
    const body = await req.json();
    const { summary, description, startTime, endTime, attendeeEmail, attendeeName, timezone, accessToken } = body;

    const activeToken = token || accessToken;

    if (!summary || !startTime || !endTime || !attendeeEmail) {
      return NextResponse.json(
        { error: 'Paramètres manquants: summary, startTime, endTime, attendeeEmail sont requis.' },
        { status: 400 }
      );
    }

    if (!activeToken) {
      // Mock creation when Google is not connected yet
      return NextResponse.json({
        success: true,
        mock: true,
        message: 'Rendez-vous créé en mode démonstration.',
        event: {
          id: `cal-evt-${Date.now()}`,
          summary,
          description,
          start: { dateTime: startTime, timeZone: timezone || 'Africa/Abidjan' },
          end: { dateTime: endTime, timeZone: timezone || 'Africa/Abidjan' },
          hangoutLink: 'https://meet.google.com/xyz-demo-call',
          htmlLink: 'https://calendar.google.com'
        }
      });
    }

    const bodyPayload = {
      summary,
      description: description || `Rendez-vous réservé via Funnel Boost avec ${attendeeName || attendeeEmail}`,
      start: {
        dateTime: startTime,
        timeZone: timezone || 'Africa/Abidjan'
      },
      end: {
        dateTime: endTime,
        timeZone: timezone || 'Africa/Abidjan'
      },
      attendees: [
        { email: attendeeEmail, displayName: attendeeName }
      ],
      conferenceData: {
        createRequest: {
          requestId: `fb-api-${Date.now()}`,
          conferenceSolutionKey: { type: 'hangoutsMeet' }
        }
      },
      reminders: {
        useDefault: false,
        overrides: [
          { method: 'email', minutes: 1440 },
          { method: 'popup', minutes: 30 }
        ]
      }
    };

    const response = await fetch(
      'https://www.googleapis.com/calendar/v3/calendars/primary/events?conferenceDataVersion=1&sendUpdates=all',
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${activeToken}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(bodyPayload)
      }
    );

    if (!response.ok) {
      const err = await response.json().catch(() => ({}));
      return NextResponse.json({ error: err?.error?.message || 'Erreur API Calendar' }, { status: response.status });
    }

    const event = await response.json();
    return NextResponse.json({ success: true, event });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Erreur serveur Calendar' }, { status: 500 });
  }
}
