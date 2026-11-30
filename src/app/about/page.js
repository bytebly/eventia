import PageHero from '@/components/ui/PageHero';
import { pageMeta } from '@/lib/seo';
import Story from '@/components/about/Story';
import Numbers from '@/components/about/Numbers';
import Coverage from '@/components/about/Coverage';
import VisionMission from '@/components/about/VisionMission';
import Values from '@/components/home/Values';
import Faq from '@/components/about/Faq';
import CtaBand from '@/components/home/CtaBand';
import JsonLd from '@/components/seo/JsonLd';
import { breadcrumb, faqPage , webPage } from '@/lib/schema';
import { faqs } from '@/data/company';

export const metadata = pageMeta({
  title: 'About Us \u2013 Vision, Mission & Values',
  description:
    'Eventia Pharmaceuticals, established in 2019 in Mumbai and Ahmedabad, serves around 3,000 clients across Gujarat, Maharashtra and Rajasthan. Our story, vision, mission, values and FAQ.',
  path: '/about',
});

export default function AboutPage() {
  return (
    <>
      <JsonLd data={[
        webPage({ type: 'AboutPage', name: 'About Eventia Pharmaceuticals', description: 'Company story, vision, mission, values and FAQ of Eventia Pharmaceuticals.', path: '/about' }),breadcrumb([{ name: 'Home', path: '/' }, { name: 'About Us', path: '/about' }]), faqPage(faqs)]} />
      <PageHero
        title="About Us"
        intro="Making quality pharmaceutical products accessible, since 2019."
        image="/images/team/eventia-team-outing.webp"
        alt="Eventia Pharmaceuticals team members on a group outing"
        position="center 35%"
      />
      <Story />
      <Numbers />
      <VisionMission />
      <Coverage />
      <Values />
      <Faq />
      <CtaBand />
    </>
  );
}
