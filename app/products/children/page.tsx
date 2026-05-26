import PageHero from '@/components/PageHero';
import ProductGrid from '@/components/products/ProductGrid';
import { childrenProducts } from '@/lib/data';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Children's Wear — VogueNest",
  description: "Adorable, comfortable, and stylish clothing for kids at VogueNest.",
};

export default function ChildrenPage() {
  return (
    <>
      <PageHero
        eyebrow="For Little Ones"
        title="Kids' Collection"
        subtitle="Comfortable fabrics, vibrant colors, and adorable designs — because little ones deserve the best too."
        bgColor="bg-gradient-to-br from-[#F48C06] to-[#E85D04]"
        breadcrumb={['Home', 'Products', 'Children']}
      />
      <ProductGrid products={childrenProducts} />
    </>
  );
}
