import { Suspense } from 'react';
import { pageMeta } from '@/lib/seo';
import PageHero from '@/components/ui/PageHero';
import ProductCatalog from '@/components/products/ProductCatalog';
import CtaBand from '@/components/home/CtaBand';
import JsonLd from '@/components/seo/JsonLd';
import { breadcrumb, productListSchema , webPage } from '@/lib/schema';
import { products } from '@/data/products';
import UpcomingProducts from '@/components/products/UpcomingProducts';
import Link from 'next/link';
import { ArrowDown } from 'lucide-react';

export const metadata = pageMeta({
  title: `Product Range \u2013 ${products.length} Pharma Brands`,
  description:
    `Browse ${products.length} pharma brands from Eventia Pharmaceuticals: orthopaedics, gynaecology, physician and general practice range in tablets, capsules, syrups, injections and gels.`,
  path: '/products',
});

export default function ProductsPage() {
  return (
    <>
      <JsonLd data={[
        webPage({ type: 'CollectionPage', name: 'Eventia Pharmaceuticals product range', description: 'Catalogue of pharma brands from Eventia Pharmaceuticals.', path: '/products' }),breadcrumb([{ name: 'Home', path: '/' }, { name: 'Products', path: '/products' }]), productListSchema(products)]} />
      <PageHero
        title="Products"
        intro={`${products.length} brands across orthopaedics, gynaecology, physician and general practice.`}
        image="/images/office/eventia-office-interior.webp"
        alt="Inside the Eventia Pharmaceuticals office"
        position="center 35%"
      />
            <div className="wrap pt-8">
        <Link
          href="#upcoming"
          className="inline-flex items-center gap-2 rounded-full bg-brand-mist px-5 py-2.5 text-sm font-bold text-brand-deep transition-colors hover:bg-brand/30"
        >
          <span className="rounded-full bg-brand px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-night">New</span>
          See our upcoming products
          <ArrowDown aria-hidden="true" className="size-4" />
        </Link>
      </div>
      
      <Suspense fallback={<div className="wrap section-y" aria-busy="true" />}>
        <ProductCatalog />
      </Suspense>
      <UpcomingProducts />
      <p className="wrap pb-12 text-center text-sm text-ink-soft">
        Product information is intended for registered medical practitioners. Please refer to the pack and prescribing information before use.
      </p>
      <CtaBand title="Looking for a specific product?" text="Tell us what you need and our team will get back to you with availability and details." />
    </>
  );
}
