import HeroSlideshow from '@/components/home/HeroSlideshow';
import StatsSection from '@/components/home/StatsSection';
import AboutSnippet from '@/components/home/AboutSnippet';
import ProductScroll from '@/components/home/ProductScroll';
import Testimonials from '@/components/home/Testimonials';
import GetInTouch from '@/components/home/GetInTouch';
import { menProducts, womenProducts, childrenProducts } from '@/lib/data';

export default function HomePage() {
  return (
    <>
      {/* Hero slideshow + text split */}
      <HeroSlideshow />

      {/* Animated stats counters */}
      <StatsSection />

      {/* Short about us */}
      <AboutSnippet />

      {/* Men's products horizontal scroll */}
      <ProductScroll
        eyebrow="For Him"
        title="Men's Collection"
        products={menProducts}
        viewAllHref="/products/men"
        bgLight={false}
      />

      {/* Women's products horizontal scroll */}
      <ProductScroll
        eyebrow="For Her"
        title="Women's Collection"
        products={womenProducts}
        viewAllHref="/products/women"
        bgLight={true}
      />

      {/* Children's products horizontal scroll */}
      <ProductScroll
        eyebrow="For Little Ones"
        title="Kids' Collection"
        products={childrenProducts}
        viewAllHref="/products/children"
        bgLight={false}
      />

      {/* Testimonials carousel */}
      <Testimonials />

      {/* Map + address */}
      <GetInTouch />
    </>
  );
}
