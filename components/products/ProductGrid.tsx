import type { Product } from '@/lib/data';
import { Heart, Star } from 'lucide-react';
import Image from 'next/image';

interface ProductGridProps {
  products: Product[];
}

function ProductCard({ product }: { product: Product }) {
  const discount = product.originalPrice
    ? Math.round(
        (1 -
          parseInt(product.price.replace(/[^0-9]/g, '')) /
            parseInt(product.originalPrice.replace(/[^0-9]/g, ''))) *
          100
      )
    : null;

  return (
    <div className="product-card group relative overflow-hidden rounded-2xl bg-white shadow-[0_2px_20px_rgba(0,0,0,0.06)] border border-[#F0F0F0] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_50px_rgba(0,0,0,0.1)] hover:border-[#E85D04]/20">
      {/* Image container */}
      <div className="relative h-72 overflow-hidden bg-[#F5F5F5]">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="product-img object-cover transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
        />
        {/* Badges */}
        {product.badge && (
          <span
            className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-semibold ${
              product.badge === 'Sale'
                ? 'bg-red-500 text-white'
                : product.badge === 'New'
                ? 'bg-[#E85D04] text-white'
                : product.badge === 'Premium'
                ? 'bg-[#111111] text-white'
                : 'bg-[#F48C06] text-white'
            }`}
          >
            {product.badge}
          </span>
        )}
        {discount && (
          <span className="absolute right-3 top-3 rounded-full bg-green-500 px-2.5 py-0.5 text-xs font-bold text-white">
            -{discount}%
          </span>
        )}
        {/* Wishlist button */}
        <button className="absolute right-3 bottom-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#AAA] shadow-md opacity-0 transition-all duration-200 group-hover:opacity-100 hover:text-[#E85D04] hover:bg-white">
          <Heart size={15} />
        </button>
        {/* Hover overlay */}
        <div className="absolute inset-0 flex items-center justify-center bg-black/25 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <button className="rounded-full bg-[#E85D04] px-6 py-2 text-xs font-semibold text-white shadow-lg transition-transform hover:scale-105">
            Quick View
          </button>
        </div>
      </div>

      {/* Details */}
      <div className="p-5">
        <span className="text-xs font-medium uppercase tracking-wider text-[#E85D04]">
          {product.category}
        </span>
        <h3 className="mt-1 font-display text-lg font-semibold text-[#111111] leading-snug line-clamp-2">
          {product.name}
        </h3>
        {/* Rating */}
        <div className="mt-2 flex items-center gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              size={12}
              className={
                i < 4
                  ? 'fill-[#F48C06] text-[#F48C06]'
                  : 'fill-[#E0E0E0] text-[#E0E0E0]'
              }
            />
          ))}
          <span className="ml-1 text-xs text-[#AAA]">(18)</span>
        </div>
        {/* Price row */}
        <div className="mt-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="font-display text-xl font-bold text-[#E85D04]">
              {product.price}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-[#BBB] line-through">
                {product.originalPrice}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProductGrid({ products }: ProductGridProps) {
  return (
    <section className="py-16 px-6 bg-white">
      <div className="mx-auto max-w-7xl">
        {/* Filter bar */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-[#888]">
            Showing <span className="font-semibold text-[#111]">{products.length}</span> products
          </p>
          <div className="flex items-center gap-3">
            <span className="text-sm text-[#888]">Sort by:</span>
            <select className="rounded-lg border border-[#E5E5E5] px-4 py-2 text-sm text-[#333] focus:border-[#E85D04] focus:outline-none focus:ring-2 focus:ring-[#E85D04]/20">
              <option>Featured</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Newest First</option>
            </select>
          </div>
        </div>

        {/* Categories chips */}
        <div className="mb-8 flex flex-wrap gap-2">
          {['All', 'New', 'Sale', 'Ethnic', 'Formal', 'Casual', 'Premium'].map((cat) => (
            <button
              key={cat}
              className={`rounded-full px-5 py-2 text-xs font-semibold transition-all ${
                cat === 'All'
                  ? 'bg-[#E85D04] text-white shadow-md'
                  : 'bg-[#F5F5F5] text-[#666] hover:bg-[#FFF0E0] hover:text-[#E85D04]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Products grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {[...products, ...products].map((product, i) => (
            <ProductCard key={`${product.id}-${i}`} product={{ ...product, id: i + 1 }} />
          ))}
        </div>

        {/* Load more */}
        <div className="mt-12 text-center">
          <button className="inline-flex items-center gap-2 rounded-full border-2 border-[#E85D04] px-8 py-3 text-sm font-semibold text-[#E85D04] transition-all hover:bg-[#E85D04] hover:text-white">
            Load More Products
          </button>
        </div>
      </div>
    </section>
  );
}
