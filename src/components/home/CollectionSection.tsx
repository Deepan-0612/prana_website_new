import { useState } from 'react';
import { Check, MessageCircle, Plus, ShoppingBag } from 'lucide-react';
import { type CategorySlug } from '../../config/brandAssets';
import { PRANA_COLLECTION_PIECES } from '../../config/collectionCatalog';
import { useOrder } from '../../context/OrderContext';
import {
  buildWhatsAppOrderMessage,
  buildWhatsAppUrl,
} from '../../utils/whatsappOrder';
import { GlassSurface } from '../ui/GlassSurface';

interface CollectionSectionProps {
  selectedCategory: CategorySlug;
  onSelectCategory: (category: CategorySlug) => void;
  showTopDivider?: boolean;
}

const FILTER_OPTIONS: readonly { slug: CategorySlug; label: string }[] = [
  { slug: 'all', label: 'All' },
  { slug: 'bracelets', label: 'Bracelets' },
  { slug: 'chains', label: 'Chains' },
  { slug: 'rings', label: 'Rings' },
];

export function CollectionSection({
  selectedCategory,
  onSelectCategory,
  showTopDivider = false,
}: CollectionSectionProps) {
  const { items, totalItems, addItem, openDrawer, recentlyAddedKey } =
    useOrder();
  const [selectedFits, setSelectedFits] = useState<Record<string, string>>({});
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visiblePieces =
    selectedCategory === 'all'
      ? (['bracelets', 'chains', 'rings'] as const).flatMap((slug) =>
          PRANA_COLLECTION_PIECES.filter(
            (piece) => piece.categorySlug === slug,
          ).slice(0, 4),
        )
      : PRANA_COLLECTION_PIECES.filter(
          (piece) => piece.categorySlug === selectedCategory,
        );

  return (
    <section
      id="collection"
      aria-labelledby="prana-collection-heading"
      className="mx-auto max-w-[76rem] scroll-mt-24 px-4 sm:px-8 lg:px-12 py-12 sm:py-16 md:py-24"
    >
      {showTopDivider && (
        <div className="prana-divider mb-12 sm:mb-16 md:mb-20" />
      )}

      <div className="flex flex-col gap-6 sm:gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-xl">
          <p className="text-[0.8rem] sm:text-[0.84rem] tracking-[0.14em] text-[#6C5B82]">
            Shopping Collection
          </p>
          <h2
            id="prana-collection-heading"
            className="mt-2.5 sm:mt-3 font-[family-name:var(--font-display)] text-[clamp(2rem,3.4vw,3.1rem)] font-light leading-[1.12] text-[#28193A]"
          >
            The PRANA Collection
          </h2>
          <p className="mt-3 sm:mt-4 text-[0.94rem] sm:text-[0.96rem] leading-[1.7] text-[#4A3960]">
            Select your preferred piece and fit across bracelets, chains, and
            rings to add it to your WhatsApp order or send a direct request.
          </p>
        </div>

        {/* Functional Category Filter Tabs — single row on both mobile and desktop */}
        <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 w-full lg:w-auto">
          <div
            role="group"
            aria-label="Filter collection by category"
            className="grid grid-cols-4 sm:inline-flex w-full sm:w-fit items-center gap-1 sm:gap-1.5 rounded-full prana-glass p-1.5"
          >
            {FILTER_OPTIONS.map((option) => {
              const active = selectedCategory === option.slug;
              return (
                <button
                  key={option.slug}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onSelectCategory(option.slug)}
                  className={`min-h-[44px] sm:min-h-[40px] rounded-full px-2 sm:px-5 text-[0.76rem] sm:text-[0.84rem] tracking-[0.04em] sm:tracking-[0.06em] whitespace-nowrap shrink-0 cursor-pointer transition-all duration-200 ${
                    active
                      ? 'bg-[#3B2654] text-[#FAF8FE] shadow-sm'
                      : 'text-[#4A3960] hover:bg-white/55 hover:text-[#28193A]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>

          {totalItems > 0 && (
            <button
              type="button"
              onClick={openDrawer}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#3B2654] px-5 text-[0.84rem] tracking-[0.05em] text-[#FAF8FE] whitespace-nowrap shrink-0 transition-colors hover:bg-[#29183D] cursor-pointer"
            >
              <ShoppingBag size={15} strokeWidth={1.6} />
              <span className="tabular-nums">
                Review Order ({totalItems})
              </span>
            </button>
          )}
        </div>
      </div>

      {/* Responsive 1 -> 2 -> 4 Column Catalogue Grid */}
      <div
        data-testid="collection-grid"
        data-active-category={selectedCategory}
        className="mt-8 sm:mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-5 lg:grid-cols-4"
      >
        {visiblePieces.map((piece) => {
          const activeFit = selectedFits[piece.id] ?? piece.defaultFit;
          const variantSummary = `Fit: ${activeFit}`;
          const compositeKey = `${piece.id}::${variantSummary.toLowerCase()}`;
          const existingInOrder = items.find(
            (entry) => entry.key === compositeKey,
          );
          const justAdded = recentlyAddedKey === compositeKey;
          const imageFailed = failedImages[piece.id];

          const directWhatsappHref = buildWhatsAppUrl(
            buildWhatsAppOrderMessage([
              {
                key: compositeKey,
                id: piece.id,
                name: piece.name,
                category: piece.categoryName,
                variantSummary,
                imageSrc: piece.imageSrc,
                imageAlt: piece.imageAlt,
                quantity: 1,
              },
            ]),
          );

          return (
            <GlassSurface
              key={piece.id}
              className="group flex flex-col p-4"
            >
              <div className="relative aspect-square w-full overflow-hidden rounded-[0.9rem] prana-asset-frame">
                {imageFailed ? (
                  <div className="flex h-full w-full flex-col items-center justify-center px-4 text-center">
                    <span className="text-[0.74rem] tracking-[0.1em] text-[#6C5B82]">
                      {piece.categoryName}
                    </span>
                    <span className="mt-2 font-[family-name:var(--font-display)] text-[1.15rem] font-light text-[#28193A]">
                      {piece.name}
                    </span>
                  </div>
                ) : (
                  <img
                    src={piece.imageSrc}
                    alt={piece.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({
                        ...prev,
                        [piece.id]: true,
                      }))
                    }
                    className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                  />
                )}
              </div>

              <div className="mt-3.5 flex flex-1 flex-col justify-between">
                <div className="border-t border-[#3B2654]/10 pt-3 min-w-0">
                  <p className="text-[0.74rem] tracking-[0.08em] text-[#6C5B82]">
                    {piece.categoryName} · {piece.slotNumber}
                  </p>
                  <p className="mt-0.5 font-[family-name:var(--font-display)] text-[1.16rem] font-normal leading-[1.24] text-[#28193A]">
                    {piece.name}
                  </p>
                  <p className="mt-1 text-[0.78rem] text-[#6C5B82]">
                    {piece.stoneNote}
                  </p>
                </div>

                <div>
                  {/* Fit / Size Selection */}
                  <div className="mt-3">
                    <label htmlFor={`fit-${piece.id}`} className="sr-only">
                      Select fit for {piece.name}
                    </label>
                    <select
                      id={`fit-${piece.id}`}
                      value={activeFit}
                      onChange={(event) =>
                        setSelectedFits((prev) => ({
                          ...prev,
                          [piece.id]: event.target.value,
                        }))
                      }
                      className="w-full min-h-[44px] sm:min-h-[40px] rounded-xl border border-[#3B2654]/14 bg-white px-3 text-[1rem] sm:text-[0.8rem] text-[#28193A] focus:border-[#3B2654] focus:outline-none cursor-pointer"
                    >
                      {piece.fits.map((fitOption) => (
                        <option key={fitOption} value={fitOption}>
                          Fit: {fitOption}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* WhatsApp Ordering Controls */}
                  <div className="mt-2.5 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        addItem({
                          id: piece.id,
                          name: piece.name,
                          category: piece.categoryName,
                          variantSummary,
                          imageSrc: piece.imageSrc,
                          imageAlt: piece.imageAlt,
                        })
                      }
                      data-testid={`add-to-order-${piece.id}`}
                      className={`flex flex-1 min-h-[44px] sm:min-h-[42px] items-center justify-center gap-1.5 rounded-full px-3 text-[0.8rem] tracking-[0.04em] whitespace-nowrap cursor-pointer transition-colors duration-200 ${
                        justAdded || existingInOrder
                          ? 'bg-[#3B2654] text-[#FAF8FE] hover:bg-[#29183D]'
                          : 'border border-[#3B2654]/20 bg-white text-[#28193A] hover:bg-[#FAF9FC]'
                      }`}
                    >
                      {justAdded ? (
                        <>
                          <Check size={14} strokeWidth={1.7} />
                          <span>Added</span>
                        </>
                      ) : existingInOrder ? (
                        <>
                          <Plus size={14} strokeWidth={1.7} />
                          <span className="tabular-nums">
                            In Order ({existingInOrder.quantity})
                          </span>
                        </>
                      ) : (
                        <>
                          <Plus size={14} strokeWidth={1.7} />
                          <span>Add to Order</span>
                        </>
                      )}
                    </button>

                    <a
                      href={directWhatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Order ${piece.name} directly on WhatsApp`}
                      title={`Order ${piece.name} on WhatsApp`}
                      className="inline-flex min-h-[44px] min-w-[44px] sm:min-h-[42px] sm:min-w-[42px] shrink-0 items-center justify-center rounded-full border border-[#3B2654]/20 bg-white text-[#3B2654] transition-colors hover:bg-[#3B2654] hover:text-white"
                    >
                      <MessageCircle size={16} strokeWidth={1.7} />
                    </a>
                  </div>
                </div>
              </div>
            </GlassSurface>
          );
        })}
      </div>
    </section>
  );
}
