'use client';

import { whatsappLink } from '@/data/site-config';

/**
 * 2026-12-17 (owner): no checkout dialog any more. "Abone Ol" opens WhatsApp with a ready message
 * (public/wa-order.js handles the click so the message stays in Turkish).
 */
export function CheckoutTrigger({
  className = 'btn-primary',
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={whatsappLink('Merhaba, bir IPTV aboneliği istiyorum, nasıl ödeme yapabilirim? (iptv-turkey.site)')}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      data-wa-only=""
    >
      {children}
    </a>
  );
}
