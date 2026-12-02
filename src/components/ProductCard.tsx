import { Link, useNavigate } from 'react-router-dom';
import { Eye, Heart, Video } from 'lucide-react';
import { formatINR, type Product } from '../utils/commerce';
import { useStore } from '../context/StoreContext';

interface ProductCardProps {
  product: Product;
  aspectClass?: string;
  darkSurface?: boolean;
}

export function ProductCard({
  product,
  aspectClass = 'aspect-[3/4]',
  darkSurface = false,
}: ProductCardProps) {
  const {
    isWishlisted,
    toggleWishlist,
    setQuickViewProduct,
    setAppointmentPrefill,
    triggerRouteCurtain,
  } = useStore();
  const navigate = useNavigate();

  const saved = isWishlisted(product.id);
  const primaryImage = product.images[0];
  const secondaryImage = product.images[1] ?? product.images[0];

  const handleOpenProduct = (e: React.MouseEvent) => {
    e.preventDefault();
    triggerRouteCurtain(() => navigate(`/product/${product.slug}`));
  };

  const handleVideoCall = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setAppointmentPrefill({
      outfitName: product.name,
      visitType: 'Live Video Call',
      occasion: product.occasions[0] || 'Phera',
      notes: `Requesting a live video showcase of ${product.name} (${formatINR(product.price)}).`,
    });
    const bookingEl = document.getElementById('book-appointment');
    if (bookingEl) {
      bookingEl.scrollIntoView({ behavior: 'smooth' });
    } else {
      triggerRouteCurtain(() => navigate('/contact#book-appointment'));
    }
  };

  const isPrimaryCutout = primaryImage.endsWith('.png');
  const isSecondaryCutout = secondaryImage.endsWith('.png');
  const isJewellery = product.category === 'Jewellery';

  const getImageFitClass = (cutout: boolean) => {
    if (!cutout) return 'object-cover object-top';
    if (isJewellery) return 'object-contain p-3 scale-[1.16] drop-shadow-[0_12px_20px_rgba(26,15,18,0.14)]';
    return 'object-cover object-top pt-2 drop-shadow-[0_14px_22px_rgba(26,15,18,0.16)]';
  };

  return (
    <article className="group flex flex-col">
      <div
        className={`relative ${aspectClass} overflow-hidden border ${
          darkSurface
            ? 'bg-[radial-gradient(circle_at_50%_40%,#3F0E19_0%,#24060D_100%)] border-[#C9A24B]/25'
            : 'bg-[radial-gradient(circle_at_50%_38%,#FBF6EE_0%,#EAE0CE_100%)] border-[#C9A24B]/25'
        }`}
        data-cursor="View"
      >
        <Link
          to={`/product/${product.slug}`}
          onClick={handleOpenProduct}
          aria-label={`View ${product.name}`}
          className="block w-full h-full relative"
        >
          <img
            src={primaryImage}
            alt={product.alt}
            loading="lazy"
            className={`w-full h-full transition-all duration-700 ease-out ${getImageFitClass(
              isPrimaryCutout
            )} group-hover:scale-[1.08] ${
              secondaryImage !== primaryImage ? 'group-hover:opacity-0' : ''
            }`}
          />
          {secondaryImage !== primaryImage && (
            <img
              src={secondaryImage}
              alt={`${product.name} — alternate angle`}
              loading="lazy"
              className={`absolute inset-0 w-full h-full opacity-0 group-hover:opacity-100 transition-all duration-700 ease-out ${getImageFitClass(
                isSecondaryCutout
              )}`}
            />
          )}
        </Link>

        {/* Subtle Top-Left Single Unboxed Availability Text (Zero Pill Clutter) */}
        <div className="pointer-events-none absolute top-3 left-3 z-10">
          <span
            className={`text-[10px] uppercase tracking-[0.22em] px-2.5 py-1 backdrop-blur-xs ${
              product.availability === 'Ready to Ship'
                ? 'bg-[#FBF6EE]/90 text-[#5A0F1E]'
                : 'bg-[#3B0A14]/85 text-[#E6C979]'
            }`}
          >
            {product.availability}
          </span>
        </div>

        {/* Rising Editorial Hover Action Bar */}
        <div className="absolute inset-x-3 bottom-3 z-10 flex items-center justify-center gap-2 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 focus-within:translate-y-0 focus-within:opacity-100 transition-all duration-300 ease-out">
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setQuickViewProduct(product);
            }}
            aria-label={`Quick view ${product.name}`}
            className="h-10 px-3 bg-[#FBF6EE]/95 text-[#1A0F12] hover:bg-[#5A0F1E] hover:text-[#FBF6EE] transition-colors flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] whitespace-nowrap"
          >
            <Eye className="w-3.5 h-3.5" strokeWidth={1.25} />
            <span>Quick View</span>
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleWishlist(product.id);
            }}
            aria-label={saved ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
            className={`h-10 w-10 flex items-center justify-center transition-colors ${
              saved
                ? 'bg-[#5A0F1E] text-[#E6C979]'
                : 'bg-[#FBF6EE]/95 text-[#1A0F12] hover:bg-[#5A0F1E] hover:text-[#FBF6EE]'
            }`}
          >
            <Heart
              className="w-4 h-4"
              strokeWidth={1.25}
              fill={saved ? 'currentColor' : 'none'}
            />
          </button>

          {product.videoConsultationAvailable && (
            <button
              type="button"
              onClick={handleVideoCall}
              aria-label={`Try ${product.name} via live video`}
              title="Try on via Video"
              className="h-10 w-10 bg-[#FBF6EE]/95 text-[#1A0F12] hover:bg-[#C9A24B] hover:text-[#1A0F12] transition-colors flex items-center justify-center"
            >
              <Video className="w-4 h-4" strokeWidth={1.25} />
            </button>
          )}
        </div>
      </div>

      {/* Gold Underline Slide-In Accent */}
      <div className="h-[1px] w-full bg-[#C9A24B]/20 relative overflow-hidden mt-3.5">
        <div className="h-full w-full bg-[#C9A24B] -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out" />
      </div>

      {/* Product Typography & Metadata */}
      <div className="pt-3 flex flex-col gap-1">
        <div
          className={`flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] ${
            darkSurface ? 'text-[#E6C979]/85' : 'text-[#8C6D32]'
          }`}
        >
          <span>{product.category}</span>
          {product.videoConsultationAvailable && (
            <>
              <span aria-hidden="true">·</span>
              <span>Video Trial</span>
            </>
          )}
        </div>

        <Link
          to={`/product/${product.slug}`}
          onClick={handleOpenProduct}
          className={`font-display text-xl sm:text-[22px] leading-snug transition-colors ${
            darkSurface
              ? 'text-[#FBF6EE] hover:text-[#E6C979]'
              : 'text-[#1A0F12] hover:text-[#5A0F1E]'
          }`}
        >
          {product.name}
        </Link>

        <div className="flex items-center justify-between pt-1">
          <p
            className={`font-sans-ui text-[15px] font-medium tabular-nums ${
              darkSurface ? 'text-[#EADBC0]' : 'text-[#1A0F12]'
            }`}
          >
            {formatINR(product.price)}
          </p>
          <div className="flex items-center gap-1.5" aria-label="Available colours">
            {product.colors.map((c) => (
              <span
                key={c.name}
                title={c.name}
                className="w-3 h-3 rounded-full border border-[#C9A24B]/50"
                style={{ backgroundColor: c.hex }}
              />
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
