import PageHero from '@/components/PageHero';
import StoreDescription from '@/components/about/StoreDescription';
import BrandsSection from '@/components/about/BrandsSection';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us — VogueNest',
  description: 'Learn the story of VogueNest — 15+ years of dressing families with love, quality, and style.',
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Journey"
        title="Crafting Stories, One Outfit at a Time"
        subtitle="For over 15 years we have been more than just a store — we are a celebration of fashion, culture, and the people who wear it."
        bgColor="bg-gradient-to-br from-[#111111] via-[#1A1A1A] to-[#2D2D2D]"
        breadcrumb={['Home', 'About Us']}
      />
      <StoreDescription />
      <BrandsSection />
    </>
  );
}
