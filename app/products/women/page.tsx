import PageHero from '@/components/PageHero';
import ProductGrid from '@/components/products/ProductGrid';
import { womenProducts } from '@/lib/data';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Women's Collection — VogueNest",
  description: "Shop stunning sarees, suits, kurtis, and western wear at VogueNest.",
};

export default function WomenPage() {
  return (
    <>
      <PageHero
        eyebrow="For Her"
        title="Women's Collection"
        subtitle="Timeless ethnic grace and contemporary western flair — a wardrobe for every occasion."
        bgColor="bg-gradient-to-br from-[#111111] via-[#1A1A1A] to-[#2D2D2D]"
        breadcrumb={['Home', 'Products', 'Women']}
      />
      <ProductGrid products={womenProducts} />
    </>
  );
}
