import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Instagram, Phone, Mail, MapPin, MessageCircle, ArrowRight, Check } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { buildWhatsAppLink } from '../utils/commerce';
import { GoldParticlesCanvas } from './GoldParticlesCanvas';
import { useStore } from '../context/StoreContext';

export function Footer() {
  const { triggerRouteCurtain } = useStore();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setSubscribed(true);
    setEmail('');
  };

  const go = (to: string, e: React.MouseEvent) => {
    e.preventDefault();
    triggerRouteCurtain(() => navigate(to));
  };

  return (
    <>
      <footer className="relative bg-[#3B0A14] text-[#FBF6EE] overflow-hidden border-t border-[#C9A24B]/30 dark-vignette">
        <GoldParticlesCanvas density={26} />

        <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-14 pt-20 pb-12">
          {/* Top Newsletter & Brand Row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-[#C9A24B]/25">
            <div className="lg:col-span-5 space-y-5">
              <div className="flex items-center gap-3.5">
                <img
                  src={BRAND_CONFIG.logo.image}
                  alt={BRAND_CONFIG.logo.alt}
                  className="h-14 w-auto object-contain brightness-110"
                />
                <div>
                  <p className="font-display text-3xl tracking-[0.22em] text-[#FBF6EE] leading-none">
                    HEER
                  </p>
                  <p className="text-[10px] uppercase tracking-[0.3em] text-[#E6C979] mt-1">
                    The Wedding Store · Jalandhar
                  </p>
                </div>
              </div>

              <p className="font-display italic text-2xl text-[#E6C979]">
                “{BRAND_CONFIG.tagline}”
              </p>
              <p className="text-sm text-[#EADBC0]/80 max-w-md leading-relaxed">
                {BRAND_CONFIG.microcopy.entrance} Visit our flagship bridal atelier in the heart of
                Jyoti Chowk, Jalandhar, or experience live video shopping worldwide.
              </p>

              <div className="flex items-center gap-4 pt-2">
                <a
                  href={BRAND_CONFIG.store.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow HEER on Instagram"
                  className="w-10 h-10 border border-[#C9A24B]/40 flex items-center justify-center text-[#E6C979] hover:bg-[#C9A24B] hover:text-[#1A0F12] transition-colors"
                >
                  <Instagram className="w-4 h-4" strokeWidth={1.25} />
                </a>
                <a
                  href={buildWhatsAppLink(
                    BRAND_CONFIG.store.whatsappNumber,
                    'Sat Sri Akal HEER – The Wedding Store! I would love to enquire about bridal couture.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Message HEER on WhatsApp"
                  className="w-10 h-10 border border-[#C9A24B]/40 flex items-center justify-center text-[#E6C979] hover:bg-[#C9A24B] hover:text-[#1A0F12] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" strokeWidth={1.25} />
                </a>
                <a
                  href={`tel:+${BRAND_CONFIG.store.phoneRaw}`}
                  aria-label="Call HEER Jalandhar Flagship"
                  className="w-10 h-10 border border-[#C9A24B]/40 flex items-center justify-center text-[#E6C979] hover:bg-[#C9A24B] hover:text-[#1A0F12] transition-colors"
                >
                  <Phone className="w-4 h-4" strokeWidth={1.25} />
                </a>
              </div>
            </div>

            {/* Join the Heer Circle Newsletter */}
            <div className="lg:col-span-7 lg:pl-10 flex flex-col justify-center">
              <p className="label-kicker text-[#E6C979] mb-2">Private Invitations</p>
              <h3 className="font-display text-3xl sm:text-4xl text-[#FBF6EE]">
                Join the <em className="italic text-[#E6C979]">Heer Circle</em>
              </h3>
              <p className="text-sm text-[#EADBC0]/80 mt-2 max-w-lg">
                Receive first access to seasonal bridal couture trunks, private Jalandhar previews,
                and curated Punjabi trousseau guides.
              </p>

              {subscribed ? (
                <div className="mt-6 flex items-center gap-3 px-5 py-4 border border-[#E6C979]/50 bg-[#2A060E]/80 text-sm text-[#E6C979]">
                  <Check className="w-4 h-4 shrink-0" strokeWidth={1.5} />
                  <span>Welcome to the Heer Circle. Your private invitation is on its way.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="mt-6 flex flex-col sm:flex-row gap-3 max-w-xl">
                  <label htmlFor="footer-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="footer-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="flex-1 px-4 py-3.5 bg-[#2A060E]/80 border border-[#C9A24B]/40 text-sm text-[#FBF6EE] placeholder:text-[#EADBC0]/45 focus:border-[#E6C979]"
                  />
                  <button
                    type="submit"
                    className="btn-gold-shimmer px-7 py-3.5 bg-[#C9A24B] text-[#1A0F12] text-xs uppercase tracking-[0.22em] font-medium inline-flex items-center justify-center gap-2 hover:bg-[#E6C979] whitespace-nowrap"
                  >
                    <span>Subscribe</span>
                    <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.25} />
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Link Columns & Store Info */}
          <div className="py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 border-b border-[#C9A24B]/20">
            <div>
              <p className="label-kicker text-[#E6C979] mb-4">Couture House</p>
              <ul className="space-y-2.5 text-sm text-[#EADBC0]/85">
                {[
                  { label: 'Bridal Lehengas', to: '/collections?category=Bridal+Lehenga' },
                  { label: 'Reception Couture Gowns', to: '/collections?category=Couture+Gown' },
                  { label: 'Punjabi Shararas & Sarees', to: '/collections?category=Saree+%26+Suit' },
                  { label: 'Groom Sherwanis', to: '/collections?category=Groom+Wear' },
                  { label: 'Polki & Kundan Jewellery', to: '/collections?category=Jewellery' },
                  { label: 'Chooda, Kaleere & Trousseau', to: '/collections?category=Chooda+%26+Kaleere' },
                ].map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      onClick={(e) => go(link.to, e)}
                      className="hover:text-[#E6C979] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="label-kicker text-[#E6C979] mb-4">Atelier Services</p>
              <ul className="space-y-2.5 text-sm text-[#EADBC0]/85">
                {[
                  { label: 'Book In-Store Visit', to: '/contact' },
                  { label: 'Live Video Shopping', to: '/contact#book-appointment' },
                  { label: 'Size & Fit Calculator', to: '/size-guide' },
                  { label: 'Real #HeerBrides Stories', to: '/wedding-stories' },
                  { label: 'Our Heritage & Flagship', to: '/about' },
                ].map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      onClick={(e) => go(link.to, e)}
                      className="hover:text-[#E6C979] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="sm:col-span-2">
              <p className="label-kicker text-[#E6C979] mb-4">Jalandhar Flagship Atelier</p>
              <div className="space-y-3 text-sm text-[#EADBC0]/85">
                <p className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#C9A24B] shrink-0 mt-1" strokeWidth={1.25} />
                  <span>{BRAND_CONFIG.store.fullAddress}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#C9A24B] shrink-0" strokeWidth={1.25} />
                  <span>
                    {BRAND_CONFIG.store.phoneDisplay} · {BRAND_CONFIG.store.secondaryPhoneDisplay}
                  </span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#C9A24B] shrink-0" strokeWidth={1.25} />
                  <span>{BRAND_CONFIG.store.email}</span>
                </p>
                <div className="pt-2 text-xs text-[#EADBC0]/70 space-y-1">
                  {BRAND_CONFIG.store.hours.map((h) => (
                    <p key={h.days}>
                      <span className="text-[#E6C979]">{h.days}:</span> {h.time}
                    </p>
                  ))}
                  <p className="pt-1 opacity-75">GSTIN: {BRAND_CONFIG.store.gstin}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Legal & Payment Methods */}
          <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#EADBC0]/65">
            <p>© {new Date().getFullYear()} {BRAND_CONFIG.fullName}, Jalandhar. All rights reserved.</p>
            <p className="tracking-[0.14em] uppercase text-[10px] text-[#EADBC0]/75">
              UPI · Razorpay · Visa · Mastercard · Amex · International Wire
            </p>
          </div>

          {/* Sculptural Gold-Outlined HEER Wordmark Reveal */}
          <div className="mt-10 pt-4 select-none pointer-events-none text-center overflow-hidden" aria-hidden="true">
            <p
              className="font-display font-light text-[clamp(4.5rem,18vw,15rem)] leading-[0.82] tracking-[0.2em] text-transparent"
              style={{
                WebkitTextStroke: '1px rgba(201, 162, 75, 0.32)',
              }}
            >
              HEER
            </p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Concierge Button */}
      <a
        href={buildWhatsAppLink(
          BRAND_CONFIG.store.whatsappNumber,
          'Sat Sri Akal HEER – The Wedding Store, Jalandhar! I would like to connect with a bridal stylist.'
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with HEER Bridal Concierge on WhatsApp"
        className="fixed bottom-5 right-5 z-[55] flex items-center gap-2.5 bg-[#5A0F1E] text-[#FBF6EE] border border-[#E6C979]/65 px-4 py-3 shadow-[0_12px_32px_rgba(26,15,18,0.35)] hover:bg-[#3B0A14] hover:border-[#E6C979] transition-colors"
      >
        <MessageCircle className="w-4 h-4 text-[#E6C979]" strokeWidth={1.5} />
        <span className="hidden sm:inline text-[11px] uppercase tracking-[0.2em] whitespace-nowrap">
          WhatsApp Concierge
        </span>
      </a>
    </>
  );
}
