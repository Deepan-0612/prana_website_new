import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { PRANA_BRAND_ASSETS } from '../../config/brandAssets';
import { useRouter } from '../../router/RouterContext';
import { Button } from '../ui/Button';

export function HeroSection() {
  const { navigate } = useRouter();

  return (
    <section
      aria-labelledby="prana-hero-heading"
      className="relative w-full overflow-hidden min-h-[max(540px,calc(100svh-64px))] md:min-h-[max(620px,calc(100svh-76px))] flex items-center"
    >
      {/* Hero-only background photography */}
      <img
        src={PRANA_BRAND_ASSETS.heroBackgroundSrc}
        alt={PRANA_BRAND_ASSETS.heroBackgroundAlt}
        draggable={false}
        referrerPolicy="no-referrer"
        className="absolute inset-0 h-full w-full object-cover object-[52%_58%] sm:object-[48%_55%] lg:object-[50%_55%] select-none"
      />

      {/* Directional contrast scrim: protects left-column editorial copy while keeping the coastal bracelet clear */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(14,18,25,0.62)_0%,rgba(14,18,25,0.48)_50%,rgba(14,18,25,0.72)_100%)] lg:bg-[linear-gradient(90deg,rgba(14,18,25,0.74)_0%,rgba(14,18,25,0.54)_42%,rgba(14,18,25,0.16)_72%,rgba(14,18,25,0.06)_100%)]"
      />

      <div className="relative z-10 mx-auto w-full max-w-[76rem] px-4 sm:px-8 lg:px-12 py-14 sm:py-16 md:py-24">
        <div className="grid grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Typography Column */}
          <div className="flex flex-col justify-center lg:col-span-7 py-2 lg:py-6">
            <p className="text-[0.8rem] sm:text-[0.86rem] font-normal tracking-[0.14em] text-white/85 drop-shadow-[0_1px_8px_rgba(0,0,0,0.3)]">
              PRANA Spiritual wearables
            </p>

            <h1
              id="prana-hero-heading"
              className="mt-4 sm:mt-5 font-[family-name:var(--font-display)] text-[clamp(2.45rem,5.4vw,4.85rem)] font-light leading-[1.06] tracking-[-0.015em] text-white drop-shadow-[0_2px_16px_rgba(0,0,0,0.34)]"
            >
              Carry calm. Wear meaning.
            </h1>

            <p className="mt-5 sm:mt-7 max-w-[33rem] text-[0.96rem] sm:text-[1.03rem] leading-[1.7] sm:leading-[1.75] font-normal text-white/92 drop-shadow-[0_1px_10px_rgba(0,0,0,0.3)]">
              Jewellery inspired by natural stones, personal meaning, intention,
              and individuality. Composed with quiet restraint so every piece
              feels unmistakably yours.
            </p>

            <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 sm:gap-5">
              <Button
                variant="heroPrimary"
                onClick={() => navigate('/shop', { scrollTargetId: null })}
                className="w-full sm:w-auto"
              >
                <span>Explore Collection</span>
                <ArrowDownRight size={16} strokeWidth={1.6} />
              </Button>

              <Button
                variant="heroGlass"
                onClick={() => navigate('/customize', { scrollTargetId: null })}
                className="w-full sm:w-auto"
              >
                <span>Customization Studio</span>
                <ArrowRight size={16} strokeWidth={1.6} />
              </Button>
            </div>
          </div>

          {/* Open right-hand focal area preserving full visibility of the bracelet on driftwood */}
          <div className="hidden lg:block lg:col-span-5" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
