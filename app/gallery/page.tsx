import PageHero from '@/components/PageHero';
import GalleryGrid from '@/components/gallery/GalleryGrid';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Gallery — VogueNest',
  description: 'Browse our gallery of fashion showcases, store highlights, and collection drops.',
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Visual Stories"
        title="Our Gallery"
        subtitle="A visual journey through our collections, events, and the beautiful moments fashion creates."
        bgColor="bg-gradient-to-br from-[#111111] via-[#1A1A1A] to-[#E85D04]/30"
        breadcrumb={['Home', 'Gallery']}
      />
      <GalleryGrid />
    </>
  );
}
