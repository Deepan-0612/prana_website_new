import type { MouseEvent } from 'react';
import {
  PRANA_BRAND_ASSETS,
  PRANA_CATEGORIES,
  type CategorySlug,
} from '../../config/brandAssets';
import { PRIMARY_NAV_ITEMS, type NavItemConfig } from '../../router/routes';
import { useRouter } from '../../router/RouterContext';
import { PranaLogoSlot } from '../ui/PranaLogoSlot';

interface FooterProps {
  onSelectCategory: (category: CategorySlug) => void;
}

export function Footer({ onSelectCategory }: FooterProps) {
  const { navigate } = useRouter();

  const handleNavClick = (
    event: MouseEvent<HTMLAnchorElement>,
    item: NavItemConfig,
  ) => {
    event.preventDefault();
    navigate(item.targetPath, { scrollTargetId: item.scrollTargetId ?? null });
  };

  const handleCategoryClick = (
    event: MouseEvent<HTMLAnchorElement>,
    slug: CategorySlug,
  ) => {
    event.preventDefault();
    onSelectCategory(slug);
    navigate('/shop', { scrollTargetId: null });
  };

  return (
    <footer className="mt-16 md:mt-24 border-t border-[#3B2654]/10 bg-white">
      <div className="mx-auto max-w-[76rem] px-4 sm:px-8 lg:px-12 py-12 sm:py-16 md:py-20">
        <div className="grid grid-cols-1 gap-10 sm:gap-12 md:grid-cols-12 md:items-start md:gap-12">
          {/* Brand Column */}
          <div className="md:col-span-7 space-y-4 sm:space-y-5">
            <a
              href="index.html"
              onClick={(event) => {
                event.preventDefault();
                navigate('/', { scrollTargetId: null });
              }}
              className="inline-flex items-center gap-3"
              aria-label="PRANA Home"
            >
              <PranaLogoSlot heightClassName="h-[30px]" />
              <img
                src={PRANA_BRAND_ASSETS.wordmarkSrc}
                alt={PRANA_BRAND_ASSETS.wordmarkAlt}
                draggable={false}
                referrerPolicy="no-referrer"
                className="h-[22px] w-auto object-contain select-none"
              />
            </a>
            <p className="max-w-sm text-[0.94rem] leading-relaxed text-[#4A3960]">
              Fine jewellery inspired by natural stones, personal meaning,
              intention, and individuality.
            </p>
          </div>

          {/* Single Vertical Link Column */}
          <div className="md:col-span-4 md:col-start-9 space-y-8">
            <div className="space-y-3">
              <h2 className="font-[family-name:var(--font-sans)] text-[0.84rem] font-medium tracking-[0.1em] text-[#6C5B82]">
                Navigation
              </h2>
              <ul className="flex flex-col gap-0.5">
                {PRIMARY_NAV_ITEMS.map((item) => (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={(event) => handleNavClick(event, item)}
                      className="inline-flex min-h-[44px] items-center text-[0.9rem] text-[#4A3960] transition-colors duration-200 hover:text-[#28193A]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="font-[family-name:var(--font-sans)] text-[0.84rem] font-medium tracking-[0.1em] text-[#6C5B82]">
                Collection Forms
              </h2>
              <ul className="flex flex-col gap-0.5">
                {PRANA_CATEGORIES.map((category) => (
                  <li key={category.slug}>
                    <a
                      href="shop.html"
                      onClick={(event) => handleCategoryClick(event, category.slug)}
                      className="inline-flex min-h-[44px] items-center text-[0.9rem] text-[#4A3960] transition-colors duration-200 hover:text-[#28193A]"
                    >
                      {category.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="prana-divider my-8 sm:my-10" />

        <div className="flex flex-col items-start justify-between gap-3 text-[0.82rem] text-[#6C5B82] sm:flex-row sm:items-center">
          <p className="text-[#6C5B82]">PRANA — Natural Stones &amp; Intentional Jewellery</p>
          <p className="text-[#6C5B82]">All rights reserved</p>
        </div>
      </div>
    </footer>
  );
}
