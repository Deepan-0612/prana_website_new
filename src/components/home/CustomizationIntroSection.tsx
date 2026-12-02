import { ArrowRight } from 'lucide-react';
import { useRouter } from '../../router/RouterContext';
import { Button } from '../ui/Button';
import { GlassSurface } from '../ui/GlassSurface';

const STUDIO_STEPS = [
  {
    index: '01',
    title: 'Set Your Intention',
    description:
      'Begin with the quiet quality or personal meaning you want your bracelet to hold.',
  },
  {
    index: '02',
    title: 'Choose Natural Stones',
    description:
      'Pair organic stone tones and textures curated for individuality and balance.',
  },
  {
    index: '03',
    title: 'Compose Your Piece',
    description:
      'Arrange proportions and finishing accents tailored exclusively to your wrist.',
  },
] as const;

export function CustomizationIntroSection() {
  const { navigate } = useRouter();

  return (
    <section
      id="customization"
      aria-labelledby="prana-customization-heading"
      className="mx-auto max-w-[76rem] px-4 sm:px-8 lg:px-12 py-12 sm:py-16 md:py-24"
    >
      <div className="prana-divider mb-12 sm:mb-16 md:mb-20" />

      <GlassSurface elevated className="p-6 sm:p-10 lg:p-14">
        <div className="grid grid-cols-1 gap-8 sm:gap-12 lg:grid-cols-12 lg:items-center">
          {/* Narrative Introduction */}
          <div className="lg:col-span-6">
            <p className="text-[0.8rem] sm:text-[0.84rem] tracking-[0.14em] text-[#6C5B82]">
              Customization Studio
            </p>
            <h2
              id="prana-customization-heading"
              className="mt-2.5 sm:mt-3 font-[family-name:var(--font-display)] text-[clamp(2rem,3.5vw,3.15rem)] font-light leading-[1.12] text-[#28193A]"
            >
              Compose a bracelet with personal intention
            </h2>
            <p className="mt-4 sm:mt-5 max-w-lg text-[0.95rem] sm:text-[0.98rem] leading-[1.72] sm:leading-[1.76] font-normal text-[#4A3960]">
              The upcoming PRANA Bracelet Customization Studio invites you to
              shape a one-of-a-kind piece—bringing together natural stones,
              thoughtful proportion, and quiet meaning designed around you.
            </p>

            <div className="mt-7 sm:mt-9">
              <Button
                variant="primary"
                onClick={() => navigate('/customize', { scrollTargetId: null })}
                className="w-full sm:w-auto"
              >
                <span>Preview Customization Studio</span>
                <ArrowRight size={16} strokeWidth={1.6} />
              </Button>
            </div>
          </div>

          {/* Studio Cadence Outline */}
          <div className="lg:col-span-6">
            <ol className="divide-y divide-[#3B2654]/12 border-y border-[#3B2654]/12">
              {STUDIO_STEPS.map((step) => (
                <li
                  key={step.index}
                  className="grid grid-cols-[2.5rem_1fr] sm:grid-cols-[2.75rem_1fr] gap-3.5 sm:gap-4 py-5 sm:py-6 first:pt-4 sm:first:pt-5 last:pb-4 sm:last:pb-5"
                >
                  <span className="font-[family-name:var(--font-display)] text-[1.35rem] font-normal tabular-nums text-[#6C5B82]">
                    {step.index}
                  </span>
                  <div>
                    <h3 className="font-[family-name:var(--font-display)] text-[1.38rem] sm:text-[1.45rem] font-normal leading-snug text-[#28193A]">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-[0.92rem] leading-[1.68] text-[#4A3960]">
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </GlassSurface>
    </section>
  );
}
