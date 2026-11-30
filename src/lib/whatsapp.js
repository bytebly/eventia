import { site } from '@/data/site';

/** Eventia's WhatsApp number in international format without "+" (e.g. 919898181701). Change it in data/site.js → contact.phoneE164. */
export const whatsappNumber = site.contact.phoneE164.replace(/\D/g, '');

/**
 * Builds the enquiry text. WhatsApp formatting: *bold*, _italic_.
 * `v` = the form values, `product` = product name from /contact?product=… (optional).
 */
export function buildEnquiryMessage(v, product = '') {
  const lines = [
    `*New Enquiry – ${site.name}*`,
    '────────────────',
    `*Name:* ${v.firstName.trim()} ${v.lastName.trim()}`,
    `*Phone:* ${v.phone.trim()}`,
    `*Email:* ${v.email.trim()}`,
    ...(product ? [`*Product:* ${product}`] : []),
    `*Subject:* ${v.subject.trim()}`,
    '',
    '*Message:*',
    v.message.trim(),
    '',
    `_Sent from ${site.domain}/contact_`,
  ];
  return lines.join('\n');
}

export const whatsappLink = (text) => `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;