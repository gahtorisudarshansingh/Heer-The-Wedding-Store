import { useNavigate } from 'react-router-dom';
import { ArrowUpRight, MapPin, Phone, Clock, Mail, MessageCircle } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { ATELIER_SPACES, HERO_MEDIA, LOVE_STORIES, UGC_HEER_BRIDES } from '../data/catalog';
import { AppointmentSection } from '../components/AppointmentSection';
import { SizeCalculatorWidget } from '../components/SizeCalculatorWidget';
import { FaqAccordion } from '../components/FaqAccordion';
import { useStore } from '../context/StoreContext';
import { buildWhatsAppLink } from '../utils/commerce';

export function AboutPage() {
  const { triggerRouteCurtain } = useStore();
  const navigate = useNavigate();

  return (
    <div className="pt-28 sm:pt-36 bg-[#FBF6EE]">
      <section className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-14 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <p className="label-kicker mb-3">Our Heritage · Jalandhar, Punjab</p>
            <h1 className="font-display font-light text-[clamp(2.8rem,6vw,5.2rem)] text-[#5A0F1E] leading-[1.0]">
              The House of <em className="italic">HEER</em>
            </h1>
            <p className="mt-6 text-base sm:text-lg text-[#5C494E] leading-relaxed">
              Named after Punjab’s eternal epic of love and devotion,{' '}
              <strong className="text-[#1A0F12] font-medium">{BRAND_CONFIG.fullName}</strong> was
              envisioned as a sanctuary where an entire wedding trousseau could be composed with
              unhurried warmth and royal artistry.
            </p>
            <p className="mt-4 text-sm sm:text-base text-[#5C494E] leading-relaxed">
              Located at Shop No. 13, Naaz Shopping Complex near Jyoti Chowk, Jalandhar, our
              multi-wing showroom unites heirloom zardozi bridal lehengas, groom sherwanis, family
              silk sarees, custom couple-name choodas, cascading kaleere, and bridal Polki
              jewellery under sculpted Mughal arches.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => triggerRouteCurtain(() => navigate('/collections'))}
                className="btn-gold-shimmer px-7 py-3.5 bg-[#5A0F1E] text-[#FBF6EE] text-xs uppercase tracking-[0.22em]"
              >
                Explore Collections
              </button>
              <button
                type="button"
                onClick={() => triggerRouteCurtain(() => navigate('/contact'))}
                className="px-7 py-3.5 border border-[#5A0F1E]/40 text-[#5A0F1E] text-xs uppercase tracking-[0.22em]"
              >
                Plan Your Visit
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[4/5] max-w-lg mx-auto arch-mask border border-[#C9A24B]/45 overflow-hidden shadow-xl">
              <img
                src="/assets/aistudio/store-front-neon-signboard_4aae2f92.webp"
                alt="HEER The Wedding Store Flagship exterior at Naaz Shopping Complex, Jalandhar"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Inside Our Jalandhar Atelier Gallery */}
      <section className="py-24 bg-[#3B0A14] text-[#FBF6EE] jaali-pattern-dark dark-vignette">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-14">
          <div className="pb-12 border-b border-[#C9A24B]/25">
            <p className="label-kicker text-[#E6C979] mb-2">Walk Through Shop No. 13</p>
            <h2 className="font-display text-4xl sm:text-5xl">
              Inside Our <em className="italic text-[#E6C979]">Jalandhar</em> Showroom
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {ATELIER_SPACES.map((space) => (
              <article key={space.id} className="border border-[#C9A24B]/30 bg-[#2A060E]">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={space.image}
                    alt={space.title}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#E6C979]">
                    {space.floor}
                  </p>
                  <h3 className="font-display text-2xl text-[#FBF6EE] mt-1">{space.title}</h3>
                  <p className="text-xs text-[#EADBC0]/80 mt-2 leading-relaxed">{space.caption}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <AppointmentSection />
    </div>
  );
}

export function WeddingStoriesPage() {
  const { triggerRouteCurtain } = useStore();
  const navigate = useNavigate();

  return (
    <div className="pt-28 sm:pt-36 pb-24 bg-[#FBF6EE]">
      <section className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-14 pb-16 border-b border-[#C9A24B]/30">
        <p className="label-kicker mb-3">Real #HeerBrides Lookbook</p>
        <h1 className="font-display font-light text-[clamp(2.8rem,6vw,5.4rem)] text-[#5A0F1E] leading-[0.98]">
          Wedding <em className="italic">Stories</em> &amp; Real Brides
        </h1>
        <p className="mt-4 text-base text-[#5C494E] max-w-2xl">
          Every HEER lehenga begins in Jalandhar and travels across the globe to become part of a
          family’s most cherished photographs.
        </p>
      </section>

      {/* Editorial Bride Chronicles */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-14 py-16 space-y-24">
        {LOVE_STORIES.map((story, index) => (
          <article
            key={story.id}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
          >
            <div className={`lg:col-span-6 ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
              <div className="grid grid-cols-12 gap-4 items-end">
                <div className="col-span-7 arch-mask border border-[#C9A24B]/40 overflow-hidden aspect-[3/4]">
                  <img
                    src={story.image}
                    alt={`${story.brideName} & ${story.groomName}`}
                    loading="lazy"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="col-span-5 border border-[#C9A24B]/35 overflow-hidden aspect-[3/4]">
                  <img
                    src={story.secondaryImage}
                    alt={`${story.brideName} bridal detail`}
                    loading="lazy"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
            </div>

            <div className={`lg:col-span-6 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
              <p className="label-kicker mb-2">
                0{index + 1} · {story.ceremony} · {story.city}
              </p>
              <h2 className="font-display text-4xl sm:text-5xl text-[#5A0F1E]">
                {story.brideName} &amp; <em className="italic">{story.groomName}</em>
              </h2>
              <blockquote className="font-display italic text-2xl sm:text-3xl text-[#1A0F12] mt-5 leading-snug">
                “{story.quote}”
              </blockquote>
              <p className="mt-5 text-sm sm:text-base text-[#5C494E] leading-relaxed">
                {story.fullStory}
              </p>
              <p className="mt-4 text-xs uppercase tracking-[0.2em] text-[#8C6D32]">
                Wore: {story.outfitWorn}
              </p>
              <button
                type="button"
                onClick={() => triggerRouteCurtain(() => navigate('/collections'))}
                className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#5A0F1E] link-editorial"
              >
                <span>Shop Inspired Looks</span>
                <ArrowUpRight className="w-4 h-4" strokeWidth={1.25} />
              </button>
            </div>
          </article>
        ))}
      </section>

      {/* Real Trial Films */}
      <section className="py-20 bg-[#3B0A14] text-[#FBF6EE]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-14">
          <p className="label-kicker text-[#E6C979] mb-2">Candid Atelier Moments</p>
          <h2 className="font-display text-4xl mb-10">
            Bridal Trials in <em className="italic text-[#E6C979]">Motion</em>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {HERO_MEDIA.craftVideos.slice(0, 3).map((v) => (
              <div key={v.id} className="border border-[#C9A24B]/35 bg-[#2A060E]">
                <div className="aspect-[3/4] overflow-hidden">
                  <video
                    src={v.src}
                    poster={v.poster}
                    controls
                    muted
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4">
                  <p className="font-display text-xl text-[#FBF6EE]">{v.title}</p>
                  <p className="text-xs text-[#EADBC0]/75 mt-1">{v.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-14 pt-20">
        <h2 className="font-display text-3xl text-[#5A0F1E] mb-8">More #HeerBrides Portraits</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {UGC_HEER_BRIDES.map((u) => (
            <div key={u.id} className="aspect-[3/4] overflow-hidden border border-[#C9A24B]/30">
              <img
                src={u.image}
                alt={u.caption}
                loading="lazy"
                className="w-full h-full object-cover object-top"
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export function SizeGuidePage() {
  const chart = [
    { size: 'XS', bust: '32"', waist: '25.5"', hip: '35"', uk: '6', us: '2' },
    { size: 'S', bust: '34"', waist: '27.5"', hip: '37"', uk: '8', us: '4' },
    { size: 'M', bust: '36"', waist: '29.5"', hip: '39"', uk: '10', us: '6' },
    { size: 'L', bust: '38"', waist: '31.5"', hip: '41"', uk: '12', us: '8' },
    { size: 'XL', bust: '40.5"', waist: '34.5"', hip: '43.5"', uk: '14', us: '10' },
    { size: 'XXL', bust: '43.5"', waist: '37.5"', hip: '46.5"', uk: '16', us: '12' },
  ];

  return (
    <div className="pt-28 sm:pt-36 pb-24 bg-[#FBF6EE]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-10 space-y-16">
        <header className="border-b border-[#C9A24B]/30 pb-10">
          <p className="label-kicker mb-3">Bespoke Couture Tailoring</p>
          <h1 className="font-display font-light text-[clamp(2.8rem,6vw,5rem)] text-[#5A0F1E] leading-[1.0]">
            Size &amp; <em className="italic">Fit</em> Guide
          </h1>
          <p className="mt-4 text-base text-[#5C494E] max-w-2xl">
            Use our interactive couture calculator below or consult our Indian-to-UK/US conversion
            chart. Every bridal garment at HEER includes generous inner margins and complimentary
            master alterations.
          </p>
        </header>

        <SizeCalculatorWidget />

        {/* Standard Couture Chart */}
        <section>
          <h2 className="font-display text-3xl text-[#5A0F1E] mb-6">
            HEER Indian Couture Size Chart (Body Measurements)
          </h2>
          <div className="overflow-x-auto border border-[#C9A24B]/35 bg-white">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#5A0F1E] text-[#FBF6EE] text-[11px] uppercase tracking-[0.2em]">
                  <th className="py-4 px-5 font-medium">HEER Size</th>
                  <th className="py-4 px-5 font-medium">Bust</th>
                  <th className="py-4 px-5 font-medium">Natural Waist</th>
                  <th className="py-4 px-5 font-medium">Hip</th>
                  <th className="py-4 px-5 font-medium">UK</th>
                  <th className="py-4 px-5 font-medium">US</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#C9A24B]/20 tabular-nums">
                {chart.map((row) => (
                  <tr key={row.size} className="hover:bg-[#EADBC0]/25">
                    <td className="py-4 px-5 font-medium text-[#5A0F1E]">{row.size}</td>
                    <td className="py-4 px-5">{row.bust}</td>
                    <td className="py-4 px-5">{row.waist}</td>
                    <td className="py-4 px-5">{row.hip}</td>
                    <td className="py-4 px-5">{row.uk}</td>
                    <td className="py-4 px-5">{row.us}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2 className="font-display text-3xl text-[#5A0F1E] mb-6">Tailoring &amp; Fit FAQs</h2>
          <FaqAccordion />
        </section>
      </div>
    </div>
  );
}

export function ContactPage() {
  return (
    <div className="pt-28 sm:pt-36 bg-[#FBF6EE]">
      <section className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-14 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="label-kicker">Jalandhar Flagship &amp; Global Concierge</p>
            <h1 className="font-display font-light text-[clamp(2.8rem,6vw,5.2rem)] text-[#5A0F1E] leading-[1.0]">
              Visit <em className="italic">HEER</em> Atelier
            </h1>
            <p className="text-base text-[#5C494E] leading-relaxed max-w-xl">
              Whether you are visiting us at Naaz Shopping Complex in Jalandhar or scheduling a
              private video session from overseas, our stylists are ready to welcome you.
            </p>

            <div className="space-y-4 pt-4 border-t border-[#C9A24B]/30 text-sm">
              <p className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#5A0F1E] shrink-0 mt-1" strokeWidth={1.25} />
                <span>{BRAND_CONFIG.store.fullAddress}</span>
              </p>
              <p className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#5A0F1E] shrink-0" strokeWidth={1.25} />
                <span>
                  {BRAND_CONFIG.store.phoneDisplay} · {BRAND_CONFIG.store.secondaryPhoneDisplay}
                </span>
              </p>
              <p className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#5A0F1E] shrink-0" strokeWidth={1.25} />
                <span>{BRAND_CONFIG.store.email}</span>
              </p>
              <p className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#5A0F1E] shrink-0 mt-1" strokeWidth={1.25} />
                <span>
                  Tuesday – Sunday: 10:15 AM – 8:30 PM · Monday: 11:00 AM – 6:30 PM
                </span>
              </p>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${BRAND_CONFIG.store.googleMapsQuery}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold-shimmer px-7 py-3.5 bg-[#5A0F1E] text-[#FBF6EE] text-xs uppercase tracking-[0.22em] inline-flex items-center gap-2"
              >
                <span>Open in Google Maps</span>
                <ArrowUpRight className="w-4 h-4" strokeWidth={1.25} />
              </a>
              <a
                href={buildWhatsAppLink(
                  BRAND_CONFIG.store.whatsappNumber,
                  'Sat Sri Akal HEER Atelier! I would like to book a visit to the Jalandhar store.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 border border-[#5A0F1E]/40 text-[#5A0F1E] text-xs uppercase tracking-[0.22em] inline-flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4" strokeWidth={1.25} />
                <span>Message on WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="aspect-[3/4] overflow-hidden border border-[#C9A24B]/35">
              <img
                src="/assets/aistudio/store-front-vertical-signboard_549aa6d9.webp"
                alt="HEER The Wedding Store storefront at Naaz Shopping Complex"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="aspect-[3/4] overflow-hidden border border-[#C9A24B]/35 mt-8">
              <img
                src="/assets/aistudio/bridal-lehenga-section-orange-chairs_67310e7c.webp"
                alt="Bridal couture salon inside HEER Jalandhar"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <AppointmentSection />
    </div>
  );
}

export function NotFoundPage() {
  const { triggerRouteCurtain } = useStore();
  const navigate = useNavigate();

  return (
    <div className="min-h-[82vh] pt-36 pb-24 px-6 bg-[#FBF6EE] jaali-pattern flex items-center justify-center">
      <div className="max-w-xl text-center space-y-6">
        <p className="font-display text-8xl sm:text-9xl text-[#C9A24B]/60 leading-none tabular-nums">
          404
        </p>
        <h1 className="font-display font-light text-4xl sm:text-5xl text-[#5A0F1E] leading-tight">
          {BRAND_CONFIG.microcopy.notFound}
        </h1>
        <p className="text-sm sm:text-base text-[#5C494E]">
          Explore our latest handcrafted bridal lehengas, groom sherwanis, or return to our
          Jalandhar flagship homepage.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
          <button
            type="button"
            onClick={() => triggerRouteCurtain(() => navigate('/'))}
            className="btn-gold-shimmer px-8 py-4 bg-[#5A0F1E] text-[#FBF6EE] text-xs uppercase tracking-[0.22em]"
          >
            Return Home
          </button>
          <button
            type="button"
            onClick={() => triggerRouteCurtain(() => navigate('/collections'))}
            className="px-8 py-4 border border-[#5A0F1E]/40 text-[#5A0F1E] text-xs uppercase tracking-[0.22em]"
          >
            Browse Couture
          </button>
        </div>
      </div>
    </div>
  );
}
