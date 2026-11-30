import { site } from '@/data/site';

/**
 * pageMeta() – one place to build the metadata for a page.
 * Gives every page its own canonical URL, og:url, Open Graph and Twitter card.
 * (Without it, child pages inherit the home page's og:url from the root layout.)
 *
 *   export const metadata = pageMeta({ title: 'About Us', description: '…', path: '/about' });
 *
 * Use `absoluteTitle: true` for the home page so the "| Eventia Pharmaceuticals" suffix is not added twice.
 */
export function pageMeta({ title, description, path, image, imageAlt, absoluteTitle = false, noindex = false }) {
  const fullTitle = absoluteTitle ? title : `${title} | ${site.name}`;
  const images = image ? [{ url: image, alt: imageAlt || title }] : undefined;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: { type: 'website', siteName: site.name, locale: 'en_IN', title: fullTitle, description, url: path, ...(images ? { images } : {}) },
    twitter: { card: 'summary_large_image', title: fullTitle, description, ...(images ? { images: images.map((i) => i.url) } : {}) },
    ...(noindex ? { robots: { index: false, follow: false } } : {}),
  };
}
