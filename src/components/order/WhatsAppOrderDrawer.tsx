import { useEffect, useMemo, useState } from 'react';
import {
  Mail,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { useOrder } from '../../context/OrderContext';
import { useRouter } from '../../router/RouterContext';
import {
  copyPngBlobToClipboard,
  renderOrderPhotoCardBlob,
} from '../../utils/orderPhotoAttachment';
import {
  buildEmailOrderHref,
  buildWhatsAppOrderMessage,
  buildWhatsAppUrl,
  formatDisplayWhatsAppPhone,
  getConfiguredOrderEmail,
  getConfiguredWhatsAppNumber,
} from '../../utils/whatsappOrder';

export function WhatsAppOrderDrawer() {
  const {
    items,
    customer,
    totalItems,
    drawerOpen,
    updateQuantity,
    removeItem,
    clearOrder,
    updateCustomer,
    closeDrawer,
  } = useOrder();
  const { navigate } = useRouter();

  const [photoStatus, setPhotoStatus] = useState<string | null>(null);
  const [photoBlob, setPhotoBlob] = useState<Blob | null>(null);
  const [photoCardUrl, setPhotoCardUrl] = useState<string | null>(null);
  const [failedThumbKeys, setFailedThumbKeys] = useState<
    Record<string, boolean>
  >({});

  const configuredPhone = getConfiguredWhatsAppNumber();
  const formattedPhone = formatDisplayWhatsAppPhone(configuredPhone);
  const configuredEmail = getConfiguredOrderEmail();

  const orderMessage = useMemo(
    () => buildWhatsAppOrderMessage(items, customer),
    [items, customer],
  );

  const whatsappUrl = useMemo(
    () => buildWhatsAppUrl(orderMessage, configuredPhone),
    [orderMessage, configuredPhone],
  );

  const emailOrderHref = useMemo(
    () => buildEmailOrderHref(items, customer, configuredEmail),
    [items, customer, configuredEmail],
  );

  useEffect(() => {
    if (!drawerOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeDrawer();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [drawerOpen, closeDrawer]);

  // Generate Order Photo Card silently in background so pasting in WhatsApp / Email attaches the real photo
  useEffect(() => {
    if (!drawerOpen || items.length === 0) {
      setPhotoBlob(null);
      setPhotoCardUrl(null);
      return;
    }

    let cancelled = false;
    let createdObjectUrl: string | null = null;

    void renderOrderPhotoCardBlob(items, customer).then((blob) => {
      if (cancelled || !blob) {
        return;
      }
      createdObjectUrl = URL.createObjectURL(blob);
      setPhotoBlob(blob);
      setPhotoCardUrl(createdObjectUrl);
    });

    return () => {
      cancelled = true;
      if (createdObjectUrl) {
        URL.revokeObjectURL(createdObjectUrl);
      }
    };
  }, [drawerOpen, items, customer]);

  useEffect(() => {
    if (!photoStatus) {
      return;
    }
    const timer = window.setTimeout(() => setPhotoStatus(null), 5000);
    return () => window.clearTimeout(timer);
  }, [photoStatus]);

  const handlePreparePhotoOnPlace = (channel: 'WhatsApp' | 'E-mail') => {
    if (photoBlob) {
      void copyPngBlobToClipboard(photoBlob).then((ok) => {
        if (ok) {
          setPhotoStatus(
            `Order photo copied — paste (Ctrl+V / Cmd+V) in ${channel} to attach it directly.`,
          );
        }
      });
    }
  };

  if (!drawerOpen) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="prana-order-drawer-title"
      data-testid="whatsapp-order-drawer"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close order drawer"
        onClick={closeDrawer}
        className="fixed inset-0 bg-[#28193A]/35 backdrop-blur-[2px] cursor-pointer"
      />

      {/* Slide-over Panel */}
      <div className="relative z-10 flex h-[100dvh] w-full max-w-[31rem] flex-col border-l border-[#3B2654]/12 bg-white shadow-[-24px_0_60px_-20px_rgba(40,25,58,0.22)]">
        {/* Header */}
        <div className="flex items-center justify-between gap-4 border-b border-[#3B2654]/10 px-4 sm:px-6 py-4 sm:py-5">
          <div>
            <p className="text-[0.76rem] tracking-[0.12em] text-[#6C5B82]">
              Order Checkout · {formattedPhone}
            </p>
            <h2
              id="prana-order-drawer-title"
              className="mt-1 font-[family-name:var(--font-display)] text-[1.5rem] sm:text-[1.65rem] font-normal leading-tight text-[#28193A]"
            >
              Your Order
              {totalItems > 0 && (
                <span className="ml-2 text-[0.95rem] sm:text-[1rem] font-[family-name:var(--font-sans)] tabular-nums text-[#6C5B82]">
                  · {totalItems} {totalItems === 1 ? 'piece' : 'pieces'}
                </span>
              )}
            </h2>
          </div>

          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close order bag"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[#3B2654]/14 bg-white text-[#28193A] transition-colors hover:bg-[#FAF9FC] cursor-pointer"
          >
            <X size={18} strokeWidth={1.6} />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-5 sm:py-6 space-y-6">
          {items.length === 0 ? (
            <div className="rounded-2xl border border-[#3B2654]/12 bg-[#FAF9FC] p-7 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#3B2654]/14 bg-white text-[#3B2654]">
                <ShoppingBag size={20} strokeWidth={1.5} />
              </div>
              <h3 className="mt-4 font-[family-name:var(--font-display)] text-[1.45rem] font-normal text-[#28193A]">
                Your order bag is empty
              </h3>
              <p className="mt-2 text-[0.9rem] leading-relaxed text-[#4A3960]">
                Select any piece from the collection or compose a custom
                natural-stone bracelet to place your order via WhatsApp or E-mail.
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    closeDrawer();
                    navigate('/shop', { scrollTargetId: null });
                  }}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#3B2654] px-6 text-[0.84rem] tracking-[0.06em] text-white transition-colors hover:bg-[#29183D] cursor-pointer"
                >
                  Explore Collection
                </button>
                <button
                  type="button"
                  onClick={() => {
                    closeDrawer();
                    navigate('/customize', { scrollTargetId: null });
                  }}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#3B2654]/18 bg-white px-6 text-[0.84rem] tracking-[0.06em] text-[#28193A] transition-colors hover:bg-[#FAF9FC] cursor-pointer"
                >
                  Open Studio
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Selected Pieces — Item Photo + Item Name */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[0.8rem] tracking-[0.1em] text-[#6C5B82]">
                    Selected Pieces
                  </span>
                  <button
                    type="button"
                    onClick={clearOrder}
                    className="inline-flex min-h-[44px] items-center gap-1.5 px-2 text-[0.8rem] text-[#6C5B82] hover:text-[#28193A] cursor-pointer"
                  >
                    <Trash2 size={14} strokeWidth={1.6} />
                    <span>Clear all</span>
                  </button>
                </div>

                <ul className="space-y-3" data-testid="order-items-list">
                  {items.map((item) => {
                    const showPhoto =
                      Boolean(item.imageSrc) && !failedThumbKeys[item.key];
                    return (
                      <li
                        key={item.key}
                        data-testid="order-item-row"
                        className="rounded-2xl border border-[#3B2654]/12 bg-white p-4"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-start gap-3.5 min-w-0">
                            <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-[#3B2654]/12 bg-[#FAF9FC]">
                              {showPhoto ? (
                                <img
                                  src={item.imageSrc}
                                  alt={item.imageAlt ?? item.name}
                                  referrerPolicy="no-referrer"
                                  onError={() =>
                                    setFailedThumbKeys((prev) => ({
                                      ...prev,
                                      [item.key]: true,
                                    }))
                                  }
                                  className="h-full w-full object-cover"
                                />
                              ) : (
                                <div className="flex h-full w-full items-center justify-center text-[#6C5B82]">
                                  <ShoppingBag size={18} strokeWidth={1.5} />
                                </div>
                              )}
                            </div>

                            <div className="min-w-0">
                              <p className="text-[0.74rem] tracking-[0.08em] text-[#6C5B82]">
                                {item.category}
                              </p>
                              <p
                                data-testid="order-item-name"
                                className="mt-0.5 font-[family-name:var(--font-display)] text-[1.22rem] font-normal leading-snug text-[#28193A]"
                              >
                                {item.name}
                              </p>
                              {item.variantSummary && (
                                <p className="mt-1 text-[0.8rem] leading-relaxed text-[#4A3960]">
                                  {item.variantSummary}
                                </p>
                              )}
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => removeItem(item.key)}
                            aria-label={`Remove ${item.name}`}
                            className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-full text-[#6C5B82] hover:bg-[#3B2654]/[0.06] hover:text-[#28193A] cursor-pointer"
                          >
                            <X size={16} strokeWidth={1.6} />
                          </button>
                        </div>

                        <div className="mt-3 flex items-center justify-between border-t border-[#3B2654]/10 pt-3">
                          <span className="text-[0.78rem] text-[#6C5B82]">
                            Availability confirmed on reply
                          </span>

                          <div className="inline-flex items-center rounded-full border border-[#3B2654]/14 bg-[#FAF9FC]">
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(item.key, item.quantity - 1)
                              }
                              aria-label={`Decrease quantity for ${item.name}`}
                              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center text-[#28193A] hover:bg-white rounded-l-full cursor-pointer"
                            >
                              <Minus size={14} strokeWidth={1.6} />
                            </button>
                            <span className="min-w-[2.2rem] text-center tabular-nums text-[0.86rem] font-medium text-[#28193A]">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(item.key, item.quantity + 1)
                              }
                              aria-label={`Increase quantity for ${item.name}`}
                              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center text-[#28193A] hover:bg-white rounded-r-full cursor-pointer"
                            >
                              <Plus size={14} strokeWidth={1.6} />
                            </button>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Customer Delivery Details */}
              <div className="space-y-3.5 border-t border-[#3B2654]/10 pt-5">
                <p className="text-[0.8rem] tracking-[0.1em] text-[#6C5B82]">
                  Delivery &amp; Contact Details (Optional)
                </p>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="wa-customer-name"
                      className="block text-[0.78rem] font-medium text-[#28193A]"
                    >
                      Your Name
                    </label>
                    <input
                      id="wa-customer-name"
                      type="text"
                      value={customer.fullName}
                      onChange={(e) =>
                        updateCustomer({ fullName: e.target.value })
                      }
                      placeholder="Full name"
                      className="mt-1.5 w-full rounded-xl border border-[#3B2654]/15 bg-white px-3.5 py-2.5 text-[1rem] sm:text-[0.88rem] text-[#28193A] placeholder:text-[#6C5B82]/55 focus:border-[#3B2654] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="wa-customer-phone"
                      className="block text-[0.78rem] font-medium text-[#28193A]"
                    >
                      Phone Number
                    </label>
                    <input
                      id="wa-customer-phone"
                      type="tel"
                      value={customer.phone}
                      onChange={(e) =>
                        updateCustomer({ phone: e.target.value })
                      }
                      placeholder="Your phone number"
                      className="mt-1.5 w-full rounded-xl border border-[#3B2654]/15 bg-white px-3.5 py-2.5 text-[1rem] sm:text-[0.88rem] text-[#28193A] placeholder:text-[#6C5B82]/55 focus:border-[#3B2654] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="wa-customer-address"
                    className="block text-[0.78rem] font-medium text-[#28193A]"
                  >
                    City / Delivery Address
                  </label>
                  <input
                    id="wa-customer-address"
                    type="text"
                    value={customer.deliveryAddress}
                    onChange={(e) =>
                      updateCustomer({ deliveryAddress: e.target.value })
                    }
                    placeholder="City, postal code, or shipping address"
                    className="mt-1.5 w-full rounded-xl border border-[#3B2654]/15 bg-white px-3.5 py-2.5 text-[1rem] sm:text-[0.88rem] text-[#28193A] placeholder:text-[#6C5B82]/55 focus:border-[#3B2654] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="wa-customer-note"
                    className="block text-[0.78rem] font-medium text-[#28193A]"
                  >
                    Order Note
                  </label>
                  <input
                    id="wa-customer-note"
                    type="text"
                    value={customer.note}
                    onChange={(e) => updateCustomer({ note: e.target.value })}
                    placeholder="Gift wrap, custom wrist sizing, or question"
                    className="mt-1.5 w-full rounded-xl border border-[#3B2654]/15 bg-white px-3.5 py-2.5 text-[1rem] sm:text-[0.88rem] text-[#28193A] placeholder:text-[#6C5B82]/55 focus:border-[#3B2654] focus:outline-none"
                  />
                </div>
              </div>

              {/* Order Photo Summary Preview */}
              {photoCardUrl && (
                <div className="space-y-2 border-t border-[#3B2654]/10 pt-5">
                  <p className="text-[0.8rem] tracking-[0.1em] text-[#6C5B82]">
                    Order Photo Summary
                  </p>
                  <div className="overflow-hidden rounded-2xl border border-[#3B2654]/12 bg-[#FAF9FC]">
                    <img
                      src={photoCardUrl}
                      alt="PRANA order summary photo showing item photographs and names"
                      data-testid="order-photo-attachment-preview"
                      className="w-full h-auto object-contain"
                    />
                  </div>
                </div>
              )}

              {/* Clean Order Message Preview */}
              <div className="space-y-2 border-t border-[#3B2654]/10 pt-5">
                <p className="text-[0.8rem] tracking-[0.1em] text-[#6C5B82]">
                  Order Message Preview
                </p>
                <pre
                  data-testid="whatsapp-message-preview"
                  className="max-h-40 overflow-y-auto whitespace-pre-wrap rounded-2xl border border-[#3B2654]/12 bg-[#FAF9FC] p-4 font-[family-name:var(--font-sans)] text-[0.82rem] leading-relaxed text-[#28193A]"
                >
                  {orderMessage}
                </pre>
              </div>
            </>
          )}
        </div>

        {/* Sticky Footer CTA — Exactly 2 Options: Place Order via WhatsApp & Place Order via E-mail */}
        {items.length > 0 && (
          <div className="border-t border-[#3B2654]/10 bg-white px-4 sm:px-6 pt-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] space-y-2.5">
            {photoStatus && (
              <p
                role="status"
                className="rounded-xl border border-[#3B2654]/16 bg-[#FAF9FC] px-3.5 py-2 text-[0.78rem] leading-relaxed text-[#28193A]"
              >
                {photoStatus}
              </p>
            )}

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => handlePreparePhotoOnPlace('WhatsApp')}
              data-testid="drawer-whatsapp-submit"
              className="flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-full bg-[#3B2654] px-6 text-[0.88rem] font-normal tracking-[0.06em] text-[#FAF8FE] shadow-[0_10px_28px_-12px_rgba(40,25,58,0.45)] transition-colors hover:bg-[#29183D]"
            >
              <MessageCircle size={17} strokeWidth={1.7} />
              <span>Place Order via WhatsApp</span>
            </a>

            <a
              href={emailOrderHref}
              onClick={() => handlePreparePhotoOnPlace('E-mail')}
              data-testid="drawer-email-submit"
              className="flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-full border border-[#3B2654]/20 bg-white px-6 text-[0.88rem] font-normal tracking-[0.06em] text-[#28193A] transition-colors hover:bg-[#FAF9FC]"
            >
              <Mail size={17} strokeWidth={1.6} />
              <span>Place Order via E-mail</span>
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
