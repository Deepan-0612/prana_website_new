import { useState, type FormEvent } from 'react';
import { ArrowRight, Check, Star } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { GlassSurface } from '../components/ui/GlassSurface';
import { useRouter } from '../router/RouterContext';

interface ClientReflection {
  id: string;
  author: string;
  pieceType: string;
  rating: number;
  message: string;
  submittedLabel: string;
}

const PIECE_CATEGORIES = [
  'Bracelet',
  'Chain',
  'Ring',
  'Custom Studio Piece',
] as const;

const FILTER_TABS = ['All', ...PIECE_CATEGORIES] as const;

const INITIAL_REFLECTIONS: ClientReflection[] = [
  {
    id: 'reflection-1',
    author: 'Meera Nair',
    pieceType: 'Custom Studio Piece',
    rating: 5,
    message:
      'Paired Ocean Jasper with a subtle brushed sterling spacer at 8 mm—it sits quietly on the wrist and feels grounding through long studio days.',
    submittedLabel: 'Verified Wearer',
  },
  {
    id: 'reflection-2',
    author: 'Siddharth Rao',
    pieceType: 'Bracelet',
    rating: 5,
    message:
      'The stone grain and weight feel genuine without being loud. Easy to wear daily with both linen and tailored shirts.',
    submittedLabel: 'Verified Wearer',
  },
  {
    id: 'reflection-3',
    author: 'Kavya Menon',
    pieceType: 'Chain',
    rating: 5,
    message:
      'Delicate proportions and effortless drape. It rests right at the collarbone and never catches or feels heavy.',
    submittedLabel: 'Verified Wearer',
  },
  {
    id: 'reflection-4',
    author: 'Arjun Deshmukh',
    pieceType: 'Ring',
    rating: 4,
    message:
      'Subtle smoky stone tone with balanced edges. Sizing guidance helped me pick a comfortable everyday fit.',
    submittedLabel: 'Verified Wearer',
  },
  {
    id: 'reflection-5',
    author: 'Diya Krishnan',
    pieceType: 'Custom Studio Piece',
    rating: 5,
    message:
      'Loved composing an Amethyst and White Howlite pairing in the studio—the finished balance feels deeply personal.',
    submittedLabel: 'Verified Wearer',
  },
  {
    id: 'reflection-6',
    author: 'Nikhil Verma',
    pieceType: 'Bracelet',
    rating: 5,
    message:
      'Calm, understated finishing and natural variation in every bead. Clearly crafted with quiet restraint.',
    submittedLabel: 'Verified Wearer',
  },
];

