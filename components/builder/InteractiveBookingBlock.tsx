'use client';

import React, { useState, useEffect } from 'react';
import { 
  Calendar as CalendarIcon, 
  Clock, 
  Video, 
  CheckCircle2, 
  User, 
  Mail, 
  Phone, 
  FileText, 
  ArrowRight, 
  Loader2, 
  Sparkles,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  ShieldCheck
} from 'lucide-react';
import { calendarService, gmailService } from '@/lib/googleWorkspace';
import { getStoredGoogleState } from '@/lib/googleAuth';

interface InteractiveBookingBlockProps {
  content: any;
  style: any;
  isInteractive?: boolean;
  onTriggerAction?: (actionType: string, payload?: any) => void;
}

export const InteractiveBookingBlock: React.FC<InteractiveBookingBlockProps> = ({
  content,
  style,
  isInteractive = false,
  onTriggerAction
}) => {
  const [selectedDate, setSelectedDate] = useState<string>(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    if (tomorrow.getDay() === 0) tomorrow.setDate(tomorrow.getDate() + 1);
    const yyyy = tomorrow.getFullYear();
    const mm = String(tomorrow.getMonth() + 1).padStart(2, '0');
    const dd = String(tomorrow.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  });
  const [selectedSlot, setSelectedSlot] = useState<any | null>(null);
  const [availableSlots, setAvailableSlots] = useState<any[]>([]);
  const [isLoadingSlots, setIsLoadingSlots] = useState(false);
  const [currentMonthIndex, setCurrentMonthIndex] = useState(0); // 0 = current month

  // Booking Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState<any | null>(null);
  const [bookingError, setBookingError] = useState<string | null>(null);

  // Fetch slots whenever selectedDate changes
  useEffect(() => {
    if (!selectedDate) return;

    const fetchSlots = async () => {
      setIsLoadingSlots(true);
      setSelectedSlot(null);
      setBookingError(null);

      try {
        const googleState = getStoredGoogleState();
        const settings = googleState.calendarSettings || {
          availableDays: [1, 2, 3, 4, 5],
          startTime: '09:00',
          endTime: '18:00',
          slotDuration: content.durationMinutes || 30,
          bufferTime: 10,
          timezone: 'Africa/Abidjan'
        };

        const slots = await calendarService.getAvailableSlotsForDate(
          selectedDate, 
          {
            ...settings,
            slotDuration: content.durationMinutes || settings.slotDuration || 30
          }
        );

        // Fallback default slots if not returned
        if (!slots || slots.length === 0) {
          const [y, m, d] = selectedDate.split('-').map(Number);
          const fallbackTimes = ['09:30', '10:15', '11:00', '14:00', '14:45', '15:30', '16:15'];
          const generated = fallbackTimes.map(t => {
            const [h, min] = t.split(':').map(Number);
            const sDate = new Date(y, m - 1, d, h, min, 0);
            const eDate = new Date(y, m - 1, d, h, min + (content.durationMinutes || 30), 0);
            return {
              time: t,
              startIso: sDate.toISOString(),
              endIso: eDate.toISOString(),
              isAvailable: true
            };
          });
          setAvailableSlots(generated);
        } else {
          setAvailableSlots(slots);
        }
      } catch (err) {
        console.error('Error fetching calendar slots:', err);
      } finally {
        setIsLoadingSlots(false);
      }
    };

    fetchSlots();
  }, [selectedDate, content.durationMinutes]);

  // Handle Form Submit
  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !selectedSlot) return;

    setIsSubmitting(true);
    setBookingError(null);

    try {
      // 1. Create real Google Calendar appointment
      const calRes = await calendarService.createAppointment({
        summary: `${content.title || 'Session Stratégique'} - ${name}`,
        description: `Rendez-vous réservé via Funnel Boost.\nClient: ${name}\nEmail: ${email}\nTéléphone: ${phone}\nNotes: ${notes || 'Aucune'}`,
        startTime: selectedSlot.startIso,
        endTime: selectedSlot.endIso,
        attendeeEmail: email,
        attendeeName: name
      });

      const meetLink = calRes.event?.hangoutLink || 'https://meet.google.com/funnel-boost-room';

      // 2. Send automated Gmail confirmation
      await gmailService.sendEmail({
        to: email,
        subject: `Confirmation de votre rendez-vous : ${selectedDate} à ${selectedSlot.time}`,
        body: `Bonjour ${name},

Votre session "${content.title || 'Appel Stratégique'}" est bien confirmée !

📅 Date : ${selectedDate}
⏰ Heure : ${selectedSlot.time} (GMT / Heure Afrique de l'Ouest)
⏳ Durée : ${content.durationMinutes || 30} minutes
📹 Lien Google Meet : ${meetLink}

${notes ? `Vos notes : ${notes}\n` : ''}
Un rappel avec l'invitation Google Agenda vous a été envoyé.

À très bientôt !
L'équipe Funnel Boost`
      });

      const successData = {
        name,
        email,
        phone,
        date: selectedDate,
        time: selectedSlot.time,
        meetLink,
        calendarEventId: calRes.event?.id
      };

      setBookingSuccess(successData);

      // Trigger actions if parent provides callback
      if (onTriggerAction) {
        onTriggerAction('appointment_booked', successData);
      }
    } catch (err: any) {
      console.error('Booking submission error:', err);
      setBookingError(err.message || 'Erreur lors de la réservation.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Build calendar days list for current view month
  const today = new Date();
  const viewMonthDate = new Date(today.getFullYear(), today.getMonth() + currentMonthIndex, 1);
  const monthName = viewMonthDate.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' });
  const daysInMonth = new Date(viewMonthDate.getFullYear(), viewMonthDate.getMonth() + 1, 0).getDate();
  const firstDayIndex = (viewMonthDate.getDay() + 6) % 7; // Monday = 0

  const daysList: (number | null)[] = [];
  for (let i = 0; i < firstDayIndex; i++) daysList.push(null);
  for (let d = 1; d <= daysInMonth; d++) daysList.push(d);

  if (bookingSuccess) {
    return (
      <div 
        className="p-6 sm:p-8 rounded-2xl bg-white border border-emerald-200 shadow-xl space-y-6 text-center animate-in fade-in zoom-in-95"
        style={{ borderRadius: style?.borderRadius ? `${style.borderRadius}` : undefined }}
      >
        <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
          <CheckCircle2 className="w-9 h-9" />
        </div>

        <div className="space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full border border-emerald-200 inline-block">
            ✨ Rendez-vous Confirmé & Synchronisé
          </span>
          <h3 className="text-2xl font-extrabold text-slate-900">
            Félicitations {bookingSuccess.name} !
          </h3>
          <p className="text-sm text-slate-600 max-w-md mx-auto">
            Votre créneau est réservé dans notre agenda Google Calendar. Une invitation et une confirmation Gmail ont été envoyées à <strong>{bookingSuccess.email}</strong>.
          </p>
        </div>

        {/* Details Card */}
        <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 max-w-md mx-auto text-left space-y-3 text-sm">
          <div className="flex items-center gap-3">
            <CalendarIcon className="w-5 h-5 text-indigo-600 shrink-0" />
            <div>
              <div className="text-xs text-slate-400">Date & Heure</div>
              <div className="font-bold text-slate-800">{bookingSuccess.date} à {bookingSuccess.time}</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Video className="w-5 h-5 text-emerald-600 shrink-0" />
            <div className="flex-1 overflow-hidden">
              <div className="text-xs text-slate-400">Visioconférence Google Meet</div>
              <a 
                href={bookingSuccess.meetLink} 
                target="_blank" 
                rel="noreferrer" 
                className="text-xs font-semibold text-emerald-700 hover:underline truncate flex items-center gap-1"
              >
                <span>{bookingSuccess.meetLink}</span>
                <ExternalLink className="w-3 h-3 shrink-0" />
              </a>
            </div>
          </div>
        </div>

        <button
          onClick={() => {
            setBookingSuccess(null);
            setSelectedSlot(null);
          }}
          className="text-xs text-indigo-600 hover:underline font-semibold"
        >
          Réserver un autre créneau
        </button>
      </div>
    );
  }

  return (
    <div 
      className="p-6 sm:p-8 rounded-2xl bg-white border border-slate-200 shadow-xl space-y-6"
      style={{
        backgroundColor: style?.backgroundColor || '#ffffff',
        borderColor: style?.borderColor || '#e2e8f0'
      }}
    >
      {/* Header Info */}
      <div className="space-y-2 border-b border-slate-100 pb-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-700 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
            <CalendarIcon className="w-3.5 h-3.5" />
            <span>Google Calendar & Meet Direct</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
            <Clock className="w-4 h-4 text-slate-400" />
            <span>{content.durationMinutes || 30} minutes</span>
          </div>
        </div>

        <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
          {content.title || 'Planifiez votre Appel Stratégique Offert'}
        </h3>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          {content.description || 'Sélectionnez une date et une heure ci-dessous pour réserver votre session 1-on-1 en visioconférence Google Meet.'}
        </p>
      </div>

      {bookingError && (
        <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-700">
          {bookingError}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Mini Calendar Picker */}
        <div className="lg:col-span-6 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold uppercase text-slate-500 tracking-wider">
              1. Choisissez une date
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setCurrentMonthIndex(prev => Math.max(0, prev - 1))}
                disabled={currentMonthIndex === 0}
                className="p-1.5 hover:bg-slate-100 rounded-lg disabled:opacity-30 disabled:cursor-not-allowed text-slate-700"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-xs font-bold text-slate-800 capitalize min-w-[110px] text-center">
                {monthName}
              </span>
              <button
                type="button"
                onClick={() => setCurrentMonthIndex(prev => prev + 1)}
                className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-700"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Weekday headers */}
          <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-bold text-slate-400 uppercase">
            {['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'].map((w, idx) => (
              <div key={idx} className="py-1">{w}</div>
            ))}
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-1 text-center">
            {daysList.map((dayNum, idx) => {
              if (dayNum === null) {
                return <div key={`empty-${idx}`} className="h-8" />;
              }

              const checkDate = new Date(viewMonthDate.getFullYear(), viewMonthDate.getMonth(), dayNum);
              const yyyy = checkDate.getFullYear();
              const mm = String(checkDate.getMonth() + 1).padStart(2, '0');
              const dd = String(dayNum).padStart(2, '0');
              const dateStr = `${yyyy}-${mm}-${dd}`;

              const isSelected = selectedDate === dateStr;
              const isPast = checkDate < new Date(today.getFullYear(), today.getMonth(), today.getDate());
              const isWeekend = checkDate.getDay() === 0 || checkDate.getDay() === 6;
              const isDisabled = isPast || isWeekend;

              return (
                <button
                  key={dateStr}
                  type="button"
                  disabled={isDisabled}
                  onClick={() => setSelectedDate(dateStr)}
                  className={`h-9 rounded-lg text-xs font-semibold flex items-center justify-center transition-all ${
                    isSelected
                      ? 'bg-indigo-600 text-white font-bold shadow-md shadow-indigo-600/30'
                      : isDisabled
                      ? 'text-slate-300 opacity-40 cursor-not-allowed'
                      : 'text-slate-700 hover:bg-indigo-50 hover:text-indigo-700'
                  }`}
                >
                  {dayNum}
                </button>
              );
            })}
          </div>

          {/* Selected Date slots listing */}
          <div className="pt-2">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-extrabold uppercase text-slate-500 tracking-wider">
                2. Choisissez un horaire
              </span>
              <span className="text-[11px] text-slate-400">Heure GMT</span>
            </div>

            {isLoadingSlots ? (
              <div className="py-8 flex flex-col items-center justify-center text-xs text-slate-400 gap-2">
                <Loader2 className="w-5 h-5 animate-spin text-indigo-600" />
                <span>Vérification des disponibilités Google Calendar...</span>
              </div>
            ) : availableSlots.length === 0 ? (
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl text-center text-xs text-slate-500">
                Aucun créneau disponible pour cette date. Veuillez choisir un autre jour.
              </div>
            ) : (
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                {availableSlots.map((slot, sIdx) => (
                  <button
                    key={sIdx}
                    type="button"
                    disabled={!slot.isAvailable}
                    onClick={() => setSelectedSlot(slot)}
                    className={`py-2 px-2 rounded-lg text-xs font-bold transition-all border ${
                      selectedSlot?.time === slot.time
                        ? 'bg-indigo-600 border-indigo-600 text-white shadow-md'
                        : !slot.isAvailable
                        ? 'bg-slate-50 border-slate-200 text-slate-300 cursor-not-allowed line-through'
                        : 'bg-white border-slate-200 text-slate-800 hover:border-indigo-500 hover:bg-indigo-50/50'
                    }`}
                  >
                    {slot.time}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right: Contact Form */}
        <div className="lg:col-span-6 bg-slate-50/80 p-5 rounded-xl border border-slate-200 space-y-4">
          <div className="space-y-1">
            <span className="text-xs font-extrabold uppercase text-slate-500 tracking-wider">
              3. Vos Coordonnées
            </span>
            <div className="text-xs text-slate-600">
              {selectedSlot ? (
                <span className="text-indigo-700 font-bold">
                  Créneau : {selectedDate} à {selectedSlot.time}
                </span>
              ) : (
                <span className="text-amber-700 font-medium">
                  ← Veuillez d&apos;abord sélectionner un créneau horaire
                </span>
              )}
            </div>
          </div>

          <form onSubmit={handleBookingSubmit} className="space-y-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Nom complet *
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="Ex: Jean Kouassi"
                  className="w-full pl-9 pr-3 py-2.5 bg-white border border-slate-200 rounded-lg text-xs font-medium focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Adresse Email (pour l&apos;invitation Google Meet) *
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="jean.kouassi@gmail.com"
                  className="w-full pl-9 pr-3 py-2.5 bg-white border border-slate-200 rounded-lg text-xs font-medium focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Numéro WhatsApp
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="tel"
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  placeholder="+225 07 00 00 00 00"
                  className="w-full pl-9 pr-3 py-2.5 bg-white border border-slate-200 rounded-lg text-xs font-medium focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Objectif de votre session
              </label>
              <div className="relative">
                <FileText className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <textarea
                  rows={2}
                  value={notes}
                  onChange={e => setNotes(e.target.value)}
                  placeholder="Ex: Doubler mes ventes de formation..."
                  className="w-full pl-9 pr-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-medium focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={!selectedSlot || isSubmitting || !name || !email}
              className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-700 active:scale-98 text-white font-extrabold text-xs sm:text-sm rounded-xl shadow-lg shadow-indigo-600/25 flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer mt-2"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Confirmation Google Calendar & Gmail...</span>
                </>
              ) : (
                <>
                  <Video className="w-4 h-4" />
                  <span>{content.buttonText || 'Confirmer Mon Rendez-vous'}</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>

            <div className="flex items-center justify-center gap-1.5 text-[10px] text-slate-400 text-center pt-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>Invitation Google Calendar & Lien Meet envoyés immédiatement.</span>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
