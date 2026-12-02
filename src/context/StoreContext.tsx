import React, { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';
import { PRODUCTS } from '../data/catalog';
import { calculateCartTotals, type CartItem, type Product } from '../utils/commerce';
import { BRAND_CONFIG } from '../config/brand';

export interface AppointmentPrefill {
  outfitName?: string;
  visitType?: 'In-Store (Jalandhar)' | 'Live Video Call' | 'WhatsApp Consultation';
  occasion?: string;
  notes?: string;
}

interface StoreContextValue {
  cart: CartItem[];
  wishlistIds: string[];
  recentlyViewedIds: string[];
  giftNote: string;
  setGiftNote: (note: string) => void;
  isBagOpen: boolean;
  setIsBagOpen: (open: boolean) => void;
  isWishlistOpen: boolean;
  setIsWishlistOpen: (open: boolean) => void;
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  quickViewProduct: Product | null;
  setQuickViewProduct: (product: Product | null) => void;
  appointmentPrefill: AppointmentPrefill | null;
  setAppointmentPrefill: (prefill: AppointmentPrefill | null) => void;
  soundEnabled: boolean;
  toggleSound: () => void;
  isTransitioning: boolean;
  triggerRouteCurtain: (callback: () => void) => void;
  addToCart: (item: Omit<CartItem, 'id' | 'quantity'>, qty?: number) => void;
  updateCartQuantity: (id: string, delta: number) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  recordRecentlyViewed: (productId: string) => void;
  cartTotals: ReturnType<typeof calculateCartTotals>;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const CART_STORAGE_KEY = 'heer_wedding_bag_v1';
const WISHLIST_STORAGE_KEY = 'heer_wedding_wishlist_v1';
const RECENT_STORAGE_KEY = 'heer_wedding_recent_v1';

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore storage errors
    }
    return [];
  });

  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(WISHLIST_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return ['heer-bl-01'];
  });

  const [recentlyViewedIds, setRecentlyViewedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(RECENT_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return ['heer-bl-01', 'heer-cg-01', 'heer-jw-01', 'heer-ck-01'];
  });

  const [giftNote, setGiftNote] = useState('');
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [appointmentPrefill, setAppointmentPrefill] = useState<AppointmentPrefill | null>(null);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistIds));
    } catch {
      // ignore
    }
  }, [wishlistIds]);

  useEffect(() => {
    try {
      localStorage.setItem(RECENT_STORAGE_KEY, JSON.stringify(recentlyViewedIds));
    } catch {
      // ignore
    }
  }, [recentlyViewedIds]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  }, []);

  const addToCart = useCallback(
    (item: Omit<CartItem, 'id' | 'quantity'>, qty = 1) => {
      const compositeId = `${item.productId}__${item.size}__${item.color}`;
      setCart((prev) => {
        const existing = prev.find((c) => c.id === compositeId);
        if (existing) {
          return prev.map((c) =>
            c.id === compositeId ? { ...c, quantity: c.quantity + qty } : c
          );
        }
        return [...prev, { ...item, id: compositeId, quantity: qty }];
      });
      setIsBagOpen(true);
      showToast(`Added "${item.name}" to your bridal trousseau bag`);
    },
    [showToast]
  );

  const updateCartQuantity = useCallback((id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((c) => (c.id === id ? { ...c, quantity: c.quantity + delta } : c))
        .filter((c) => c.quantity > 0)
    );
  }, []);

  const removeFromCart = useCallback((id: string) => {
    setCart((prev) => prev.filter((c) => c.id !== id));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
    setGiftNote('');
  }, []);

  const toggleWishlist = useCallback(
    (productId: string) => {
      setWishlistIds((prev) => {
        const exists = prev.includes(productId);
        const product = PRODUCTS.find((p) => p.id === productId);
        if (exists) {
          showToast(`Removed ${product?.name ?? 'item'} from Wishlist`);
          return prev.filter((id) => id !== productId);
        }
        showToast(`Saved ${product?.name ?? 'item'} to Wishlist`);
        return [productId, ...prev];
      });
    },
    [showToast]
  );

  const isWishlisted = useCallback(
    (productId: string) => wishlistIds.includes(productId),
    [wishlistIds]
  );

  const recordRecentlyViewed = useCallback((productId: string) => {
    setRecentlyViewedIds((prev) => {
      const next = [productId, ...prev.filter((id) => id !== productId)];
      return next.slice(0, 6);
    });
  }, []);

  // Gentle synthesized Indian Tanpura / Sitar ambient drone via Web Audio API (zero external audio dependencies)
  const stopAudio = useCallback(() => {
    if (masterGainRef.current && audioCtxRef.current) {
      const now = audioCtxRef.current.currentTime;
      masterGainRef.current.gain.cancelScheduledValues(now);
      masterGainRef.current.gain.linearRampToValueAtTime(0.0001, now + 0.4);
      const ctx = audioCtxRef.current;
      window.setTimeout(() => {
        ctx.close().catch(() => {});
      }, 450);
    }
    audioCtxRef.current = null;
    masterGainRef.current = null;
  }, []);

  const startAudio = useCallback(() => {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
      masterGain.gain.linearRampToValueAtTime(0.035, ctx.currentTime + 1.2);

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(680, ctx.currentTime);
      filter.connect(masterGain);
      masterGain.connect(ctx.destination);

      // Tanpura Sa (C3 = 130.81Hz), Pa (G3 = 196.0Hz), Sa (C4 = 261.63Hz), Ga (E4 = 329.63Hz)
      const freqs = [130.81, 196.0, 261.63, 329.63];
      freqs.forEach((f, idx) => {
        const osc = ctx.createOscillator();
        const oscGain = ctx.createGain();
        osc.type = idx % 2 === 0 ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(f, ctx.currentTime);
        osc.detune.setValueAtTime((idx - 1.5) * 3.5, ctx.currentTime);
        oscGain.gain.setValueAtTime(idx === 0 ? 0.35 : 0.18, ctx.currentTime);

        // Subtle shimmer LFO
        const lfo = ctx.createOscillator();
        const lfoGain = ctx.createGain();
        lfo.frequency.setValueAtTime(0.18 + idx * 0.07, ctx.currentTime);
        lfoGain.gain.setValueAtTime(0.04, ctx.currentTime);
        lfo.connect(lfoGain);
        lfoGain.connect(oscGain.gain);
        lfo.start();

        osc.connect(oscGain);
        oscGain.connect(filter);
        osc.start();
      });

      audioCtxRef.current = ctx;
      masterGainRef.current = masterGain;
    } catch {
      // Web Audio blocked or unavailable
    }
  }, []);

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      if (next) {
        startAudio();
      } else {
        stopAudio();
      }
      return next;
    });
  }, [startAudio, stopAudio]);

  useEffect(() => {
    return () => {
      stopAudio();
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, [stopAudio]);

  const triggerRouteCurtain = useCallback((callback: () => void) => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      callback();
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      return;
    }
    setIsTransitioning(true);
    window.setTimeout(() => {
      callback();
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      window.setTimeout(() => {
        setIsTransitioning(false);
      }, 360);
    }, 340);
  }, []);

  const cartTotals = calculateCartTotals(cart, BRAND_CONFIG.commerce.freeShippingThreshold);

  return (
    <StoreContext.Provider
      value={{
        cart,
        wishlistIds,
        recentlyViewedIds,
        giftNote,
        setGiftNote,
        isBagOpen,
        setIsBagOpen,
        isWishlistOpen,
        setIsWishlistOpen,
        isSearchOpen,
        setIsSearchOpen,
        quickViewProduct,
        setQuickViewProduct,
        appointmentPrefill,
        setAppointmentPrefill,
        soundEnabled,
        toggleSound,
        isTransitioning,
        triggerRouteCurtain,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        toggleWishlist,
        isWishlisted,
        recordRecentlyViewed,
        cartTotals,
        toastMessage,
        showToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
}
