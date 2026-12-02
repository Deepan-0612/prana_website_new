import { ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { GlassSurface } from '../components/ui/GlassSurface';
import { useRouter } from '../router/RouterContext';

const BRAND_PILLARS = [
  {
    index: '01',
    title: 'Natural Stones',
    body: 'Every PRANA piece starts with genuine mineral character—honoring natural grain, organic hue shifts, and tactile warmth.',
  },
  {
    index: '02',
    title: 'Personal Meaning',
    body: 'Rather than fleeting seasonal ornament, each silhouette is composed as a calm daily companion anchored by intention.',
  },
  {
    index: '03',
    title: 'Individuality',
    body: 'No two natural stones are identical. Each bracelet, chain, and ring carries subtle variations belonging solely to its wearer.',
  },
] as const;

const ATELIER_PRINCIPLES = [
  {
    step: '01',
    heading: 'Unhurried Selection',
    detail:
      'Stones are paired by tone, translucency, and tactile weight rather than mass-uniformity.',
  },
  {
    step: '02',
    heading: 'Quiet Restraint',
    detail:
      'Clean hardware and balanced spacing keep attention on the stone itself without visual noise.',
  },
  {
    step: '03',
    heading: 'Intentional Proportion',
    detail:
      'Each piece is sized for natural movement on the wrist, neckline, or hand throughout the day.',
  },
  {
    step: '04',
    heading: 'Enduring Craft',
    detail:
      'Designed to age gracefully alongside daily rituals, travel, and quiet moments.',
  },
] as const;

export function AboutPage() {
  const { navigate } = useRouter();

  return (
    <section
      aria-labelledby="prana-about-heading"
      className="mx-auto max-w-[76rem] px-4 sm:px-8 lg:px-12 pt-10 pb-16 md:pt-20 md:pb-28"
    >
      {/* Editorial Intro */}
      <div className="grid grid-cols-1 gap-8 sm:gap-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <p className="text-[0.8rem] sm:text-[0.84rem] tracking-[0.14em] text-[#6C5B82]">
            About Us
          </p>
          <h1
            id="prana-about-heading"
            className="mt-3 sm:mt-4 font-[family-name:var(--font-display)] text-[clamp(2.25rem,4.5vw,3.95rem)] font-light leading-[1.08] text-[#28193A]"
          >
            Rooted in stillness, shaped with intention
          </h1>
          <p className="mt-4 sm:mt-6 max-w-2xl text-[0.96rem] sm:text-[1.02rem] leading-[1.72] sm:leading-[1.78] text-[#4A3960]">
            PRANA creates spiritual wearables and fine jewellery inspired by
            natural stones, personal meaning, and quiet individuality. Every
            form is designed to bring a grounded sense of calm to the everyday.
          </p>

          <div className="mt-7 sm:mt-9 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 sm:gap-4">
            <Button
              variant="primary"
              onClick={() => navigate('/customize', { scrollTargetId: null })}
              className="w-full sm:w-auto"
            >
              <span>Customization Studio</span>
              <ArrowRight size={16} strokeWidth={1.6} />
            </Button>
            <Button
              variant="glass"
              onClick={() => navigate('/shop', { scrollTargetId: null })}
              className="w-full sm:w-auto"
            >
              <span>Explore Collection</span>
              <ArrowRight size={16} strokeWidth={1.6} />
            </Button>
          </div>
        </div>

        <div className="lg:col-span-5">
          <GlassSurface elevated className="p-5 sm:p-8">
            <div className="flex aspect-[4/3] w-full flex-col items-center justify-center rounded-[1rem] prana-asset-frame px-6 text-center">
              <span className="font-[family-name:var(--font-display)] text-[1.5rem] sm:text-[1.6rem] font-light text-[#28193A]">
                PRANA Atelier
              </span>
              <p className="mt-2 max-w-[16rem] text-[0.84rem] leading-relaxed text-[#6C5B82]">
                Editorial studio portrait reserved for official brand photography.
              </p>
            </div>
            <div className="mt-4 flex items-center justify-between text-[0.8rem] tracking-[0.06em] text-[#6C5B82]">
              <span>Material Provenance</span>
              <span>Natural Stones</span>
            </div>
          </GlassSurface>
        </div>
      </div>

      <div className="prana-divider my-12 sm:my-16 md:my-20" />

      {/* Three Core Pillars */}
      <div>
        <p className="text-[0.8rem] sm:text-[0.84rem] tracking-[0.14em] text-[#6C5B82]">
          Philosophy
        </p>
        <h2 className="mt-2.5 sm:mt-3 font-[family-name:var(--font-display)] text-[clamp(2rem,3.4vw,3rem)] font-light text-[#28193A]">
          Three guiding convictions
        </h2>

        <div className="mt-8 sm:mt-10 grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-3">
          {BRAND_PILLARS.map((pillar) => (
            <GlassSurface key={pillar.index} className="flex flex-col p-5 sm:p-8">
              <span className="tabular-nums text-[0.82rem] tracking-[0.12em] text-[#6C5B82]">
                {pillar.index}
              </span>
              <h3 className="mt-3 sm:mt-4 font-[family-name:var(--font-display)] text-[1.5rem] sm:text-[1.6rem] font-normal text-[#28193A]">
                {pillar.title}
              </h3>
              <p className="mt-2.5 sm:mt-3 text-[0.92rem] sm:text-[0.94rem] leading-[1.7] sm:leading-[1.72] text-[#4A3960]">
                {pillar.body}
              </p>
            </GlassSurface>
          ))}
        </div>
      </div>

      <div className="prana-divider my-12 sm:my-16 md:my-20" />

      {/* Atelier Principles */}
      <div className="grid grid-cols-1 gap-8 sm:gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="text-[0.8rem] sm:text-[0.84rem] tracking-[0.14em] text-[#6C5B82]">
            Craft &amp; Proportion
          </p>
          <h2 className="mt-2.5 sm:mt-3 font-[family-name:var(--font-display)] text-[clamp(1.95rem,3.2vw,2.8rem)] font-light leading-[1.12] text-[#28193A]">
            How every PRANA piece is composed
          </h2>
          <p className="mt-4 text-[0.95rem] sm:text-[0.96rem] leading-[1.74] text-[#4A3960]">
            Whether selecting from our bracelets, chains, and rings or shaping a
            custom piece in the studio, each composition follows the same quiet
            standards.
          </p>
        </div>

        <div className="lg:col-span-7">
          <ol className="divide-y divide-[#3B2654]/12 border-y border-[#3B2654]/12">
            {ATELIER_PRINCIPLES.map((item) => (
              <li
                key={item.step}
                className="grid grid-cols-[2.5rem_1fr] sm:grid-cols-[2.75rem_1fr] gap-3.5 sm:gap-4 py-5 sm:py-6"
              >
                <span className="font-[family-name:var(--font-display)] text-[1.35rem] tabular-nums text-[#6C5B82]">
                  {item.step}
                </span>
                <div>
                  <h3 className="font-[family-name:var(--font-display)] text-[1.38rem] sm:text-[1.45rem] font-normal text-[#28193A]">
                    {item.heading}
                  </h3>
                  <p className="mt-1.5 text-[0.92rem] leading-[1.68] text-[#4A3960]">
                    {item.detail}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
