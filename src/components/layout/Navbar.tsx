import { useEffect, useState, type MouseEvent, type RefObject } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { PRANA_BRAND_ASSETS } from '../../config/brandAssets';
import { useOrder } from '../../context/OrderContext';
import { PRIMARY_NAV_ITEMS, type NavItemConfig } from '../../router/routes';
import { useRouter } from '../../router/RouterContext';
import { PranaLogoSlot } from '../ui/PranaLogoSlot';

interface NavbarProps {
  navbarLogoRef: RefObject<HTMLDivElement | null>;
  /** True once the entrance animation has handed off the logo to the navbar */
  logoLanded: boolean;
  /** True as the homepage and navbar begin revealing */
  visible: boolean;
}

export function Navbar({ navbarLogoRef, logoLanded, visible }: NavbarProps) {
  const { currentPath, navigate } = useRouter();
  const { totalItems, openDrawer } = useOrder();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleNavClick = (
    event: MouseEvent<HTMLAnchorElement>,
    item: NavItemConfig,
  ) => {
    setMobileMenuOpen(false);
    if (item.targetPath === currentPath) {
      event.preventDefault();
      navigate(item.targetPath, { scrollTargetId: item.scrollTargetId ?? null });
    }
  };

  const handleBrandClick = (event: MouseEvent<HTMLAnchorElement>) => {
    setMobileMenuOpen(false);
    if (currentPath === '/') {
      event.preventDefault();
      navigate('/', { scrollTargetId: null });
    }
  };

  const isItemActive = (item: NavItemConfig): boolean => {
    return currentPath === item.targetPath;
  };

  return (
    <header
      data-testid="prana-navbar"
      className="sticky top-0 z-40 w-full prana-glass-nav"
    >
      <div className="mx-auto flex h-[64px] md:h-[76px] max-w-[76rem] items-center justify-between gap-3 sm:gap-6 lg:gap-8 px-4 sm:px-8 lg:px-12">
        {/* Top-left Brand Zone — exact landing destination for #introMark */}
        <a
          href="index.html"
          onClick={handleBrandClick}
          aria-label="PRANA Home"
          className="inline-flex items-center gap-2 md:gap-3 whitespace-nowrap shrink-0 group"
        >
          <PranaLogoSlot
            ref={navbarLogoRef}
            heightClassName="h-[28px] md:h-[34px]"
            hiddenForHandoff={!logoLanded}
          />
          <img
            src={PRANA_BRAND_ASSETS.wordmarkSrc}
            alt={PRANA_BRAND_ASSETS.wordmarkAlt}
            draggable={false}
            referrerPolicy="no-referrer"
            className="h-[19px] md:h-[24px] w-auto object-contain select-none"
            style={{
              opacity: visible ? 1 : 0,
              transition: 'opacity 900ms cubic-bezier(0.22, 1, 0.36, 1) 1500ms',
            }}
          />
        </a>

        {/* Spacious Tablet & Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center md:gap-5 lg:gap-9"
        >
          {PRIMARY_NAV_ITEMS.map((item) => {
            const active = isItemActive(item);
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(event) => handleNavClick(event, item)}
                aria-current={active ? 'page' : undefined}
                className="prana-nav-link text-[0.84rem] lg:text-[0.875rem] font-normal tracking-[0.05em] lg:tracking-[0.06em] whitespace-nowrap shrink-0"
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Action Zone: Order Bag + Mobile Menu Trigger */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              openDrawer();
            }}
            data-testid="navbar-order-button"
            aria-label={
              totalItems > 0
                ? `Open order bag with ${totalItems} pieces`
                : 'Open order bag'
            }
            className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border px-3.5 sm:px-4 text-[0.82rem] tracking-[0.05em] whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200 ${
              totalItems > 0
                ? 'border-[#3B2654] bg-[#3B2654] text-[#FAF8FE] hover:bg-[#29183D]'
                : 'border-[#3B2654]/16 bg-white text-[#28193A] hover:bg-[#FAF9FC]'
            }`}
          >
            <ShoppingBag size={15} strokeWidth={1.6} />
            <span>Order</span>
            {totalItems > 0 && (
              <span
                data-testid="navbar-order-count"
                className="tabular-nums text-[0.78rem] opacity-90"
              >
                ({totalItems})
              </span>
            )}
          </button>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="prana-mobile-menu"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex md:hidden min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[#3B2654]/14 bg-white text-[#28193A] transition-colors duration-200 hover:bg-[#FAF9FC] cursor-pointer"
          >
            {mobileMenuOpen ? <X size={20} strokeWidth={1.6} /> : <Menu size={20} strokeWidth={1.6} />}
          </button>
        </div>
      </div>

      {/* Mobile Frosted-Glass Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="prana-mobile-menu"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#3B2654]/10 bg-white/98 backdrop-blur-2xl px-4 sm:px-6 py-5 shadow-[0_24px_48px_-20px_rgba(40,25,58,0.16)]"
        >
          <ul className="flex flex-col gap-1.5">
            {PRIMARY_NAV_ITEMS.map((item) => {
              const active = isItemActive(item);
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(event) => handleNavClick(event, item)}
                    aria-current={active ? 'page' : undefined}
                    className={`flex min-h-[46px] items-center justify-between rounded-xl px-4 text-[0.96rem] tracking-[0.06em] transition-colors ${
                      active
                        ? 'bg-[#3B2654]/[0.06] text-[#28193A] font-medium'
                        : 'text-[#4A3960] hover:bg-[#3B2654]/[0.04] hover:text-[#28193A]'
                    }`}
                  >
                    <span>{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
