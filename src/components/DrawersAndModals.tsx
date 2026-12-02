import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Plus,
  Minus,
  Trash2,
  Heart,
  Search,
  Check,
  ShoppingBag,
  MessageCircle,
  ArrowRight,
  Gift,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/catalog';
import { BRAND_CONFIG } from '../config/brand';
import { buildWhatsAppLink, formatINR, filterAndSortProducts } from '../utils/commerce';

export function DrawersAndModals() {
  const {
    cart,
    cartTotals,
    giftNote,
    setGiftNote,
    isBagOpen,
    setIsBagOpen,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    wishlistIds,
    isWishlistOpen,
    setIsWishlistOpen,
    toggleWishlist,
    isSearchOpen,
    setIsSearchOpen,
    quickViewProduct,
    setQuickViewProduct,
    addToCart,
    isTransitioning,
    triggerRouteCurtain,
    toastMessage,
  } = useStore();

  const navigate = useNavigate();

  // Checkout state inside Bag Drawer
  const [checkoutStep, setCheckoutStep] = useState<'bag' | 'details' | 'confirmed'>('bag');
  const [orderRef, setOrderRef] = useState('');
  const [buyerName, setBuyerName] = useState('');
  const [buyerPhone, setBuyerPhone] = useState('');
  const [buyerCity, setBuyerCity] = useState('');
  const [checkoutError, setCheckoutError] = useState('');

  // QuickView state
  const [qvSize, setQvSize] = useState('');
  const [qvColor, setQvColor] = useState('');

  // Search state
  const [query, setQuery] = useState('');
  const searchResults = query.trim()
    ? filterAndSortProducts(PRODUCTS, { searchQuery: query })
    : PRODUCTS.slice(0, 6);

  const wishlistProducts = PRODUCTS.filter((p) => wishlistIds.includes(p.id));

  const goTo = (path: string) => {
    setIsBagOpen(false);
    setIsWishlistOpen(false);
    setIsSearchOpen(false);
    setQuickViewProduct(null);
    triggerRouteCurtain(() => navigate(path));
  };

  const handleConfirmOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!buyerName.trim() || !buyerPhone.trim() || !buyerCity.trim()) {
      setCheckoutError('Please enter your name, phone number, and city to reserve your trousseau.');
      return;
    }
    setCheckoutError('');
    const ref = `HEER-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderRef(ref);
    setCheckoutStep('confirmed');
    clearCart();
  };

  const closeBag = () => {
    setIsBagOpen(false);
    window.setTimeout(() => setCheckoutStep('bag'), 300);
  };

  const whatsappCartSummary = cart
    .map((i) => `${i.name} (${i.size}, ${i.color}) x${i.quantity} — ${formatINR(i.price * i.quantity)}`)
    .join('\n');

  return (
    <>
      {/* Maroon Page Curtain Transition */}
      <AnimatePresence>
        {isTransitioning && (
          <motion.div
            initial={{ scaleY: 0, transformOrigin: 'bottom' }}
            animate={{ scaleY: 1, transformOrigin: 'bottom' }}
            exit={{ scaleY: 0, transformOrigin: 'top' }}
            transition={{ duration: 0.34, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[110] bg-[#5A0F1E] flex items-center justify-center pointer-events-none"
          >
            <div className="text-center">
              <p className="font-display text-5xl tracking-[0.26em] text-[#E6C979]">HEER</p>
              <p className="font-display italic text-sm text-[#EADBC0]/80 mt-2">
                {BRAND_CONFIG.tagline}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Subtle Toast Feedback */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            role="status"
            aria-live="polite"
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[95] bg-[#3B0A14] text-[#FBF6EE] border border-[#C9A24B]/50 px-5 py-3 text-xs tracking-[0.14em] shadow-xl flex items-center gap-2.5 max-w-[90vw]"
          >
            <Check className="w-4 h-4 text-[#E6C979] shrink-0" strokeWidth={1.5} />
            <span className="truncate">{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Slide-In Bridal Bag Drawer */}
      <AnimatePresence>
        {isBagOpen && (
          <div className="fixed inset-0 z-[85]" role="dialog" aria-modal="true" aria-label="Bridal Trousseau Bag">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeBag}
              className="absolute inset-0 bg-[#1A0F12]/60 backdrop-blur-xs"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
              className="absolute right-0 top-0 bottom-0 w-full max-w-md bg-[#FBF6EE] text-[#1A0F12] flex flex-col border-l border-[#C9A24B]/30 shadow-2xl"
            >
              <div className="px-6 py-5 border-b border-[#C9A24B]/25 flex items-center justify-between">
                <div>
                  <p className="label-kicker">Your Trousseau Bag</p>
                  <h2 className="font-display text-2xl text-[#5A0F1E]">
                    {cartTotals.itemCount} {cartTotals.itemCount === 1 ? 'Creation' : 'Creations'}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={closeBag}
                  aria-label="Close bag drawer"
                  className="p-2 text-[#5A0F1E] hover:text-[#C9A24B]"
                >
                  <X className="w-5 h-5" strokeWidth={1.25} />
                </button>
              </div>

              {/* Free Shipping Progress Bar */}
              {checkoutStep === 'bag' && cart.length > 0 && (
                <div className="px-6 py-3.5 bg-[#EADBC0]/45 border-b border-[#C9A24B]/20">
                  <p className="text-xs text-[#5A0F1E] mb-2">
                    {cartTotals.qualifiesForFreeShipping ? (
                      <span>Complimentary insured pan-India bridal shipping unlocked.</span>
                    ) : (
                      <span>
                        Add <strong className="tabular-nums">{formatINR(cartTotals.amountToFreeShipping)}</strong> more for complimentary insured pan-India shipping.
                      </span>
                    )}
                  </p>
                  <div className="h-1 bg-[#C9A24B]/25 overflow-hidden">
                    <div
                      className="h-full bg-[#5A0F1E] transition-all duration-300"
                      style={{ width: `${cartTotals.freeShippingProgressPct}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Drawer Body */}
              <div className="flex-1 overflow-y-auto px-6 py-5">
                {checkoutStep === 'confirmed' ? (
                  <div className="py-12 text-center space-y-4">
                    <div className="w-12 h-12 mx-auto border border-[#C9A24B] flex items-center justify-center text-[#5A0F1E]">
                      <Check className="w-6 h-6" strokeWidth={1.25} />
                    </div>
                    <p className="label-kicker">Trousseau Reservation Confirmed</p>
                    <h3 className="font-display text-3xl text-[#5A0F1E]">
                      Thank You, {buyerName}
                    </h3>
                    <p className="text-sm text-[#5C494E] leading-relaxed">
                      Reference <strong className="text-[#1A0F12] tabular-nums">{orderRef}</strong> is registered with our Jalandhar bridal concierge. We will reach out on{' '}
                      <strong>{buyerPhone}</strong> shortly to confirm measurements and dispatch.
                    </p>
                    <button
                      type="button"
                      onClick={closeBag}
                      className="mt-4 px-6 py-3 bg-[#5A0F1E] text-[#FBF6EE] text-xs uppercase tracking-[0.22em]"
                    >
                      Continue Exploring
                    </button>
                  </div>
                ) : checkoutStep === 'details' ? (
                  <form id="bag-checkout-form" onSubmit={handleConfirmOrder} className="space-y-4">
                    <p className="font-display text-2xl text-[#5A0F1E]">
                      Concierge Order Reservation
                    </p>
                    <p className="text-xs text-[#5C494E]">
                      Reserve your pieces with our Jalandhar flagship. Payment via Razorpay, UPI, Bank Transfer, or In-Store Settlement after measurement confirmation.
                    </p>
                    {checkoutError && (
                      <p className="text-xs text-[#8F131F] border border-[#8F131F]/30 bg-[#8F131F]/5 p-3">
                        {checkoutError}
                      </p>
                    )}
                    <div>
                      <label htmlFor="checkout-name" className="block text-[11px] uppercase tracking-[0.2em] text-[#5C494E] mb-1.5">
                        Full Name *
                      </label>
                      <input
                        id="checkout-name"
                        type="text"
                        required
                        value={buyerName}
                        onChange={(e) => setBuyerName(e.target.value)}
                        placeholder="e.g. Harleen Kaur"
                        className="w-full px-3.5 py-2.5 bg-white border border-[#C9A24B]/40 text-sm focus:border-[#5A0F1E]"
                      />
                    </div>
                    <div>
                      <label htmlFor="checkout-phone" className="block text-[11px] uppercase tracking-[0.2em] text-[#5C494E] mb-1.5">
                        Phone / WhatsApp Number *
                      </label>
                      <input
                        id="checkout-phone"
                        type="tel"
                        required
                        value={buyerPhone}
                        onChange={(e) => setBuyerPhone(e.target.value)}
                        placeholder="+91 98XXX XXXXX"
                        className="w-full px-3.5 py-2.5 bg-white border border-[#C9A24B]/40 text-sm focus:border-[#5A0F1E]"
                      />
                    </div>
                    <div>
                      <label htmlFor="checkout-city" className="block text-[11px] uppercase tracking-[0.2em] text-[#5C494E] mb-1.5">
                        City & Country *
                      </label>
                      <input
                        id="checkout-city"
                        type="text"
                        required
                        value={buyerCity}
                        onChange={(e) => setBuyerCity(e.target.value)}
                        placeholder="Jalandhar, Punjab / Toronto, Canada"
                        className="w-full px-3.5 py-2.5 bg-white border border-[#C9A24B]/40 text-sm focus:border-[#5A0F1E]"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => setCheckoutStep('bag')}
                      className="text-xs uppercase tracking-[0.18em] text-[#5A0F1E] underline"
                    >
                      Back to Bag
                    </button>
                  </form>
                ) : cart.length === 0 ? (
                  <div className="py-16 text-center space-y-4">
                    <ShoppingBag className="w-10 h-10 mx-auto text-[#C9A24B]" strokeWidth={1.1} />
                    <p className="font-display text-2xl text-[#5A0F1E]">
                      Your trousseau bag awaits.
                    </p>
                    <p className="text-sm text-[#5C494E] max-w-xs mx-auto">
                      {BRAND_CONFIG.microcopy.trousseau}
                    </p>
                    <button
                      type="button"
                      onClick={() => goTo('/collections')}
                      className="inline-flex items-center gap-2 px-6 py-3 bg-[#5A0F1E] text-[#FBF6EE] text-xs uppercase tracking-[0.22em]"
                    >
                      Explore Bridal Couture <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.25} />
                    </button>
                  </div>
                ) : (
                  <div className="space-y-5">
                    {cart.map((item) => (
                      <div
                        key={item.id}
                        className="flex gap-4 pb-5 border-b border-[#C9A24B]/20"
                      >
                        <button
                          type="button"
                          onClick={() => goTo(`/product/${item.slug}`)}
                          className="w-20 h-28 bg-[#EADBC0]/40 shrink-0 overflow-hidden border border-[#C9A24B]/25"
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            className={`w-full h-full ${
                              item.image.endsWith('.png') ? 'object-contain p-1' : 'object-cover object-top'
                            }`}
                          />
                        </button>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="font-display text-lg text-[#1A0F12] leading-snug">
                              {item.name}
                            </h3>
                            <button
                              type="button"
                              onClick={() => removeFromCart(item.id)}
                              aria-label={`Remove ${item.name}`}
                              className="text-[#5C494E] hover:text-[#5A0F1E] p-1"
                            >
                              <Trash2 className="w-4 h-4" strokeWidth={1.25} />
                            </button>
                          </div>
                          <p className="text-xs text-[#5C494E] mt-0.5">
                            Size: {item.size} · {item.color}
                          </p>
                          <div className="mt-3 flex items-center justify-between">
                            <div className="inline-flex items-center border border-[#C9A24B]/35">
                              <button
                                type="button"
                                onClick={() => updateCartQuantity(item.id, -1)}
                                aria-label={`Decrease quantity of ${item.name}`}
                                className="w-7 h-7 flex items-center justify-center hover:bg-[#EADBC0]/50"
                              >
                                <Minus className="w-3 h-3" strokeWidth={1.25} />
                              </button>
                              <span className="w-8 text-center text-xs tabular-nums">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateCartQuantity(item.id, 1)}
                                aria-label={`Increase quantity of ${item.name}`}
                                className="w-7 h-7 flex items-center justify-center hover:bg-[#EADBC0]/50"
                              >
                                <Plus className="w-3 h-3" strokeWidth={1.25} />
                              </button>
                            </div>
                            <span className="text-sm font-medium tabular-nums">
                              {formatINR(item.price * item.quantity)}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}

                    {/* Gift Note Option */}
                    <div className="pt-2">
                      <label
                        htmlFor="bag-gift-note"
                        className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#5A0F1E] mb-2"
                      >
                        <Gift className="w-3.5 h-3.5 text-[#C9A24B]" strokeWidth={1.25} />
                        <span>Add Complimentary Shagun / Gift Note</span>
                      </label>
                      <textarea
                        id="bag-gift-note"
                        rows={2}
                        value={giftNote}
                        onChange={(e) => setGiftNote(e.target.value)}
                        placeholder="Write a personal wedding blessing or tailoring note..."
                        className="w-full px-3 py-2 bg-white border border-[#C9A24B]/35 text-xs focus:border-[#5A0F1E] resize-none"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Drawer Footer */}
              {cart.length > 0 && checkoutStep !== 'confirmed' && (
                <div className="px-6 py-5 border-t border-[#C9A24B]/25 bg-[#FBF6EE] space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#5C494E]">Estimated Subtotal</span>
                    <span className="font-display text-2xl text-[#5A0F1E] tabular-nums">
                      {formatINR(cartTotals.subtotal)}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#5C494E]">
                    Includes GST, heirloom garment wrap & complimentary master alterations.
                  </p>

                  {checkoutStep === 'bag' ? (
                    <div className="space-y-2.5 pt-1">
                      <button
                        type="button"
                        onClick={() => setCheckoutStep('details')}
                        className="btn-gold-shimmer w-full py-3.5 bg-[#5A0F1E] text-[#FBF6EE] text-xs uppercase tracking-[0.24em] hover:bg-[#3B0A14]"
                      >
                        Reserve Trousseau Order
                      </button>
                      <a
                        href={buildWhatsAppLink(
                          BRAND_CONFIG.store.whatsappNumber,
                          `Sat Sri Akal HEER Atelier! I would like to enquire about my trousseau bag:\n${whatsappCartSummary}${giftNote ? `\nNote: ${giftNote}` : ''}`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-3 border border-[#5A0F1E]/35 text-[#5A0F1E] text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-2 hover:border-[#C9A24B]"
                      >
                        <MessageCircle className="w-4 h-4" strokeWidth={1.25} />
                        <span>Order via WhatsApp Concierge</span>
                      </a>
                    </div>
                  ) : (
                    <button
                      type="submit"
                      form="bag-checkout-form"
                      className="btn-gold-shimmer w-full py-3.5 bg-[#5A0F1E] text-[#FBF6EE] text-xs uppercase tracking-[0.24em]"
                    >
                      Confirm Bridal Reservation
                    </button>
                  )}
                </div>
              )}
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Slide-In Wishlist Drawer */}
      <AnimatePresence>
        {isWishlistOpen && (
          <div className="fixed inset-0 z-[85]" role="dialog" aria-modal="true" aria-label="Saved Wishlist">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsWishlistOpen(false)}
              className="absolute inset-0 bg-[#1A0F12]/60 backdrop-blur-xs"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
              className="absolute right-0 top-0 bottom-0 w-full max-w-md bg-[#FBF6EE] text-[#1A0F12] flex flex-col border-l border-[#C9A24B]/30 shadow-2xl"
            >
              <div className="px-6 py-5 border-b border-[#C9A24B]/25 flex items-center justify-between">
                <div>
                  <p className="label-kicker">Saved Trousseau</p>
                  <h2 className="font-display text-2xl text-[#5A0F1E]">
                    Your Wishlist ({wishlistProducts.length})
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setIsWishlistOpen(false)}
                  aria-label="Close wishlist"
                  className="p-2 text-[#5A0F1E]"
                >
                  <X className="w-5 h-5" strokeWidth={1.25} />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
                {wishlistProducts.length === 0 ? (
                  <div className="py-16 text-center space-y-3">
                    <Heart className="w-9 h-9 mx-auto text-[#C9A24B]" strokeWidth={1.1} />
                    <p className="font-display text-2xl text-[#5A0F1E]">No saved creations yet.</p>
                    <p className="text-xs text-[#5C494E]">
                      Tap the heart on any lehenga, gown, or jewellery piece to shortlist it for your Jalandhar visit.
                    </p>
                  </div>
                ) : (
                  wishlistProducts.map((p) => (
                    <div
                      key={p.id}
                      className="flex gap-4 pb-4 border-b border-[#C9A24B]/20 items-center"
                    >
                      <button
                        type="button"
                        onClick={() => goTo(`/product/${p.slug}`)}
                        className="w-20 h-24 bg-[#EADBC0]/40 shrink-0 overflow-hidden border border-[#C9A24B]/25"
                      >
                        <img
                          src={p.images[0]}
                          alt={p.alt}
                          className={`w-full h-full ${
                            p.images[0].endsWith('.png') ? 'object-contain p-1' : 'object-cover object-top'
                          }`}
                        />
                      </button>
                      <div className="flex-1 min-w-0">
                        <p className="text-[10px] uppercase tracking-[0.2em] text-[#8C6D32]">
                          {p.category}
                        </p>
                        <button
                          type="button"
                          onClick={() => goTo(`/product/${p.slug}`)}
                          className="font-display text-lg text-[#1A0F12] text-left hover:text-[#5A0F1E]"
                        >
                          {p.name}
                        </button>
                        <p className="text-sm font-medium tabular-nums mt-0.5">
                          {formatINR(p.price)}
                        </p>
                        <div className="flex items-center gap-4 mt-2">
                          <button
                            type="button"
                            onClick={() => {
                              addToCart({
                                productId: p.id,
                                slug: p.slug,
                                name: p.name,
                                price: p.price,
                                image: p.images[0],
                                size: p.sizes[0],
                                color: p.colors[0].name,
                              });
                              setIsWishlistOpen(false);
                            }}
                            className="text-[11px] uppercase tracking-[0.18em] text-[#5A0F1E] underline"
                          >
                            Move to Bag
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleWishlist(p.id)}
                            className="text-[11px] uppercase tracking-[0.18em] text-[#5C494E]"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Search Overlay Modal */}
      <AnimatePresence>
        {isSearchOpen && (
          <div className="fixed inset-0 z-[85] flex items-start justify-center pt-16 sm:pt-24 px-4" role="dialog" aria-modal="true" aria-label="Search HEER catalog">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSearchOpen(false)}
              className="absolute inset-0 bg-[#1A0F12]/70 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              className="relative w-full max-w-3xl bg-[#FBF6EE] border border-[#C9A24B]/40 p-6 sm:p-8 shadow-2xl max-h-[80vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between gap-4 border-b border-[#C9A24B]/35 pb-4">
                <Search className="w-5 h-5 text-[#C9A24B] shrink-0" strokeWidth={1.25} />
                <input
                  type="search"
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search bridal lehengas, velvet, champagne gown, chooda, kaleere, sherwani..."
                  aria-label="Search bridal couture"
                  className="w-full bg-transparent text-lg font-display text-[#1A0F12] placeholder:text-[#5C494E]/60 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setIsSearchOpen(false)}
                  aria-label="Close search"
                  className="p-1 text-[#5A0F1E]"
                >
                  <X className="w-5 h-5" strokeWidth={1.25} />
                </button>
              </div>

              <div className="mt-6">
                <p className="label-kicker mb-4">
                  {query.trim()
                    ? `${searchResults.length} Creations Found`
                    : 'Curated Bridal Highlights'}
                </p>
                {searchResults.length === 0 ? (
                  <p className="text-sm text-[#5C494E] py-8">
                    No matching creations found for "{query}". Try searching "Velvet", "Kundan", "Kaleere", or "Sharara".
                  </p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {searchResults.slice(0, 6).map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => goTo(`/product/${p.slug}`)}
                        className="flex items-center gap-3.5 p-2.5 border border-[#C9A24B]/20 hover:border-[#C9A24B] text-left transition-colors bg-white/60"
                      >
                        <img
                          src={p.images[0]}
                          alt={p.alt}
                          className={`w-14 h-18 shrink-0 bg-[#EADBC0]/35 ${
                            p.images[0].endsWith('.png') ? 'object-contain p-1' : 'object-cover object-top'
                          }`}
                        />
                        <div className="min-w-0">
                          <p className="text-[10px] uppercase tracking-[0.2em] text-[#8C6D32]">
                            {p.category}
                          </p>
                          <p className="font-display text-lg text-[#1A0F12] truncate">
                            {p.name}
                          </p>
                          <p className="text-xs font-medium tabular-nums text-[#5A0F1E]">
                            {formatINR(p.price)}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Quick View Modal */}
      <AnimatePresence>
        {quickViewProduct && (
          <div className="fixed inset-0 z-[85] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label={`Quick view ${quickViewProduct.name}`}>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setQuickViewProduct(null)}
              className="absolute inset-0 bg-[#1A0F12]/70 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="relative w-full max-w-3xl bg-[#FBF6EE] border border-[#C9A24B]/40 grid grid-cols-1 md:grid-cols-2 overflow-hidden shadow-2xl max-h-[90vh] overflow-y-auto"
            >
              <button
                type="button"
                onClick={() => setQuickViewProduct(null)}
                aria-label="Close quick view"
                className="absolute top-3 right-3 z-10 w-9 h-9 bg-[#FBF6EE]/90 flex items-center justify-center text-[#5A0F1E] border border-[#C9A24B]/30"
              >
                <X className="w-4 h-4" strokeWidth={1.25} />
              </button>

              <div className="aspect-[3/4] md:aspect-auto bg-[#EADBC0]/40 overflow-hidden">
                <img
                  src={quickViewProduct.images[0]}
                  alt={quickViewProduct.alt}
                  className={`w-full h-full ${
                    quickViewProduct.images[0].endsWith('.png')
                      ? 'object-contain p-6'
                      : 'object-cover object-top'
                  }`}
                />
              </div>

              <div className="p-6 sm:p-8 flex flex-col justify-between gap-5">
                <div>
                  <p className="label-kicker">
                    {quickViewProduct.collection} · {quickViewProduct.availability}
                  </p>
                  <h3 className="font-display text-3xl text-[#5A0F1E] mt-2 leading-tight">
                    {quickViewProduct.name}
                  </h3>
                  <p className="text-lg font-medium tabular-nums mt-2 text-[#1A0F12]">
                    {formatINR(quickViewProduct.price)}
                  </p>
                  <p className="text-sm text-[#5C494E] mt-3 leading-relaxed">
                    {quickViewProduct.description}
                  </p>

                  <div className="mt-5 space-y-3">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.2em] text-[#5C494E] mb-2">
                        Select Size
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {quickViewProduct.sizes.map((s) => {
                          const active = (qvSize || quickViewProduct.sizes[0]) === s;
                          return (
                            <button
                              key={s}
                              type="button"
                              onClick={() => setQvSize(s)}
                              className={`px-3 py-1.5 text-xs border transition-colors ${
                                active
                                  ? 'bg-[#5A0F1E] text-[#FBF6EE] border-[#5A0F1E]'
                                  : 'border-[#C9A24B]/40 text-[#1A0F12] hover:border-[#5A0F1E]'
                              }`}
                            >
                              {s}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-2.5 pt-3 border-t border-[#C9A24B]/20">
                  <button
                    type="button"
                    onClick={() => {
                      addToCart({
                        productId: quickViewProduct.id,
                        slug: quickViewProduct.slug,
                        name: quickViewProduct.name,
                        price: quickViewProduct.price,
                        image: quickViewProduct.images[0],
                        size: qvSize || quickViewProduct.sizes[0],
                        color: qvColor || quickViewProduct.colors[0].name,
                      });
                      setQuickViewProduct(null);
                      setQvSize('');
                      setQvColor('');
                    }}
                    className="btn-gold-shimmer w-full py-3.5 bg-[#5A0F1E] text-[#FBF6EE] text-xs uppercase tracking-[0.24em]"
                  >
                    Add to Bridal Bag
                  </button>
                  <Link
                    to={`/product/${quickViewProduct.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      goTo(`/product/${quickViewProduct.slug}`);
                    }}
                    className="block w-full text-center py-2.5 text-xs uppercase tracking-[0.2em] text-[#5A0F1E] hover:text-[#C9A24B]"
                  >
                    View Full Craft Details
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
