import PageHero from '@/components/PageHero';
import ProductGrid from '@/components/products/ProductGrid';
import { menProducts } from '@/lib/data';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Men's Collection — VogueNest",
  description: "Shop the finest men's ethnic, formal, and casual wear at VogueNest.",
};

export default function MenPage() {
  return (
    <>
      <PageHero
        eyebrow="For Him"
        title="Men's Collection"
        subtitle="From sharp formals to elegant ethnic wear — discover styles crafted for the modern Indian man."
        bgColor="bg-gradient-to-br from-[#E85D04] to-[#CC4D00]"
        breadcrumb={['Home', 'Products', 'Men']}
      />
      <ProductGrid products={menProducts} />
    </>
  );
}
