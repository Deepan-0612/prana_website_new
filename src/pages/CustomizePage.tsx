import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  MessageCircle,
  RotateCcw,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { GlassSurface } from '../components/ui/GlassSurface';
import { STONE_STUDIO_PHOTO_MAP } from '../config/collectionCatalog';
import { useOrder } from '../context/OrderContext';
import { useRouter } from '../router/RouterContext';
import {
  buildWhatsAppOrderMessage,
  buildWhatsAppUrl,
} from '../utils/whatsappOrder';

interface StoneOption {
  id: string;
  name: string;
  originNote: string;
  quality: string;
  primaryColor: string;
  secondaryColor: string;
  highlightColor: string;
}

const STONE_OPTIONS: readonly StoneOption[] = [
  {
    id: 'ocean-jasper',
    name: 'Ocean Jasper',
    originNote: 'Earthy orbicular teal, ochre, and coastal umber tones',
    quality: 'Calm & Grounding',
    primaryColor: '#2F6F75',
    secondaryColor: '#B87A3D',
    highlightColor: '#8FBAC0',
  },
  {
    id: 'amethyst',
    name: 'Amethyst',
    originNote: 'Translucent violet quartz with quiet depth',
    quality: 'Clarity & Stillness',
    primaryColor: '#6E4B94',
    secondaryColor: '#9C7CC2',
    highlightColor: '#D6C4EC',
  },
  {
    id: 'labradorite',
    name: 'Labradorite',
    originNote: 'Smoky slate-grey feldspar with subtle mineral sheen',
    quality: 'Intuition & Focus',
    primaryColor: '#4A5563',
    secondaryColor: '#69838E',
    highlightColor: '#A9C2CA',
  },
  {
    id: 'smoky-quartz',
    name: 'Smoky Quartz',
    originNote: 'Warm translucent umber stone for understated wear',
    quality: 'Balance & Anchoring',
    primaryColor: '#6A5344',
    secondaryColor: '#8B705D',
    highlightColor: '#C5B1A1',
  },
  {
    id: 'howlite',
    name: 'White Howlite',
    originNote: 'Porcelain-ivory mineral veined with soft charcoal',
    quality: 'Patience & Ease',
    primaryColor: '#EAE6DF',
    secondaryColor: '#CFC9BE',
    highlightColor: '#FAF8F5',
  },
] as const;

const INTENTION_OPTIONS = [
  'Calm',
  'Clarity',
  'Grounding',
  'Balance',
  'Protection',
] as const;

const BEAD_SIZE_OPTIONS = [
  { id: '6mm', label: '6 mm', note: 'Fine, subtle profile', beadCount: 26 },
  { id: '8mm', label: '8 mm', note: 'Classic balanced proportion', beadCount: 22 },
  { id: '10mm', label: '10 mm', note: 'Sculptural presence', beadCount: 18 },
] as const;

const WRIST_SIZE_OPTIONS = [
  { id: '15cm', label: '15 cm · Small', delta: -2 },
  { id: '17cm', label: '17 cm · Medium', delta: 0 },
  { id: '19cm', label: '19 cm · Large', delta: 2 },
] as const;

const ACCENT_OPTIONS = [
  { id: 'sterling', label: 'Brushed Sterling', color: '#C9CDD3' },
  { id: 'vermeil', label: 'Warm Vermeil', color: '#C6A364' },
  { id: 'minimal', label: 'Pure Stone Only', color: '' },
] as const;

