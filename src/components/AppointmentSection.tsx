import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Calendar,
  Video,
  Store,
  MessageCircle,
  Check,
  ArrowRight,
  ArrowLeft,
  Clock,
} from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { buildWhatsAppLink, calculateWeddingCountdown } from '../utils/commerce';
import { useStore } from '../context/StoreContext';

const VISIT_TYPES = [
  {
    id: 'In-Store (Jalandhar)' as const,
    title: 'In-Store Bridal Suite',
    subtitle: 'Naaz Shopping Complex, Jyoti Chowk · Jalandhar',
    icon: Store,
  },
  {
    id: 'Live Video Call' as const,
    title: 'Live Video Shopping',
    subtitle: '45-min private Zoom / WhatsApp atelier tour',
    icon: Video,
  },
  {
    id: 'WhatsApp Consultation' as const,
    title: 'WhatsApp Concierge',
    subtitle: 'Curated lookbooks, pricing & swatch videos',
    icon: MessageCircle,
  },
];

const TIME_SLOTS = [
  '11:00 AM',
  '12:30 PM',
  '2:30 PM',
  '4:00 PM',
  '5:30 PM',
  '7:00 PM',
];

const BUDGET_RANGES = [
  '₹45,000 – ₹90,000',
  '₹90,000 – ₹1,50,000',
  '₹1,50,000 – ₹2,50,000',
  '₹2,50,000+ (Bespoke Trousseau)',
];

const OCCASION_OPTIONS = [
  'Bridal Phera / Anand Karaj',
  'Complete Bridal Trousseau',
  'Reception & Cocktail',
  'Groom Sherwani & Family',
  'Chooda, Kaleere & Jewellery',
];

