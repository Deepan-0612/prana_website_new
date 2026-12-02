import type { OrderCustomerDetails, OrderItem } from './whatsappOrder';

function slugifyFileName(value: string): string {
  return (
    value
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '') || 'prana-piece'
  );
}

function loadHtmlImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    if (
      typeof window !== 'undefined' &&
      window.location.protocol.startsWith('http')
    ) {
      img.crossOrigin = 'anonymous';
    }
    img.referrerPolicy = 'no-referrer';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function wrapTextLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number,
): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) {
    return [];
  }

  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      if (current) {
        lines.push(current);
      }
      current = word;
      if (lines.length === maxLines) {
        break;
      }
    }
  }

  if (current && lines.length < maxLines) {
    lines.push(current);
  }

  if (lines.length === maxLines) {
    const lastIdx = maxLines - 1;
    let last = lines[lastIdx];
    while (
      ctx.measureText(`${last}…`).width > maxWidth &&
      last.length > 4
    ) {
      last = last.slice(0, -1);
    }
    if (words.join(' ').length > lines.join(' ').length) {
      lines[lastIdx] = `${last}…`;
    }
  }

  return lines;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

/**
 * Fetches ordered item images as real browser File objects suitable for
 * Web Share API (`navigator.share({ files })`). Deduplicates repeated image URLs.
 */
export async function buildOrderPhotoFiles(
  items: readonly OrderItem[],
): Promise<File[]> {
  const seenSrc = new Set<string>();
  const files: File[] = [];

  for (const item of items) {
    if (!item.imageSrc || seenSrc.has(item.imageSrc)) {
      continue;
    }
    seenSrc.add(item.imageSrc);

    try {
      const response = await fetch(item.imageSrc);
      if (!response.ok) {
        continue;
      }
      const blob = await response.blob();
      const mimeType =
        blob.type && blob.type.startsWith('image/') ? blob.type : 'image/jpeg';
      const extension = mimeType.includes('png') ? 'png' : 'jpg';
      files.push(
        new File([blob], `${slugifyFileName(item.name)}.${extension}`, {
          type: mimeType,
        }),
      );
    } catch {
      // Skip individual asset fetch failures gracefully
    }
  }

  return files;
}

/**
 * Renders a crisp high-resolution PNG order card containing each ordered item's
 * actual photograph, item name, specifications, quantity, and customer notes.
 */
