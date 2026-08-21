import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const authHeader = req.headers.get('Authorization');
    const token = authHeader?.replace('Bearer ', '');
    const body = await req.json();
    const { date, settings, accessToken } = body;

    const activeToken = token || accessToken;

    if (!date) {
      return NextResponse.json({ error: 'La date (YYYY-MM-DD) est requise' }, { status: 400 });
    }

    const config = settings || {
      availableDays: [1, 2, 3, 4, 5],
      startTime: '09:00',
      endTime: '18:00',
      slotDuration: 30,
      bufferTime: 10,
      timezone: 'Africa/Abidjan'
    };

    const [year, month, day] = date.split('-').map(Number);
    const targetDate = new Date(year, month - 1, day);
    const dayOfWeek = targetDate.getDay();

    if (!config.availableDays.includes(dayOfWeek)) {
      return NextResponse.json({ slots: [] });
    }

    const [startH, startM] = (config.startTime || '09:00').split(':').map(Number);
    const [endH, endM] = (config.endTime || '18:00').split(':').map(Number);
    const duration = config.slotDuration || 30;
    const buffer = config.bufferTime || 10;
    const step = duration + buffer;

    const startMinutes = startH * 60 + startM;
    const endMinutes = endH * 60 + endM;

    let busyRanges: { start: number; end: number }[] = [];

    if (activeToken) {
      try {
        const dayStartIso = new Date(year, month - 1, day, 0, 0, 0).toISOString();
        const dayEndIso = new Date(year, month - 1, day, 23, 59, 59).toISOString();

        const freeBusyRes = await fetch('https://www.googleapis.com/calendar/v3/freeBusy', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${activeToken}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            timeMin: dayStartIso,
            timeMax: dayEndIso,
            timeZone: config.timezone,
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
        console.warn('FreeBusy server error:', e);
      }
    }

    const slots = [];
    const now = new Date();

    for (let m = startMinutes; m + duration <= endMinutes; m += step) {
      const slotH = Math.floor(m / 60);
      const slotM = m % 60;
      const timeLabel = `${String(slotH).padStart(2, '0')}:${String(slotM).padStart(2, '0')}`;

      const slotStartDate = new Date(year, month - 1, day, slotH, slotM, 0);
      const slotEndDate = new Date(year, month - 1, day, slotH, slotM + duration, 0);

      const slotEndMin = m + duration;
      const isConflict = busyRanges.some(busy => {
        return (m < busy.end && slotEndMin > busy.start);
      });

      const isPast = slotStartDate < now;

      slots.push({
        time: timeLabel,
        startIso: slotStartDate.toISOString(),
        endIso: slotEndDate.toISOString(),
        isAvailable: !isConflict && !isPast
      });
    }

    return NextResponse.json({ slots });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Erreur disponibilité' }, { status: 500 });
  }
}
