export interface OrderItem {
  /** Unique composite key combining product id + variant spec */
  key: string;
  id: string;
  name: string;
  category: string;
  variantSummary: string;
  imageSrc?: string;
  imageAlt?: string;
  quantity: number;
}

export interface OrderCustomerDetails {
  fullName: string;
  phone: string;
  deliveryAddress: string;
  note: string;
}

export const EMPTY_CUSTOMER_DETAILS: OrderCustomerDetails = {
  fullName: '',
  phone: '',
  deliveryAddress: '',
  note: '',
};

/**
 * Temporary PRANA studio WhatsApp & E-mail order destinations.
 * Overrideable at build/deploy time via VITE_PRANA_WHATSAPP_NUMBER and VITE_PRANA_ORDER_EMAIL.
 */
export const DEFAULT_WHATSAPP_NUMBER = '917339112959';
export const FORMATTED_DEFAULT_WHATSAPP_NUMBER = '+91 73391 12959';
export const DEFAULT_ORDER_EMAIL = 'deepanmarimuthu061208@gmail.com';

/**
 * Strips any non-digit characters from a configured phone number so it can be
 * safely embedded into a https://wa.me/<digits> URL.
 */
export function sanitizeWhatsAppPhone(raw?: string | null): string {
  if (!raw) {
    return '';
  }
  return raw.replace(/\D/g, '');
}

function getPublicEnv(): Record<string, string | undefined> | undefined {
  try {
    return (
      import.meta as unknown as { env?: Record<string, string | undefined> }
    )?.env;
  } catch {
    return undefined;
  }
}

/**
 * Reads configured studio WhatsApp phone number from public Vite env config,
 * defaulting to the active PRANA temporary order number (+91 73391 12959).
 */
export function getConfiguredWhatsAppNumber(): string {
  const metaEnv = getPublicEnv();
  const configured = sanitizeWhatsAppPhone(metaEnv?.VITE_PRANA_WHATSAPP_NUMBER);
  return configured.length >= 7 ? configured : DEFAULT_WHATSAPP_NUMBER;
}

/**
 * Reads configured studio order email from public Vite env config,
 * defaulting to deepanmarimuthu061208@gmail.com.
 */
export function getConfiguredOrderEmail(): string {
  const metaEnv = getPublicEnv();
  const raw = metaEnv?.VITE_PRANA_ORDER_EMAIL?.trim();
  if (raw && raw.includes('@')) {
    return raw;
  }
  return DEFAULT_ORDER_EMAIL;
}

/**
 * Formats an international WhatsApp digit string neatly for display when it matches
 * the active studio temporary number.
 */
export function formatDisplayWhatsAppPhone(
  phoneNumber: string = getConfiguredWhatsAppNumber(),
): string {
  const digits = sanitizeWhatsAppPhone(phoneNumber);
  if (digits === DEFAULT_WHATSAPP_NUMBER) {
    return FORMATTED_DEFAULT_WHATSAPP_NUMBER;
  }
  return digits ? `+${digits}` : FORMATTED_DEFAULT_WHATSAPP_NUMBER;
}

/**
 * Builds a structured, human-readable order summary containing each
 * ordered item's name, category, specification, quantity, and optional
 * customer delivery details.
 */
export function buildWhatsAppOrderMessage(
  items: readonly OrderItem[],
  customer: Partial<OrderCustomerDetails> = {},
): string {
  const validItems = items.filter((item) => item.quantity > 0);
  if (validItems.length === 0) {
    return 'Hello PRANA Studio, I would like to enquire about placing an order.';
  }

  const totalCount = validItems.reduce((sum, item) => sum + item.quantity, 0);
  const lines: string[] = [
    'Hello PRANA Studio,',
    'I would like to place the following order:',
    '',
  ];

  validItems.forEach((item, index) => {
    const spec = item.variantSummary.trim()
      ? `${item.variantSummary.trim()} | `
      : '';
    lines.push(`${index + 1}. ${item.name} (${item.category})`);
    lines.push(`   ${spec}Qty: ${item.quantity}`);
  });

  lines.push('');
  lines.push(`Total Pieces: ${totalCount}`);

  const fullName = customer.fullName?.trim();
  const phone = customer.phone?.trim();
  const deliveryAddress = customer.deliveryAddress?.trim();
  const note = customer.note?.trim();

  if (fullName || phone || deliveryAddress || note) {
    lines.push('');
    lines.push('Customer Details:');
    if (fullName) lines.push(`- Name: ${fullName}`);
    if (phone) lines.push(`- Contact Number: ${phone}`);
    if (deliveryAddress) lines.push(`- Delivery City / Address: ${deliveryAddress}`);
    if (note) lines.push(`- Note: ${note}`);
  }

  lines.push('');
  lines.push('Please share availability and order confirmation details.');

  return lines.join('\n');
}

/**
 * Builds a concise subject line for E-mail orders.
 */
export function buildOrderEmailSubject(items: readonly OrderItem[]): string {
  const validItems = items.filter((item) => item.quantity > 0);
  if (validItems.length === 0) {
    return 'PRANA Order Enquiry';
  }
  if (validItems.length === 1) {
    return `PRANA Order — ${validItems[0].name}`;
  }
  return `PRANA Order — ${validItems[0].name} (+${validItems.length - 1} more)`;
}

/**
 * Builds a mailto: link pre-filled with the formatted PRANA order summary.
 */
export function buildEmailOrderHref(
  items: readonly OrderItem[],
  customer: Partial<OrderCustomerDetails> = {},
  emailAddress: string = getConfiguredOrderEmail(),
): string {
  const recipient = emailAddress.trim() || DEFAULT_ORDER_EMAIL;
  const subject = buildOrderEmailSubject(items);
  const body = buildWhatsAppOrderMessage(items, customer);
  return `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/**
 * Builds a direct WhatsApp message for general studio or Atelier enquiries.
 */
export function buildWhatsAppEnquiryMessage(
  topic?: string,
  note?: string,
): string {
  const cleanTopic = topic?.trim();
  const cleanNote = note?.trim();

  if (!cleanTopic && !cleanNote) {
    return 'Hello PRANA Studio, I would like to connect regarding a spiritual wearable piece.';
  }

  const lines = ['Hello PRANA Studio,'];
  if (cleanTopic) {
    lines.push(`Topic: ${cleanTopic}`);
  }
  if (cleanNote) {
    lines.push(`Message: ${cleanNote}`);
  }
  return lines.join('\n');
}

/**
 * Builds a https://wa.me/<digits>?text=... link pointing to the configured
 * or active temporary PRANA WhatsApp studio number (+917339112959).
 */
export function buildWhatsAppUrl(
  message: string,
  phoneNumber: string = getConfiguredWhatsAppNumber(),
): string {
  const digits = sanitizeWhatsAppPhone(phoneNumber);
  const encodedText = encodeURIComponent(message);
  if (digits.length >= 7) {
    return `https://wa.me/${digits}?text=${encodedText}`;
  }
  return `https://wa.me/${DEFAULT_WHATSAPP_NUMBER}?text=${encodedText}`;
}