export function CustomizePage() {
  const { navigate } = useRouter();
  const { addItem } = useOrder();

  const [intention, setIntention] = useState<(typeof INTENTION_OPTIONS)[number]>('Calm');
  const [primaryStoneId, setPrimaryStoneId] = useState<string>('ocean-jasper');
  const [secondaryStoneId, setSecondaryStoneId] = useState<string>('amethyst');
  const [beadSizeId, setBeadSizeId] = useState<(typeof BEAD_SIZE_OPTIONS)[number]['id']>('8mm');
  const [wristSizeId, setWristSizeId] = useState<(typeof WRIST_SIZE_OPTIONS)[number]['id']>('17cm');
  const [accentId, setAccentId] = useState<(typeof ACCENT_OPTIONS)[number]['id']>('sterling');
  const [personalNote, setPersonalNote] = useState<string>('');
  const [savedSummary, setSavedSummary] = useState<string | null>(null);

  const primaryStone =
    STONE_OPTIONS.find((stone) => stone.id === primaryStoneId) ?? STONE_OPTIONS[0];
  const secondaryStone =
    STONE_OPTIONS.find((stone) => stone.id === secondaryStoneId) ?? STONE_OPTIONS[1];
  const beadSize =
    BEAD_SIZE_OPTIONS.find((size) => size.id === beadSizeId) ?? BEAD_SIZE_OPTIONS[1];
  const wristSize =
    WRIST_SIZE_OPTIONS.find((size) => size.id === wristSizeId) ?? WRIST_SIZE_OPTIONS[1];
  const accent =
    ACCENT_OPTIONS.find((option) => option.id === accentId) ?? ACCENT_OPTIONS[0];

  const totalBeads = beadSize.beadCount + wristSize.delta;

  const beads = useMemo(() => {
    const ringRadius = 112;
    const center = 150;
    const baseRadius = beadSizeId === '6mm' ? 11 : beadSizeId === '8mm' ? 13.5 : 16;

    return Array.from({ length: totalBeads }, (_, index) => {
      const angle = (index / totalBeads) * Math.PI * 2 - Math.PI / 2;
      const x = center + Math.cos(angle) * ringRadius;
      const y = center + Math.sin(angle) * ringRadius;
      const isAccentPosition = accent.id !== 'minimal' && (index === 0 || index === Math.floor(totalBeads / 2));
      const useSecondary = index % 4 === 2;

      const stone = useSecondary ? secondaryStone : primaryStone;
      const fill = isAccentPosition
        ? accent.color
        : index % 3 === 1
          ? stone.secondaryColor
          : stone.primaryColor;

      return {
        index,
        x,
        y,
        r: isAccentPosition ? baseRadius * 0.72 : baseRadius,
        fill,
        highlight: isAccentPosition ? '#FFFFFF' : stone.highlightColor,
        isAccent: isAccentPosition,
      };
    });
  }, [totalBeads, beadSizeId, accent, primaryStone, secondaryStone]);

  const handleReset = () => {
    setIntention('Calm');
    setPrimaryStoneId('ocean-jasper');
    setSecondaryStoneId('amethyst');
    setBeadSizeId('8mm');
    setWristSizeId('17cm');
    setAccentId('sterling');
    setPersonalNote('');
    setSavedSummary(null);
  };

  const customVariantSummary = useMemo(() => {
    const notePart = personalNote.trim()
      ? ` · Note: "${personalNote.trim()}"`
      : '';
    return `${primaryStone.name} + ${secondaryStone.name} · ${beadSize.label} (${totalBeads} beads) · ${wristSize.label} · ${accent.label}${notePart}`;
  }, [
    primaryStone.name,
    secondaryStone.name,
    beadSize.label,
    totalBeads,
    wristSize.label,
    accent.label,
    personalNote,
  ]);

  const customImageSrc =
    STONE_STUDIO_PHOTO_MAP[primaryStone.id] ?? STONE_STUDIO_PHOTO_MAP['ocean-jasper'];
  const customImageAlt = `${intention} Custom Bracelet featuring ${primaryStone.name} and ${secondaryStone.name}`;

  const directCustomWhatsappHref = useMemo(
    () =>
      buildWhatsAppUrl(
        buildWhatsAppOrderMessage([
          {
            key: `custom-bracelet::${intention.toLowerCase()}::${customVariantSummary.toLowerCase()}`,
            id: `custom-bracelet-${intention.toLowerCase()}`,
            name: `${intention} Custom Bracelet`,
            category: 'Custom Studio',
            variantSummary: customVariantSummary,
            imageSrc: customImageSrc,
            imageAlt: customImageAlt,
            quantity: 1,
          },
        ]),
      ),
    [intention, customVariantSummary, customImageSrc, customImageAlt],
  );

  const handleSaveComposition = () => {
    setSavedSummary(`${intention} Composition — ${customVariantSummary}`);
  };

  const handleAddCustomToOrder = () => {
    addItem(
      {
        id: `custom-bracelet-${intention.toLowerCase()}`,
        name: `${intention} Custom Bracelet`,
        category: 'Custom Studio',
        variantSummary: customVariantSummary,
        imageSrc: customImageSrc,
        imageAlt: customImageAlt,
      },
      { openDrawer: true },
    );
  };

  return (
    <section
      aria-labelledby="prana-customize-heading"
      className="mx-auto max-w-[76rem] px-4 sm:px-8 lg:px-12 pt-10 pb-16 md:pt-20 md:pb-28"
    >
      <div className="max-w-2xl">
        <p className="text-[0.8rem] sm:text-[0.84rem] tracking-[0.14em] text-[#6C5B82]">
          Customization Studio
        </p>
        <h1
          id="prana-customize-heading"
          className="mt-3 sm:mt-4 font-[family-name:var(--font-display)] text-[clamp(2.25rem,4.4vw,3.85rem)] font-light leading-[1.08] text-[#28193A]"
        >
          Compose Your Bracelet
        </h1>
        <p className="mt-4 sm:mt-5 text-[0.96rem] sm:text-[1rem] leading-[1.72] sm:leading-[1.76] text-[#4A3960]">
          Shape a natural-stone bracelet guided by personal intention, stone
          pairing, and proportion tailored to your wrist.
        </p>
      </div>

      <div className="mt-8 sm:mt-12 grid grid-cols-1 gap-8 sm:gap-10 lg:grid-cols-12 lg:items-start">
        {/* Live Bracelet Composition Preview */}
        <div className="lg:col-span-5 lg:sticky lg:top-28">
          <GlassSurface elevated className="p-5 sm:p-8">
            <div className="flex items-center justify-between text-[0.8rem] tracking-[0.1em] text-[#6C5B82]">
              <span>Live Studio Preview</span>
              <span>{intention}</span>
            </div>

            <div className="my-5 sm:my-6 flex items-center justify-center rounded-[1.25rem] border border-[#3B2654]/10 bg-[#FAF9FC] py-5 sm:py-6 px-4">
              <svg
                viewBox="0 0 300 300"
                className="w-full max-w-[240px] h-auto sm:h-[290px] sm:w-[290px]"
                role="img"
                aria-label={`Bracelet preview with ${primaryStone.name} and ${secondaryStone.name} in ${beadSize.label}`}
              >
                <defs>
                  <radialGradient id="beadSheen" cx="35%" cy="30%" r="70%">
                    <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.45" />
                    <stop offset="55%" stopColor="#FFFFFF" stopOpacity="0.06" />
                    <stop offset="100%" stopColor="#000000" stopOpacity="0.22" />
                  </radialGradient>
                </defs>

                <circle
                  cx="150"
                  cy="150"
                  r="112"
                  fill="none"
                  stroke="rgba(59, 38, 84, 0.14)"
                  strokeWidth="1.5"
                />

                {beads.map((bead) => (
                  <g key={bead.index}>
                    <circle
                      cx={bead.x}
                      cy={bead.y}
                      r={bead.r}
                      fill={bead.fill}
                      stroke="rgba(40, 25, 58, 0.16)"
                      strokeWidth="0.75"
                    />
                    <circle cx={bead.x} cy={bead.y} r={bead.r} fill="url(#beadSheen)" />
                    <circle
                      cx={bead.x - bead.r * 0.28}
                      cy={bead.y - bead.r * 0.28}
                      r={bead.r * 0.2}
                      fill={bead.highlight}
                      fillOpacity="0.45"
                    />
                  </g>
                ))}
              </svg>
            </div>

            <div className="space-y-3 border-t border-[#3B2654]/10 pt-5 text-[0.86rem] sm:text-[0.88rem]">
              <div className="flex items-center justify-between gap-4">
                <span className="shrink-0 text-[#6C5B82]">Primary Stone</span>
                <span className="text-right font-medium text-[#28193A]">{primaryStone.name}</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="shrink-0 text-[#6C5B82]">Pairing Accent</span>
                <span className="text-right font-medium text-[#28193A]">{secondaryStone.name}</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="shrink-0 text-[#6C5B82]">Proportion &amp; Fit</span>
                <span className="text-right tabular-nums text-[#28193A]">
                  {beadSize.label} · {wristSize.label} ({totalBeads} beads)
                </span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="shrink-0 text-[#6C5B82]">Metal Finish</span>
                <span className="text-right text-[#28193A]">{accent.label}</span>
              </div>
            </div>
          </GlassSurface>
        </div>

        {/* Studio Controls Column */}
        <div className="lg:col-span-7 space-y-6 sm:space-y-8">
          {/* Step 1: Intention */}
          <GlassSurface className="p-5 sm:p-8">
            <p className="text-[0.8rem] tracking-[0.12em] text-[#6C5B82]">
              01 · Set Your Intention
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-[1.55rem] font-normal text-[#28193A]">
              What quality should this piece carry?
            </h2>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {INTENTION_OPTIONS.map((option) => {
                const selected = intention === option;
                return (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => {
                      setIntention(option);
                      setSavedSummary(null);
                    }}
                    className={`min-h-[44px] rounded-full px-5 text-[0.86rem] tracking-[0.06em] cursor-pointer transition-all duration-200 ${
                      selected
                        ? 'bg-[#3B2654] text-white border border-[#3B2654]'
                        : 'border border-[#3B2654]/15 bg-white text-[#4A3960] hover:border-[#3B2654]/35 hover:text-[#28193A]'
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </GlassSurface>

          {/* Step 2: Stone Pairing */}
          <GlassSurface className="p-6 sm:p-8">
            <p className="text-[0.8rem] tracking-[0.12em] text-[#6C5B82]">
              02 · Natural Stones
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-[1.55rem] font-normal text-[#28193A]">
              Choose your primary stone and secondary pairing
            </h2>

            <div className="mt-5 space-y-5">
              <div>
                <p className="text-[0.84rem] font-medium text-[#28193A]">
                  Primary Stone
                </p>
                <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {STONE_OPTIONS.map((stone) => {
                    const selected = primaryStoneId === stone.id;
                    return (
                      <button
                        key={stone.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => {
                          setPrimaryStoneId(stone.id);
                          setSavedSummary(null);
                        }}
                        className={`flex items-center gap-3.5 rounded-2xl border p-3.5 text-left cursor-pointer transition-all duration-200 ${
                          selected
                            ? 'border-[#3B2654] bg-[#3B2654]/[0.04]'
                            : 'border-[#3B2654]/12 bg-white hover:border-[#3B2654]/30'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className="h-8 w-8 shrink-0 rounded-full border border-[#28193A]/15"
                          style={{
                            background: `linear-gradient(135deg, ${stone.highlightColor} 0%, ${stone.primaryColor} 55%, ${stone.secondaryColor} 100%)`,
                          }}
                        />
                        <div className="min-w-0">
                          <p className="text-[0.9rem] font-medium text-[#28193A]">
                            {stone.name}
                          </p>
                          <p className="text-[0.78rem] text-[#6C5B82]">
                            {stone.quality}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="text-[0.84rem] font-medium text-[#28193A]">
                  Secondary Stone Accent
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2.5">
                  {STONE_OPTIONS.map((stone) => {
                    const selected = secondaryStoneId === stone.id;
                    return (
                      <button
                        key={stone.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => {
                          setSecondaryStoneId(stone.id);
                          setSavedSummary(null);
                        }}
                        className={`inline-flex min-h-[44px] items-center gap-2.5 rounded-full border px-4 text-[0.84rem] cursor-pointer transition-all duration-200 ${
                          selected
                            ? 'border-[#3B2654] bg-[#3B2654] text-white'
                            : 'border-[#3B2654]/14 bg-white text-[#4A3960] hover:border-[#3B2654]/35'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className="h-3.5 w-3.5 rounded-full border border-white/40"
                          style={{ backgroundColor: stone.primaryColor }}
                        />
                        <span>{stone.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </GlassSurface>

          {/* Step 3: Proportion, Wrist Fit & Accent */}
          <GlassSurface className="p-6 sm:p-8 space-y-6">
            <div>
              <p className="text-[0.8rem] tracking-[0.12em] text-[#6C5B82]">
                03 · Proportion &amp; Finish
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-display)] text-[1.55rem] font-normal text-[#28193A]">
                Tailor sizing and spacer accents
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {BEAD_SIZE_OPTIONS.map((option) => {
                const selected = beadSizeId === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => {
                      setBeadSizeId(option.id);
                      setSavedSummary(null);
                    }}
                    className={`rounded-2xl border p-4 text-left cursor-pointer transition-all duration-200 ${
                      selected
                        ? 'border-[#3B2654] bg-[#3B2654]/[0.04]'
                        : 'border-[#3B2654]/12 bg-white hover:border-[#3B2654]/30'
                    }`}
                  >
                    <p className="font-[family-name:var(--font-display)] text-[1.25rem] text-[#28193A]">
                      {option.label}
                    </p>
                    <p className="mt-1 text-[0.78rem] text-[#6C5B82]">{option.note}</p>
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <p className="text-[0.84rem] font-medium text-[#28193A]">Wrist Size</p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {WRIST_SIZE_OPTIONS.map((option) => {
                    const selected = wristSizeId === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => {
                          setWristSizeId(option.id);
                          setSavedSummary(null);
                        }}
                        className={`min-h-[44px] rounded-full border px-4 text-[0.82rem] cursor-pointer transition-all duration-200 ${
                          selected
                            ? 'border-[#3B2654] bg-[#3B2654] text-white'
                            : 'border-[#3B2654]/14 bg-white text-[#4A3960] hover:border-[#3B2654]/35'
                        }`}
                      >
                        {option.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="text-[0.84rem] font-medium text-[#28193A]">Spacer Finish</p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {ACCENT_OPTIONS.map((option) => {
                    const selected = accentId === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => {
                          setAccentId(option.id);
                          setSavedSummary(null);
                        }}
                        className={`min-h-[44px] rounded-full border px-4 text-[0.82rem] cursor-pointer transition-all duration-200 ${
                          selected
                            ? 'border-[#3B2654] bg-[#3B2654] text-white'
                            : 'border-[#3B2654]/14 bg-white text-[#4A3960] hover:border-[#3B2654]/35'
                        }`}
                      >
                        {option.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div>
              <label
                htmlFor="prana-intention-note"
                className="block text-[0.84rem] font-medium text-[#28193A]"
              >
                Personal Intention Note (Optional)
              </label>
              <input
                id="prana-intention-note"
                type="text"
                maxLength={80}
                value={personalNote}
                onChange={(event) => {
                  setPersonalNote(event.target.value);
                  setSavedSummary(null);
                }}
                placeholder="e.g., Quiet morning focus"
                className="mt-2 w-full rounded-2xl border border-[#3B2654]/15 bg-white px-4 py-3 text-[1rem] sm:text-[0.92rem] text-[#28193A] placeholder:text-[#6C5B82]/60 focus:border-[#3B2654] focus:outline-none"
              />
            </div>

            {savedSummary && (
              <div
                role="status"
                className="flex items-start gap-3 rounded-2xl border border-[#3B2654]/18 bg-[#FAF9FC] p-4 text-[0.88rem] text-[#28193A]"
              >
                <Check size={18} className="mt-0.5 shrink-0 text-[#3B2654]" />
                <div>
                  <p className="font-medium">Custom Composition Recorded</p>
                  <p className="mt-1 text-[#4A3960]">{savedSummary}</p>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:flex sm:flex-wrap sm:items-center gap-3 sm:gap-3.5 pt-2">
              <Button
                variant="primary"
                onClick={handleAddCustomToOrder}
                data-testid="customize-add-to-order"
                className="w-full sm:w-auto"
              >
                <ShoppingBag size={15} strokeWidth={1.6} />
                <span>Add Custom Piece to Order</span>
              </Button>
              <a
                href={directCustomWhatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="customize-direct-whatsapp"
                className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2.5 rounded-full prana-glass px-6 py-3 text-[0.875rem] font-normal tracking-[0.06em] text-[#28193A] whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-white/70 hover:-translate-y-[1px]"
              >
                <MessageCircle size={15} strokeWidth={1.6} />
                <span>Order via WhatsApp</span>
              </a>
              <Button
                variant="glass"
                onClick={handleSaveComposition}
                className="w-full sm:w-auto"
              >
                <Sparkles size={15} strokeWidth={1.6} />
                <span>Save Composition</span>
              </Button>
              <Button
                variant="quiet"
                onClick={handleReset}
                className="w-full sm:w-auto"
              >
                <RotateCcw size={15} strokeWidth={1.6} />
                <span>Reset Studio</span>
              </Button>
              <Button
                variant="quiet"
                onClick={() => navigate('/contact', { scrollTargetId: null })}
                className="w-full sm:w-auto"
              >
                <span>Enquire with Atelier</span>
                <ArrowRight size={15} strokeWidth={1.6} />
              </Button>
            </div>
          </GlassSurface>
        </div>
      </div>
    </section>
  );
}
