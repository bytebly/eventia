import Hero from '@/components/home/Hero';
import StatCards from '@/components/home/StatCards';
import AboutPanel from '@/components/home/AboutPanel';
import Segments from '@/components/home/Segments';
import FeaturedProducts from '@/components/home/FeaturedProducts';
import VisionBand from '@/components/home/VisionBand';
import Values from '@/components/home/Values';
import Moments from '@/components/home/Moments';
import QualityBand from '@/components/home/QualityBand';
import LifeAtEventia from '@/components/home/LifeAtEventia';
import CtaBand from '@/components/home/CtaBand';
import { site } from '@/data/site';
import { pageMeta } from '@/lib/seo';
import JsonLd from '@/components/seo/JsonLd';
import { webPage } from '@/lib/schema';
import EventsGallery from '@/components/home/EventsGallery';

export const metadata = pageMeta({
  title: `${site.name} | Pharma Marketing Company in Mumbai & Ahmedabad`,
  absoluteTitle: true,
  description:
    'Eventia Pharmaceuticals (est. 2019) promotes quality pharma brands to orthopaedic, gynaecology, physician and GP doctors across Gujarat, Maharashtra and Rajasthan. ISO 9001:2015 & GMP certified.',
  path: '/',
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={webPage({ name: `${site.name} \u2013 Pharmaceutical marketing company`, description: site.description, path: '/', image: '/opengraph-image.jpg' })} />
      <Hero />
      <StatCards />
      <AboutPanel />
      <Segments />
      <FeaturedProducts />
      <VisionBand />
      <Values />
      <Moments />
      <QualityBand />
      <LifeAtEventia />
      <EventsGallery />
      <CtaBand />
    </>
  );
}