export function AppointmentSection() {
  const { appointmentPrefill, setAppointmentPrefill } = useStore();

  // Wedding Countdown State (default ~5 months from now)
  const [countdownDate, setCountdownDate] = useState('2027-04-18');
  const countdown = calculateWeddingCountdown(countdownDate);

  // Multi-Step Form State
  const [step, setStep] = useState(1);
  const [visitType, setVisitType] = useState<
    'In-Store (Jalandhar)' | 'Live Video Call' | 'WhatsApp Consultation'
  >('In-Store (Jalandhar)');
  const [date, setDate] = useState('2026-12-12');
  const [timeSlot, setTimeSlot] = useState('4:00 PM');
  const [weddingDate, setWeddingDate] = useState('2027-04-18');
  const [city, setCity] = useState('');
  const [budget, setBudget] = useState(BUDGET_RANGES[1]);
  const [occasion, setOccasion] = useState(OCCASION_OPTIONS[0]);
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [confirmedRef, setConfirmedRef] = useState('');

  useEffect(() => {
    if (appointmentPrefill) {
      if (appointmentPrefill.visitType) setVisitType(appointmentPrefill.visitType);
      if (appointmentPrefill.notes) setNotes(appointmentPrefill.notes);
      setStep(1);
      setConfirmedRef('');
    }
  }, [appointmentPrefill]);

  const handleNext = () => {
    setError('');
    if (step === 2 && (!date || !timeSlot)) {
      setError('Please choose a preferred date and time slot.');
      return;
    }
    if (step === 3 && !city.trim()) {
      setError('Please enter your city so our stylists can prepare accordingly.');
      return;
    }
    setStep((s) => Math.min(4, s + 1));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim() || !clientPhone.trim()) {
      setError('Please share your name and phone number to confirm your appointment.');
      return;
    }
    setError('');
    const ref = `HR-APT-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmedRef(ref);
    setAppointmentPrefill(null);
  };

  const resetBooking = () => {
    setConfirmedRef('');
    setStep(1);
    setClientName('');
    setClientPhone('');
    setNotes('');
  };

  const whatsappConfirmMsg = `Sat Sri Akal HEER Atelier! My appointment reference is ${confirmedRef}.\nVisit: ${visitType}\nDate & Time: ${date} at ${timeSlot}\nName: ${clientName} (${city})\nOccasion: ${occasion}\nBudget: ${budget}${notes ? `\nNotes: ${notes}` : ''}`;

  return (
    <section
      id="book-appointment"
      aria-labelledby="appointment-heading"
      className="py-24 sm:py-32 bg-[#5A0F1E] text-[#FBF6EE] jaali-pattern-dark relative overflow-hidden dark-vignette"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column: Multi-Step Private Appointment Form */}
          <div className="lg:col-span-7">
            <p className="label-kicker text-[#E6C979] mb-3">Private Bridal Concierge</p>
            <h2
              id="appointment-heading"
              className="font-display font-light text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.03]"
            >
              Book Your <em className="italic text-[#E6C979]">Private</em> Atelier Session
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#EADBC0]/85 max-w-xl">
              Step into our Jalandhar flagship bridal suite or join a private live video tour from
              anywhere in the world.
            </p>

            {appointmentPrefill?.outfitName && !confirmedRef && (
              <div className="mt-5 px-4 py-3 border border-[#E6C979]/40 bg-[#3B0A14]/70 text-xs text-[#E6C979]">
                Shortlisted for trial: <strong className="text-[#FBF6EE]">{appointmentPrefill.outfitName}</strong>
              </div>
            )}

            <div className="mt-8 bg-[#3B0A14]/90 border border-[#C9A24B]/35 p-6 sm:p-9">
              {confirmedRef ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-8 text-center space-y-5"
                >
                  <div className="w-14 h-14 mx-auto border border-[#E6C979] flex items-center justify-center text-[#E6C979]">
                    <Check className="w-7 h-7" strokeWidth={1.25} />
                  </div>
                  <p className="label-kicker text-[#E6C979]">Appointment Reserved</p>
                  <h3 className="font-display text-4xl text-[#FBF6EE]">
                    We Await You, {clientName}
                  </h3>
                  <p className="text-sm text-[#EADBC0]/90 max-w-md mx-auto leading-relaxed">
                    Booking Reference <strong className="text-[#E6C979] tabular-nums">{confirmedRef}</strong> ·{' '}
                    {visitType} on <strong>{date}</strong> at <strong>{timeSlot}</strong>. Our
                    Jalandhar stylist will confirm on {clientPhone}.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <a
                      href={buildWhatsAppLink(BRAND_CONFIG.store.whatsappNumber, whatsappConfirmMsg)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-gold-shimmer inline-flex items-center gap-2 px-6 py-3.5 bg-[#C9A24B] text-[#1A0F12] text-xs uppercase tracking-[0.2em] font-medium"
                    >
                      <MessageCircle className="w-4 h-4" strokeWidth={1.25} />
                      <span>Send Confirmation to WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={resetBooking}
                      className="px-5 py-3.5 border border-[#C9A24B]/40 text-xs uppercase tracking-[0.2em] text-[#EADBC0] hover:border-[#E6C979]"
                    >
                      Book Another Slot
                    </button>
                  </div>
                </motion.div>
              ) : (
                <>
                  {/* Step Progress Indicator */}
                  <div className="flex items-center justify-between pb-6 mb-7 border-b border-[#C9A24B]/20">
                    {[1, 2, 3, 4].map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => num < step && setStep(num)}
                        className={`flex items-center gap-2 text-xs uppercase tracking-[0.18em] ${
                          step === num
                            ? 'text-[#E6C979]'
                            : num < step
                              ? 'text-[#EADBC0]/80 cursor-pointer'
                              : 'text-[#EADBC0]/35 cursor-default'
                        }`}
                      >
                        <span
                          className={`w-6 h-6 border flex items-center justify-center text-[11px] tabular-nums ${
                            step === num
                              ? 'border-[#E6C979] bg-[#E6C979] text-[#1A0F12] font-medium'
                              : num < step
                                ? 'border-[#C9A24B] text-[#E6C979]'
                                : 'border-[#EADBC0]/25'
                          }`}
                        >
                          {num < step ? <Check className="w-3 h-3" /> : `0${num}`}
                        </span>
                        <span className="hidden sm:inline">
                          {num === 1
                            ? 'Experience'
                            : num === 2
                              ? 'Schedule'
                              : num === 3
                                ? 'Celebration'
                                : 'Details'}
                        </span>
                      </button>
                    ))}
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="mb-5 text-xs text-[#FBF6EE] bg-[#8F131F]/70 border border-[#E6C979]/40 px-4 py-3"
                    >
                      {error}
                    </p>
                  )}

                  <form onSubmit={handleSubmit}>
                    <AnimatePresence mode="wait">
                      {step === 1 && (
                        <motion.div
                          key="step-1"
                          initial={{ opacity: 0, x: 10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -10 }}
                          className="space-y-4"
                        >
                          <p className="font-display text-2xl text-[#FBF6EE]">
                            How would you like to meet our bridal stylists?
                          </p>
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-2">
                            {VISIT_TYPES.map((vt) => {
                              const Icon = vt.icon;
                              const active = visitType === vt.id;
                              return (
                                <button
                                  key={vt.id}
                                  type="button"
                                  onClick={() => setVisitType(vt.id)}
                                  className={`p-5 border text-left transition-colors flex flex-col justify-between gap-4 ${
                                    active
                                      ? 'border-[#E6C979] bg-[#5A0F1E]'
                                      : 'border-[#C9A24B]/25 bg-[#2A060E]/60 hover:border-[#C9A24B]/60'
                                  }`}
                                >
                                  <Icon
                                    className={`w-5 h-5 ${active ? 'text-[#E6C979]' : 'text-[#EADBC0]/70'}`}
                                    strokeWidth={1.25}
                                  />
                                  <div>
                                    <p className="font-display text-xl text-[#FBF6EE] leading-snug">
                                      {vt.title}
                                    </p>
                                    <p className="text-xs text-[#EADBC0]/75 mt-1 leading-relaxed">
                                      {vt.subtitle}
                                    </p>
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                        </motion.div>
                      )}

                      {step === 2 && (
                        <motion.div
                          key="step-2"
                          initial={{ opacity: 0, x: 10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -10 }}
                          className="space-y-5"
                        >
                          <p className="font-display text-2xl text-[#FBF6EE]">
                            Select Your Preferred Date &amp; Time Slot (IST)
                          </p>
                          <div>
                            <label
                              htmlFor="apt-date"
                              className="block text-[11px] uppercase tracking-[0.2em] text-[#E6C979] mb-2"
                            >
                              Appointment Date
                            </label>
                            <input
                              id="apt-date"
                              type="date"
                              value={date}
                              onChange={(e) => setDate(e.target.value)}
                              className="w-full px-4 py-3 bg-[#2A060E] border border-[#C9A24B]/40 text-sm text-[#FBF6EE]"
                            />
                          </div>
                          <div>
                            <p className="text-[11px] uppercase tracking-[0.2em] text-[#E6C979] mb-2.5">
                              Available Atelier Slots
                            </p>
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                              {TIME_SLOTS.map((slot) => (
                                <button
                                  key={slot}
                                  type="button"
                                  onClick={() => setTimeSlot(slot)}
                                  className={`py-2.5 px-3 text-xs tracking-[0.14em] border transition-colors tabular-nums ${
                                    timeSlot === slot
                                      ? 'bg-[#E6C979] text-[#1A0F12] border-[#E6C979] font-medium'
                                      : 'border-[#C9A24B]/30 text-[#EADBC0] hover:border-[#E6C979]'
                                  }`}
                                >
                                  {slot}
                                </button>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}

                      {step === 3 && (
                        <motion.div
                          key="step-3"
                          initial={{ opacity: 0, x: 10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -10 }}
                          className="space-y-4"
                        >
                          <p className="font-display text-2xl text-[#FBF6EE]">
                            Tell Us About Your Wedding Celebration
                          </p>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                              <label
                                htmlFor="apt-wedding-date"
                                className="block text-[11px] uppercase tracking-[0.2em] text-[#E6C979] mb-1.5"
                              >
                                Wedding Date
                              </label>
                              <input
                                id="apt-wedding-date"
                                type="date"
                                value={weddingDate}
                                onChange={(e) => setWeddingDate(e.target.value)}
                                className="w-full px-3.5 py-2.5 bg-[#2A060E] border border-[#C9A24B]/40 text-sm text-[#FBF6EE]"
                              />
                            </div>
                            <div>
                              <label
                                htmlFor="apt-city"
                                className="block text-[11px] uppercase tracking-[0.2em] text-[#E6C979] mb-1.5"
                              >
                                Your City *
                              </label>
                              <input
                                id="apt-city"
                                type="text"
                                value={city}
                                onChange={(e) => setCity(e.target.value)}
                                placeholder="e.g. Jalandhar / London / Brampton"
                                className="w-full px-3.5 py-2.5 bg-[#2A060E] border border-[#C9A24B]/40 text-sm text-[#FBF6EE] placeholder:text-[#EADBC0]/40"
                              />
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                              <label
                                htmlFor="apt-occasion"
                                className="block text-[11px] uppercase tracking-[0.2em] text-[#E6C979] mb-1.5"
                              >
                                Primary Occasion
                              </label>
                              <select
                                id="apt-occasion"
                                value={occasion}
                                onChange={(e) => setOccasion(e.target.value)}
                                className="w-full px-3.5 py-2.5 bg-[#2A060E] border border-[#C9A24B]/40 text-sm text-[#FBF6EE]"
                              >
                                {OCCASION_OPTIONS.map((o) => (
                                  <option key={o} value={o}>
                                    {o}
                                  </option>
                                ))}
                              </select>
                            </div>
                            <div>
                              <label
                                htmlFor="apt-budget"
                                className="block text-[11px] uppercase tracking-[0.2em] text-[#E6C979] mb-1.5"
                              >
                                Couture Budget Range
                              </label>
                              <select
                                id="apt-budget"
                                value={budget}
                                onChange={(e) => setBudget(e.target.value)}
                                className="w-full px-3.5 py-2.5 bg-[#2A060E] border border-[#C9A24B]/40 text-sm text-[#FBF6EE]"
                              >
                                {BUDGET_RANGES.map((b) => (
                                  <option key={b} value={b}>
                                    {b}
                                  </option>
                                ))}
                              </select>
                            </div>
                          </div>
                        </motion.div>
                      )}

                      {step === 4 && (
                        <motion.div
                          key="step-4"
                          initial={{ opacity: 0, x: 10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -10 }}
                          className="space-y-4"
                        >
                          <p className="font-display text-2xl text-[#FBF6EE]">
                            Your Contact Details
                          </p>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                              <label
                                htmlFor="apt-name"
                                className="block text-[11px] uppercase tracking-[0.2em] text-[#E6C979] mb-1.5"
                              >
                                Full Name *
                              </label>
                              <input
                                id="apt-name"
                                type="text"
                                value={clientName}
                                onChange={(e) => setClientName(e.target.value)}
                                placeholder="Bride / Groom / Family Name"
                                className="w-full px-3.5 py-2.5 bg-[#2A060E] border border-[#C9A24B]/40 text-sm text-[#FBF6EE] placeholder:text-[#EADBC0]/40"
                              />
                            </div>
                            <div>
                              <label
                                htmlFor="apt-phone"
                                className="block text-[11px] uppercase tracking-[0.2em] text-[#E6C979] mb-1.5"
                              >
                                WhatsApp / Phone Number *
                              </label>
                              <input
                                id="apt-phone"
                                type="tel"
                                value={clientPhone}
                                onChange={(e) => setClientPhone(e.target.value)}
                                placeholder="+91 98XXX XXXXX"
                                className="w-full px-3.5 py-2.5 bg-[#2A060E] border border-[#C9A24B]/40 text-sm text-[#FBF6EE] placeholder:text-[#EADBC0]/40"
                              />
                            </div>
                          </div>
                          <div>
                            <label
                              htmlFor="apt-notes"
                              className="block text-[11px] uppercase tracking-[0.2em] text-[#E6C979] mb-1.5"
                            >
                              Outfit Preferences or Notes (Optional)
                            </label>
                            <textarea
                              id="apt-notes"
                              rows={2}
                              value={notes}
                              onChange={(e) => setNotes(e.target.value)}
                              placeholder="Share colour palette, double dupatta preferences, or chooda customisation..."
                              className="w-full px-3.5 py-2.5 bg-[#2A060E] border border-[#C9A24B]/40 text-sm text-[#FBF6EE] placeholder:text-[#EADBC0]/40 resize-none"
                            />
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Navigation Buttons */}
                    <div className="mt-8 pt-6 border-t border-[#C9A24B]/20 flex items-center justify-between gap-4">
                      {step > 1 ? (
                        <button
                          type="button"
                          onClick={() => setStep((s) => s - 1)}
                          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#EADBC0] hover:text-[#E6C979]"
                        >
                          <ArrowLeft className="w-4 h-4" strokeWidth={1.25} />
                          <span>Previous</span>
                        </button>
                      ) : (
                        <span className="text-xs text-[#EADBC0]/65">
                          Complimentary private styling
                        </span>
                      )}

                      {step < 4 ? (
                        <button
                          type="button"
                          onClick={handleNext}
                          className="btn-gold-shimmer inline-flex items-center gap-2 px-7 py-3.5 bg-[#C9A24B] text-[#1A0F12] text-xs uppercase tracking-[0.22em] font-medium hover:bg-[#E6C979]"
                        >
                          <span>Continue</span>
                          <ArrowRight className="w-4 h-4" strokeWidth={1.25} />
                        </button>
                      ) : (
                        <button
                          type="submit"
                          className="btn-gold-shimmer inline-flex items-center gap-2 px-8 py-3.5 bg-[#C9A24B] text-[#1A0F12] text-xs uppercase tracking-[0.22em] font-medium hover:bg-[#E6C979]"
                        >
                          <span>Confirm Appointment</span>
                          <Check className="w-4 h-4" strokeWidth={1.5} />
                        </button>
                      )}
                    </div>
                  </form>
                </>
              )}
            </div>
          </div>

          {/* Right Column: Live Wedding Countdown & Suggested Shopping Timeline */}
          <div className="lg:col-span-5">
            <div className="border border-[#C9A24B]/40 bg-[#3B0A14]/80 p-6 sm:p-8">
              <div className="flex items-center justify-between gap-3">
                <p className="label-kicker text-[#E6C979]">Wedding Countdown Planner</p>
                <Calendar className="w-4 h-4 text-[#E6C979]" strokeWidth={1.25} />
              </div>
              <h3 className="font-display text-3xl text-[#FBF6EE] mt-2">
                Your Bespoke Couture <em className="italic text-[#E6C979]">Timeline</em>
              </h3>

              <div className="mt-5">
                <label
                  htmlFor="wedding-countdown-input"
                  className="block text-[11px] uppercase tracking-[0.2em] text-[#EADBC0]/80 mb-2"
                >
                  Enter Your Wedding Date
                </label>
                <input
                  id="wedding-countdown-input"
                  type="date"
                  value={countdownDate}
                  onChange={(e) => setCountdownDate(e.target.value)}
                  className="w-full px-4 py-3 bg-[#2A060E] border border-[#C9A24B]/40 text-sm text-[#FBF6EE]"
                />
              </div>

              {/* Dynamic Days Counter */}
              <div className="mt-6 py-5 px-5 bg-[#2A060E]/90 border border-[#C9A24B]/30 flex items-center justify-between gap-4">
                <div>
                  <span className="font-display text-5xl sm:text-6xl text-[#E6C979] tabular-nums leading-none">
                    {countdown.daysRemaining}
                  </span>
                  <span className="ml-2 text-xs uppercase tracking-[0.22em] text-[#EADBC0]">
                    Days to Go
                  </span>
                </div>
                <Clock className="w-7 h-7 text-[#C9A24B]/60 shrink-0" strokeWidth={1.1} />
              </div>

              <p className="mt-3 text-xs text-[#E6C979] leading-relaxed">
                {countdown.urgencyLabel}
              </p>

              {/* Suggested Shopping Milestones */}
              <div className="mt-6 space-y-4">
                {countdown.milestones.map((m) => (
                  <div
                    key={m.phase}
                    className="pb-4 border-b border-[#C9A24B]/18 last:border-b-0 last:pb-0"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-medium text-[#FBF6EE]">{m.phase}</span>
                      <span
                        className={`text-[10px] uppercase tracking-[0.18em] ${
                          m.status === 'urgent' ? 'text-[#E6C979]' : 'text-[#EADBC0]/65'
                        }`}
                      >
                        {m.status === 'urgent' ? 'Begin Now' : m.timing}
                      </span>
                    </div>
                    <p className="text-xs text-[#EADBC0]/75 mt-1 leading-relaxed">
                      {m.recommendation}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
