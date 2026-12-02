import { useState, type FormEvent } from 'react';
import {
  ArrowRight,
  Check,
  MessageCircle,
  RotateCcw,
  ShoppingBag,
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { GlassSurface } from '../components/ui/GlassSurface';
import { useOrder } from '../context/OrderContext';
import { useRouter } from '../router/RouterContext';
import {
  buildWhatsAppEnquiryMessage,
  buildWhatsAppUrl,
  formatDisplayWhatsAppPhone,
} from '../utils/whatsappOrder';

const ENQUIRY_TOPICS = [
  'Custom Bracelet Commission',
  'Collection Piece Enquiry',
  'Sizing & Stone Care',
  'General Correspondence',
] as const;

const CARE_GUIDANCE = [
  {
    title: 'Custom Studio Commissions',
    body: 'Share your saved stone pairing, wrist measurement, and intention note for bespoke guidance.',
  },
  {
    title: 'Stone Care & Sizing',
    body: 'Receive tailored sizing advice for 6 mm, 8 mm, and 10 mm bead proportions along with natural stone care notes.',
  },
  {
    title: 'Official Atelier Channels',
    body: 'Direct telephone and studio address details will be published here once finalized by the PRANA team.',
  },
] as const;

export function ContactPage() {
  const { navigate } = useRouter();
  const { totalItems, openDrawer } = useOrder();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState<(typeof ENQUIRY_TOPICS)[number]>(
    'Custom Bracelet Commission',
  );
  const [message, setMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submittedEnquiry, setSubmittedEnquiry] = useState<{
    name: string;
    email: string;
    topic: string;
  } | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setErrorMessage('Please complete your name, email address, and message.');
      return;
    }

    if (!trimmedEmail.includes('@') || !trimmedEmail.includes('.')) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    setErrorMessage(null);
    setSubmittedEnquiry({
      name: trimmedName,
      email: trimmedEmail,
      topic,
    });
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <section
      aria-labelledby="prana-contact-heading"
      className="mx-auto max-w-[76rem] px-4 sm:px-8 lg:px-12 pt-10 pb-16 md:pt-20 md:pb-28"
    >
      <div className="max-w-2xl">
        <p className="text-[0.8rem] sm:text-[0.84rem] tracking-[0.14em] text-[#6C5B82]">
          Contact
        </p>
        <h1
          id="prana-contact-heading"
          className="mt-3 sm:mt-4 font-[family-name:var(--font-display)] text-[clamp(2.25rem,4.5vw,3.9rem)] font-light leading-[1.08] text-[#28193A]"
        >
          Connect with PRANA
        </h1>
        <p className="mt-4 sm:mt-5 text-[0.96rem] sm:text-[1rem] leading-[1.72] sm:leading-[1.76] text-[#4A3960]">
          Direct client care, bespoke bracelet enquiries, and quiet studio
          correspondence.
        </p>
      </div>

      <div className="mt-8 sm:mt-12 grid grid-cols-1 gap-8 sm:gap-10 lg:grid-cols-12 lg:items-start">
        {/* Direct Enquiry Form */}
        <div className="lg:col-span-7">
          <GlassSurface elevated className="p-5 sm:p-10">
            <p className="text-[0.8rem] tracking-[0.12em] text-[#6C5B82]">
              Atelier Desk
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-[1.7rem] font-normal text-[#28193A]">
              Send an Enquiry
            </h2>

            {submittedEnquiry ? (
              <div className="mt-6 space-y-5">
                <div
                  role="status"
                  className="flex items-start gap-3 rounded-2xl border border-[#3B2654]/18 bg-[#FAF9FC] p-5 text-[0.94rem] text-[#28193A]"
                >
                  <Check size={18} className="mt-0.5 shrink-0 text-[#3B2654]" />
                  <div>
                    <p className="font-medium">Enquiry Prepared</p>
                    <p className="mt-1.5 text-[#4A3960]">
                      Thank you, {submittedEnquiry.name}. Your{' '}
                      <span className="text-[#28193A]">{submittedEnquiry.topic}</span>{' '}
                      note from {submittedEnquiry.email} has been recorded for
                      this session.
                    </p>
                  </div>
                </div>

                <Button
                  variant="glass"
                  onClick={() => setSubmittedEnquiry(null)}
                >
                  <RotateCcw size={15} strokeWidth={1.6} />
                  <span>Write Another Message</span>
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[0.84rem] font-medium text-[#28193A]"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(event) => {
                        setName(event.target.value);
                        setErrorMessage(null);
                      }}
                      placeholder="Your name"
                      className="mt-2 w-full rounded-2xl border border-[#3B2654]/15 bg-white px-4 py-3 text-[1rem] sm:text-[0.92rem] text-[#28193A] placeholder:text-[#6C5B82]/60 focus:border-[#3B2654] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[0.84rem] font-medium text-[#28193A]"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(event) => {
                        setEmail(event.target.value);
                        setErrorMessage(null);
                      }}
                      placeholder="you@example.com"
                      className="mt-2 w-full rounded-2xl border border-[#3B2654]/15 bg-white px-4 py-3 text-[1rem] sm:text-[0.92rem] text-[#28193A] placeholder:text-[#6C5B82]/60 focus:border-[#3B2654] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <span className="block text-[0.84rem] font-medium text-[#28193A]">
                    Enquiry Topic
                  </span>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {ENQUIRY_TOPICS.map((option) => {
                      const active = topic === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setTopic(option)}
                          className={`min-h-[44px] rounded-full border px-4 text-[0.82rem] cursor-pointer transition-all duration-200 ${
                            active
                              ? 'border-[#3B2654] bg-[#3B2654] text-white'
                              : 'border-[#3B2654]/14 bg-white text-[#4A3960] hover:border-[#3B2654]/35'
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[0.84rem] font-medium text-[#28193A]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={message}
                    onChange={(event) => {
                      setMessage(event.target.value);
                      setErrorMessage(null);
                    }}
                    placeholder="Tell us about the piece, sizing, or intention you have in mind..."
                    className="mt-2 w-full rounded-2xl border border-[#3B2654]/15 bg-white px-4 py-3 text-[1rem] sm:text-[0.92rem] text-[#28193A] placeholder:text-[#6C5B82]/60 focus:border-[#3B2654] focus:outline-none resize-none"
                  />
                </div>

                {errorMessage && (
                  <p role="alert" className="text-[0.84rem] text-[#7D2E46]">
                    {errorMessage}
                  </p>
                )}

                <Button type="submit" variant="primary" className="w-full sm:w-auto">
                  <span>Send Enquiry</span>
                  <ArrowRight size={15} strokeWidth={1.6} />
                </Button>
              </form>
            )}
          </GlassSurface>
        </div>

        {/* Client Care & Navigation Column */}
        <div className="lg:col-span-5 space-y-5">
          <GlassSurface elevated className="p-6">
            <p className="text-[0.8rem] tracking-[0.12em] text-[#6C5B82]">
              WhatsApp Ordering &amp; Support · {formatDisplayWhatsAppPhone()}
            </p>
            <h3 className="mt-2 font-[family-name:var(--font-display)] text-[1.5rem] font-normal text-[#28193A]">
              Order Directly on WhatsApp
            </h3>
            <p className="mt-2 text-[0.9rem] leading-[1.68] text-[#4A3960]">
              Place orders from your Order Bag or message{' '}
              <span className="font-medium text-[#28193A]">
                {formatDisplayWhatsAppPhone()}
              </span>{' '}
              directly to confirm natural stone availability and custom sizing.
            </p>
            <div className="mt-5 grid grid-cols-1 sm:flex sm:flex-wrap gap-3">
              <a
                href={buildWhatsAppUrl(
                  buildWhatsAppEnquiryMessage(topic, message || undefined),
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#3B2654] px-6 text-[0.86rem] tracking-[0.06em] text-[#FAF8FE] transition-colors hover:bg-[#29183D]"
              >
                <MessageCircle size={15} strokeWidth={1.6} />
                <span>Message on WhatsApp</span>
              </a>
              <Button variant="glass" onClick={openDrawer} className="w-full sm:w-auto">
                <ShoppingBag size={15} strokeWidth={1.6} />
                <span className="tabular-nums">
                  {totalItems > 0 ? `Order Bag (${totalItems})` : 'Open Order Bag'}
                </span>
              </Button>
            </div>
          </GlassSurface>

          {CARE_GUIDANCE.map((item) => (
            <GlassSurface key={item.title} className="p-6">
              <h3 className="font-[family-name:var(--font-display)] text-[1.45rem] font-normal text-[#28193A]">
                {item.title}
              </h3>
              <p className="mt-2 text-[0.9rem] leading-[1.68] text-[#4A3960]">
                {item.body}
              </p>
            </GlassSurface>
          ))}

          <GlassSurface className="p-6">
            <p className="text-[0.8rem] tracking-[0.12em] text-[#6C5B82]">
              Quick Links
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Button
                variant="glass"
                onClick={() => navigate('/customize', { scrollTargetId: null })}
              >
                <span>Open Studio</span>
                <ArrowRight size={15} strokeWidth={1.6} />
              </Button>
              <Button
                variant="quiet"
                onClick={() => navigate('/shop', { scrollTargetId: null })}
              >
                <span>View Collection</span>
                <ArrowRight size={15} strokeWidth={1.6} />
              </Button>
            </div>
          </GlassSurface>
        </div>
      </div>
    </section>
  );
}
