import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { PRANA_CATEGORIES, type CategorySlug } from '../../config/brandAssets';
import { CATEGORY_FEATURED_IMAGES } from '../../config/collectionCatalog';
import { useRouter } from '../../router/RouterContext';
import { GlassSurface } from '../ui/GlassSurface';

interface CategoriesSectionProps {
  onSelectCategory: (category: CategorySlug) => void;
}

export function CategoriesSection({ onSelectCategory }: CategoriesSectionProps) {
  const { navigate } = useRouter();
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const handleChooseCategory = (slug: CategorySlug) => {
    onSelectCategory(slug);
    navigate('/shop', { scrollTargetId: null });
  };

  return (
    <section
      id="categories"
      aria-labelledby="prana-categories-heading"
      className="mx-auto max-w-[76rem] px-4 sm:px-8 lg:px-12 py-12 sm:py-16 md:py-24"
    >
      <div className="flex flex-col gap-3 sm:gap-4 md:flex-row md:items-end md:justify-between">
        <div className="max-w-xl">
          <p className="text-[0.8rem] sm:text-[0.84rem] tracking-[0.14em] text-[#6C5B82]">
            Categories
          </p>
          <h2
            id="prana-categories-heading"
            className="mt-2.5 sm:mt-3 font-[family-name:var(--font-display)] text-[clamp(2rem,3.4vw,3.1rem)] font-light leading-[1.12] text-[#28193A]"
          >
            Three foundational forms
          </h2>
        </div>

        <p className="max-w-sm text-[0.94rem] leading-relaxed text-[#4A3960]">
          Select a form to explore its natural-stone compositions within the
          PRANA collection below.
        </p>
      </div>

      <div className="mt-8 sm:mt-12 grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-3 lg:gap-8">
        {PRANA_CATEGORIES.map((category) => {
          const featuredImage = CATEGORY_FEATURED_IMAGES[category.slug];
          const imageFailed = failedImages[category.slug];

          return (
            <GlassSurface
              key={category.slug}
              interactive
              className="flex flex-col p-5 sm:p-7"
            >
              <div className="flex items-center justify-between text-[0.82rem] text-[#6C5B82]">
                <span className="tabular-nums tracking-[0.12em]">
                  {category.editorialIndex}
                </span>
                <span className="tracking-[0.06em]">Collection Form</span>
              </div>

              {/* Studio category photograph */}
              <div className="mt-4 sm:mt-5 aspect-[4/3] w-full overflow-hidden rounded-[1rem] prana-asset-frame">
                {imageFailed ? (
                  <div className="flex h-full w-full flex-col items-center justify-center px-5 text-center">
                    <span className="font-[family-name:var(--font-display)] text-[1.6rem] font-light tracking-[0.04em] text-[#28193A]">
                      {category.name}
                    </span>
                  </div>
                ) : (
                  <img
                    src={featuredImage.src}
                    alt={featuredImage.alt}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({
                        ...prev,
                        [category.slug]: true,
                      }))
                    }
                    className="h-full w-full object-cover"
                  />
                )}
              </div>

              <div className="mt-5 sm:mt-6 flex flex-1 flex-col justify-between">
                <div>
                  <h3 className="font-[family-name:var(--font-display)] text-[1.65rem] sm:text-[1.75rem] font-normal leading-tight text-[#28193A]">
                    {category.name}
                  </h3>
                  <p className="mt-2.5 sm:mt-3 text-[0.92rem] leading-[1.68] text-[#4A3960]">
                    {category.summary}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleChooseCategory(category.slug)}
                  className="mt-5 sm:mt-7 inline-flex min-h-[44px] w-fit items-center gap-2 text-[0.86rem] tracking-[0.08em] text-[#28193A] cursor-pointer transition-colors duration-200 hover:text-[#6C5B82]"
                >
                  <span>View {category.name}</span>
                  <ArrowRight size={15} strokeWidth={1.6} />
                </button>
              </div>
            </GlassSurface>
          );
        })}
      </div>
    </section>
  );
}