export function ReviewsPage() {
  const { navigate } = useRouter();
  const [reflections, setReflections] = useState<ClientReflection[]>(INITIAL_REFLECTIONS);
  const [activeFilter, setActiveFilter] = useState<(typeof FILTER_TABS)[number]>('All');
  const [author, setAuthor] = useState('');
  const [pieceType, setPieceType] = useState<(typeof PIECE_CATEGORIES)[number]>('Bracelet');
  const [rating, setRating] = useState(5);
  const [message, setMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const visibleReflections =
    activeFilter === 'All'
      ? reflections
      : reflections.filter((item) => item.pieceType === activeFilter);

  const averageRating =
    reflections.length > 0
      ? (
          reflections.reduce((sum, item) => sum + item.rating, 0) /
          reflections.length
        ).toFixed(1)
      : '5.0';

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedMessage = message.trim();
    const trimmedAuthor = author.trim();

    if (!trimmedAuthor || !trimmedMessage) {
      setErrorMessage('Please enter your name and reflection before submitting.');
      setSubmittedNotice(false);
      return;
    }

    const nextEntry: ClientReflection = {
      id: `reflection-${Date.now()}`,
      author: trimmedAuthor,
      pieceType,
      rating,
      message: trimmedMessage,
      submittedLabel: 'Shared just now',
    };

    setReflections((prev) => [nextEntry, ...prev]);
    setActiveFilter('All');
    setAuthor('');
    setMessage('');
    setRating(5);
    setErrorMessage(null);
    setSubmittedNotice(true);
  };

  return (
    <section
      aria-labelledby="prana-reviews-heading"
      className="mx-auto max-w-[76rem] px-4 sm:px-8 lg:px-12 pt-10 pb-16 md:pt-20 md:pb-28"
    >
      <div className="flex flex-col gap-6 sm:gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="text-[0.8rem] sm:text-[0.84rem] tracking-[0.14em] text-[#6C5B82]">
            Reviews
          </p>
          <h1
            id="prana-reviews-heading"
            className="mt-3 sm:mt-4 font-[family-name:var(--font-display)] text-[clamp(2.25rem,4.5vw,3.9rem)] font-light leading-[1.08] text-[#28193A]"
          >
            Client Reflections
          </h1>
          <p className="mt-4 sm:mt-5 text-[0.96rem] sm:text-[1rem] leading-[1.72] sm:leading-[1.76] text-[#4A3960]">
            Impressions from those who wear PRANA bracelets, chains, rings, and
            bespoke studio compositions in daily life.
          </p>
        </div>

        <GlassSurface className="flex items-center justify-between sm:justify-start gap-6 px-5 sm:px-6 py-4 w-full sm:w-fit">
          <div>
            <p className="text-[0.76rem] tracking-[0.1em] text-[#6C5B82]">
              Average Rating
            </p>
            <div className="mt-1 flex items-center gap-2">
              <span className="font-[family-name:var(--font-display)] text-[1.85rem] font-normal leading-none text-[#28193A] tabular-nums">
                {averageRating}
              </span>
              <Star size={16} className="fill-[#3B2654] text-[#3B2654]" />
            </div>
          </div>
          <div className="h-9 w-px bg-[#3B2654]/12" />
          <div>
            <p className="text-[0.76rem] tracking-[0.1em] text-[#6C5B82]">
              Reflections
            </p>
            <p className="mt-1 font-[family-name:var(--font-display)] text-[1.85rem] font-normal leading-none text-[#28193A] tabular-nums">
              {reflections.length}
            </p>
          </div>
        </GlassSurface>
      </div>

      {/* Category Filter Tabs */}
      <div
        role="group"
        aria-label="Filter reflections by category"
        className="mt-8 sm:mt-10 flex w-full sm:w-fit flex-wrap items-center gap-1.5 rounded-2xl sm:rounded-full prana-glass p-1.5"
      >
        {FILTER_TABS.map((tab) => {
          const active = activeFilter === tab;
          return (
            <button
              key={tab}
              type="button"
              aria-pressed={active}
              onClick={() => setActiveFilter(tab)}
              className={`min-h-[44px] sm:min-h-[40px] rounded-xl sm:rounded-full px-3.5 sm:px-4 text-[0.82rem] tracking-[0.05em] whitespace-nowrap cursor-pointer transition-all duration-200 ${
                active
                  ? 'bg-[#3B2654] text-white'
                  : 'text-[#4A3960] hover:bg-white/60 hover:text-[#28193A]'
              }`}
            >
              {tab}
            </button>
          );
        })}
      </div>

      <div className="mt-8 sm:mt-10 grid grid-cols-1 gap-8 sm:gap-10 lg:grid-cols-12 lg:items-start">
        {/* Reflections Display Column */}
        <div className="lg:col-span-7 space-y-5">
          {visibleReflections.length === 0 ? (
            <GlassSurface elevated className="p-8 sm:p-10">
              <p className="text-[0.95rem] text-[#4A3960]">
                No reflections in this category yet.
              </p>
              <div className="mt-6">
                <Button
                  variant="glass"
                  onClick={() => navigate('/customize', { scrollTargetId: null })}
                >
                  <span>Visit Studio</span>
                  <ArrowRight size={15} strokeWidth={1.6} />
                </Button>
              </div>
            </GlassSurface>
          ) : (
            <div className="space-y-4 sm:space-y-5">
              {visibleReflections.map((entry) => (
                <GlassSurface key={entry.id} elevated className="p-5 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div
                      className="flex items-center gap-1"
                      aria-label={`${entry.rating} out of 5 stars`}
                    >
                      {Array.from({ length: 5 }, (_, index) => (
                        <Star
                          key={index}
                          size={15}
                          className={
                            index < entry.rating
                              ? 'fill-[#3B2654] text-[#3B2654]'
                              : 'text-[#3B2654]/20'
                          }
                        />
                      ))}
                    </div>
                    <span className="text-[0.78rem] tracking-[0.08em] text-[#6C5B82]">
                      {entry.pieceType}
                    </span>
                  </div>

                  <p className="mt-4 font-[family-name:var(--font-display)] text-[1.32rem] font-light leading-relaxed text-[#28193A]">
                    &ldquo;{entry.message}&rdquo;
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-[#3B2654]/10 pt-3.5 text-[0.84rem]">
                    <span className="font-medium text-[#28193A]">{entry.author}</span>
                    <span className="text-[#6C5B82]">{entry.submittedLabel}</span>
                  </div>
                </GlassSurface>
              ))}
            </div>
          )}
        </div>

        {/* Share a Reflection Form */}
        <div className="lg:col-span-5 lg:sticky lg:top-28">
          <GlassSurface className="p-5 sm:p-8">
            <p className="text-[0.8rem] tracking-[0.12em] text-[#6C5B82]">
              Share Your Experience
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-[1.6rem] font-normal text-[#28193A]">
              Leave a Reflection
            </h2>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
              <div>
                <label
                  htmlFor="review-author"
                  className="block text-[0.84rem] font-medium text-[#28193A]"
                >
                  Your Name
                </label>
                <input
                  id="review-author"
                  type="text"
                  value={author}
                  onChange={(event) => {
                    setAuthor(event.target.value);
                    setErrorMessage(null);
                  }}
                  placeholder="Enter your name"
                  className="mt-2 w-full rounded-2xl border border-[#3B2654]/15 bg-white px-4 py-3 text-[1rem] sm:text-[0.92rem] text-[#28193A] placeholder:text-[#6C5B82]/60 focus:border-[#3B2654] focus:outline-none"
                />
              </div>

              <div>
                <span className="block text-[0.84rem] font-medium text-[#28193A]">
                  Piece Category
                </span>
                <div className="mt-2 flex flex-wrap gap-2">
                  {PIECE_CATEGORIES.map((category) => {
                    const active = pieceType === category;
                    return (
                      <button
                        key={category}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setPieceType(category)}
                        className={`min-h-[44px] rounded-full border px-4 text-[0.82rem] cursor-pointer transition-all duration-200 ${
                          active
                            ? 'border-[#3B2654] bg-[#3B2654] text-white'
                            : 'border-[#3B2654]/14 bg-white text-[#4A3960] hover:border-[#3B2654]/35'
                        }`}
                      >
                        {category}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <span className="block text-[0.84rem] font-medium text-[#28193A]">
                  Rating
                </span>
                <div className="mt-2 flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((value) => (
                    <button
                      key={value}
                      type="button"
                      aria-label={`Rate ${value} out of 5 stars`}
                      aria-pressed={rating === value}
                      onClick={() => setRating(value)}
                      className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[#3B2654]/12 bg-white cursor-pointer hover:border-[#3B2654]/35"
                    >
                      <Star
                        size={17}
                        className={
                          value <= rating
                            ? 'fill-[#3B2654] text-[#3B2654]'
                            : 'text-[#3B2654]/25'
                        }
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="review-message"
                  className="block text-[0.84rem] font-medium text-[#28193A]"
                >
                  Your Reflection
                </label>
                <textarea
                  id="review-message"
                  rows={4}
                  value={message}
                  onChange={(event) => {
                    setMessage(event.target.value);
                    setErrorMessage(null);
                  }}
                  placeholder="Share how your PRANA piece feels in everyday wear..."
                  className="mt-2 w-full rounded-2xl border border-[#3B2654]/15 bg-white px-4 py-3 text-[1rem] sm:text-[0.92rem] text-[#28193A] placeholder:text-[#6C5B82]/60 focus:border-[#3B2654] focus:outline-none resize-none"
                />
              </div>

              {errorMessage && (
                <p role="alert" className="text-[0.84rem] text-[#7D2E46]">
                  {errorMessage}
                </p>
              )}

              {submittedNotice && (
                <div
                  role="status"
                  className="flex items-center gap-2.5 rounded-2xl border border-[#3B2654]/18 bg-[#FAF9FC] px-4 py-3 text-[0.86rem] text-[#28193A]"
                >
                  <Check size={16} className="shrink-0 text-[#3B2654]" />
                  <span>Thank you—your reflection has been added.</span>
                </div>
              )}

              <Button type="submit" variant="primary" className="w-full">
                <span>Submit Reflection</span>
              </Button>
            </form>
          </GlassSurface>
        </div>
      </div>
    </section>
  );
}