export async function renderOrderPhotoCardBlob(
  items: readonly OrderItem[],
  customer: Partial<OrderCustomerDetails> = {},
): Promise<Blob | null> {
  if (typeof document === 'undefined' || items.length === 0) {
    return null;
  }

  const width = 960;
  const paddingX = 48;
  const headerHeight = 132;
  const rowHeight = 156;
  const rowGap = 16;

  const hasCustomer = Boolean(
    customer.fullName?.trim() ||
      customer.phone?.trim() ||
      customer.deliveryAddress?.trim() ||
      customer.note?.trim(),
  );
  const customerHeight = hasCustomer ? 132 : 0;
  const footerHeight = 84;

  const totalHeight =
    headerHeight +
    items.length * rowHeight +
    Math.max(0, items.length - 1) * rowGap +
    customerHeight +
    footerHeight;

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = totalHeight;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    return null;
  }

  // Pure white PRANA background
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, width, totalHeight);

  // Subtle top bar accent rule
  ctx.fillStyle = '#3B2654';
  ctx.fillRect(0, 0, width, 6);

  // Header typography
  ctx.fillStyle = '#6C5B82';
  ctx.font = '500 18px sans-serif';
  ctx.fillText('PRANA SPIRITUAL WEARABLES · WHATSAPP ORDER', paddingX, 56);

  ctx.fillStyle = '#28193A';
  ctx.font = '400 38px Georgia, serif';
  ctx.fillText('Order Photo Summary', paddingX, 102);

  const totalQty = items.reduce((sum, item) => sum + item.quantity, 0);
  ctx.fillStyle = '#6C5B82';
  ctx.font = '400 20px sans-serif';
  const countLabel = `${totalQty} ${totalQty === 1 ? 'piece' : 'pieces'}`;
  const countWidth = ctx.measureText(countLabel).width;
  ctx.fillText(countLabel, width - paddingX - countWidth, 100);

  // Divider below header
  ctx.strokeStyle = 'rgba(59, 38, 84, 0.14)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(paddingX, 120);
  ctx.lineTo(width - paddingX, 120);
  ctx.stroke();

  // Preload all item images cleanly in parallel
  const loadedImages = await Promise.all(
    items.map((item) =>
      item.imageSrc ? loadHtmlImage(item.imageSrc) : Promise.resolve(null),
    ),
  );

  // Draw each ordered item card (Photo + Item Name + Specs + Quantity)
  let currentY = headerHeight + 12;
  items.forEach((item, index) => {
    drawRoundedRect(
      ctx,
      paddingX,
      currentY,
      width - paddingX * 2,
      rowHeight - 8,
      18,
    );
    ctx.fillStyle = '#FAF9FC';
    ctx.fill();
    ctx.strokeStyle = 'rgba(59, 38, 84, 0.14)';
    ctx.lineWidth = 1.25;
    ctx.stroke();

    const thumbSize = 112;
    const thumbX = paddingX + 18;
    const thumbY = currentY + 18;

    ctx.save();
    drawRoundedRect(ctx, thumbX, thumbY, thumbSize, thumbSize, 14);
    ctx.clip();

    const img = loadedImages[index];
    if (img) {
      const scale = Math.max(
        thumbSize / img.naturalWidth,
        thumbSize / img.naturalHeight,
      );
      const drawW = img.naturalWidth * scale;
      const drawH = img.naturalHeight * scale;
      const drawX = thumbX + (thumbSize - drawW) / 2;
      const drawY = thumbY + (thumbSize - drawH) / 2;
      ctx.drawImage(img, drawX, drawY, drawW, drawH);
    } else {
      ctx.fillStyle = '#EAE4F2';
      ctx.fillRect(thumbX, thumbY, thumbSize, thumbSize);
    }
    ctx.restore();

    const textX = thumbX + thumbSize + 24;
    const textMaxWidth = width - paddingX - textX - 110;

    ctx.fillStyle = '#6C5B82';
    ctx.font = '500 15px sans-serif';
    ctx.fillText(item.category.toUpperCase(), textX, currentY + 42);

    ctx.fillStyle = '#28193A';
    ctx.font = '500 26px Georgia, serif';
    const titleLines = wrapTextLines(ctx, item.name, textMaxWidth, 1);
    ctx.fillText(titleLines[0] ?? item.name, textX, currentY + 76);

    if (item.variantSummary.trim()) {
      ctx.fillStyle = '#4A3960';
      ctx.font = '400 17px sans-serif';
      const specLines = wrapTextLines(
        ctx,
        item.variantSummary,
        textMaxWidth,
        2,
      );
      specLines.forEach((line, lineIdx) => {
        ctx.fillText(line, textX, currentY + 106 + lineIdx * 22);
      });
    }

    // Quantity Pill
    const qtyLabel = `Qty ${item.quantity}`;
    ctx.font = '600 18px sans-serif';
    const qtyWidth = ctx.measureText(qtyLabel).width + 32;
    const qtyX = width - paddingX - 20 - qtyWidth;
    const qtyY = currentY + 52;
    drawRoundedRect(ctx, qtyX, qtyY, qtyWidth, 42, 21);
    ctx.fillStyle = '#3B2654';
    ctx.fill();
    ctx.fillStyle = '#FAF8FE';
    ctx.fillText(qtyLabel, qtyX + 16, qtyY + 27);

    currentY += rowHeight + rowGap;
  });

  // Optional customer block
  if (hasCustomer) {
    currentY += 4;
    drawRoundedRect(ctx, paddingX, currentY, width - paddingX * 2, 108, 16);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.strokeStyle = 'rgba(59, 38, 84, 0.14)';
    ctx.stroke();

    ctx.fillStyle = '#6C5B82';
    ctx.font = '500 14px sans-serif';
    ctx.fillText('DELIVERY DETAILS', paddingX + 20, currentY + 30);

    const detailsParts = [
      customer.fullName?.trim(),
      customer.phone?.trim(),
      customer.deliveryAddress?.trim(),
      customer.note?.trim() ? `Note: ${customer.note.trim()}` : '',
    ].filter(Boolean);

    ctx.fillStyle = '#28193A';
    ctx.font = '400 18px sans-serif';
    const detailLines = wrapTextLines(
      ctx,
      detailsParts.join(' · '),
      width - paddingX * 2 - 40,
      2,
    );
    detailLines.forEach((line, idx) => {
      ctx.fillText(line, paddingX + 20, currentY + 60 + idx * 24);
    });
    currentY += customerHeight;
  }

  // Quiet footer note
  ctx.fillStyle = '#6C5B82';
  ctx.font = '400 16px sans-serif';
  ctx.fillText(
    'PRANA Studio · WhatsApp Order (+91 73391 12959)',
    paddingX,
    totalHeight - 30,
  );

  return new Promise((resolve) => {
    try {
      canvas.toBlob((blob) => resolve(blob), 'image/png', 0.95);
    } catch {
      resolve(null);
    }
  });
}

/**
 * Checks whether the browser supports native sharing of image File objects
 * (available on iOS Safari, Android Chrome, and supported desktop targets).
 */
export function supportsFileSharing(): boolean {
  if (typeof navigator === 'undefined') {
    return false;
  }
  return (
    typeof navigator.share === 'function' &&
    typeof navigator.canShare === 'function'
  );
}

/**
 * Copies a PNG image blob directly to the system clipboard so the user can
 * paste it (Ctrl+V / Cmd+V) directly into WhatsApp Web as a real photo attachment.
 */
export async function copyPngBlobToClipboard(blob: Blob): Promise<boolean> {
  if (
    typeof navigator === 'undefined' ||
    !navigator.clipboard ||
    typeof navigator.clipboard.write !== 'function' ||
    typeof ClipboardItem === 'undefined'
  ) {
    return false;
  }

  try {
    await navigator.clipboard.write([
      new ClipboardItem({
        'image/png': blob,
      }),
    ]);
    return true;
  } catch {
    return false;
  }
}
