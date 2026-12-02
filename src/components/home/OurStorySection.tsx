import { ArrowRight } from 'lucide-react';
import { useRouter } from '../../router/RouterContext';
import { Button } from '../ui/Button';
import { GlassSurface } from '../ui/GlassSurface';

const STORY_PILLARS = [
  {
    title: 'Natural Stones',
    body: 'Each piece begins with the organic tone, grain, and stillness found only in natural stone.',
  },
  {
    title: 'Personal Meaning',
    body: 'Designed without excess so the significance of every silhouette stays intimate and enduring.',
  },
  {
    title: 'Individuality',
    body: 'Created for wearers who value quiet expression over fleeting seasonal trends.',
  },
] as const;

export function OurStorySection() {
  const { navigate } = useRouter();

  return (
    <section
      id="our-story"
      aria-labelledby="prana-story-heading"
      className="mx-auto max-w-[76rem] px-4 sm:px-8 lg:px-12 py-12 sm:py-16 md:py-24"
    >
      <div className="prana-divider mb-12 sm:mb-16 md:mb-20" />

      <div className="grid grid-cols-1 gap-8 sm:gap-12 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-5">
          <p className="text-[0.8rem] sm:text-[0.84rem] tracking-[0.14em] text-[#6C5B82]">
            Our Story
          </p>
          <h2
            id="prana-story-heading"
            className="mt-2.5 sm:mt-3 font-[family-name:var(--font-display)] text-[clamp(2rem,3.5vw,3.15rem)] font-light leading-[1.12] text-[#28193A]"
          >
            Rooted in stillness, shaped with intention
          </h2>
          <p className="mt-4 sm:mt-6 text-[0.95rem] sm:text-[0.98rem] leading-[1.72] sm:leading-[1.78] font-normal text-[#4A3960]">
            PRANA was conceived around a quiet belief: fine jewellery should
            bring calm to the everyday. Drawing from natural stones and
            unhurried craftsmanship, every form honors personal meaning and the
            individual who wears it.
          </p>

          <div className="mt-7 sm:mt-8">
            <Button
              variant="glass"
              onClick={() => navigate('/about', { scrollTargetId: null })}
              className="w-full sm:w-auto"
            >
              <span>Read About PRANA</span>
              <ArrowRight size={16} strokeWidth={1.6} />
            </Button>
          </div>
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5 lg:gap-6">
          {STORY_PILLARS.map((pillar, idx) => (
            <GlassSurface key={pillar.title} className="flex flex-col p-5 sm:p-6">
              <span className="tabular-nums text-[0.82rem] tracking-[0.12em] text-[#6C5B82]">
                0{idx + 1}
              </span>
              <h3 className="mt-3 sm:mt-4 font-[family-name:var(--font-display)] text-[1.45rem] sm:text-[1.5rem] font-normal leading-snug text-[#28193A]">
                {pillar.title}
              </h3>
              <p className="mt-2.5 sm:mt-3 text-[0.9rem] leading-[1.68] text-[#4A3960]">
                {pillar.body}
              </p>
            </GlassSurface>
          ))}
        </div>
      </div>
    </section>
  );
}
