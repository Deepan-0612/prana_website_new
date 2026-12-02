import { forwardRef } from 'react';
import { PRANA_BRAND_ASSETS } from '../../config/brandAssets';

interface PranaLogoSlotProps {
  /** Responsive height classes controlling uniform scaling while preserving original aspect ratio */
  heightClassName?: string;
  className?: string;
  /** Hides the logo visually while preserving exact layout geometry for FLIP handoff */
  hiddenForHandoff?: boolean;
}

/**
 * Renders the official PRANA lotus mark directly from its original transparent asset
 * with original proportions preserved and no altering filters or shadows.
 */
export const PranaLogoSlot = forwardRef<HTMLDivElement, PranaLogoSlotProps>(
  function PranaLogoSlot(
    {
      heightClassName = 'h-[30px] md:h-[34px]',
      className = '',
      hiddenForHandoff = false,
    },
    ref,
  ) {
    const { lotusLogoSrc, lotusLogoAlt, lotusLogoAspectRatio } =
      PRANA_BRAND_ASSETS;

    return (
      <div
        ref={ref}
        data-testid="prana-logo-slot"
        data-asset-status="loaded"
        style={{
          aspectRatio: lotusLogoAspectRatio,
          opacity: hiddenForHandoff ? 0 : 1,
        }}
        className={`relative inline-flex w-auto shrink-0 items-center justify-center select-none ${heightClassName} ${className}`}
      >
        <img
          src={lotusLogoSrc}
          alt={lotusLogoAlt}
          draggable={false}
          referrerPolicy="no-referrer"
          className="h-full w-full object-contain"
        />
      </div>
    );
  },
);
