'use client';

import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, ArrowRight, Star } from 'lucide-react';
import type { Product } from '@/lib/data';

interface ProductScrollProps {
  title: string;
  eyebrow: string;
  products: Product[];
  viewAllHref: string;
  bgLight?: boolean;
}

function ProductCard({ product }: { product: Product }) {
  const discount =
    product.originalPrice
      ? Math.round(
          (1 -
            parseInt(product.price.replace(/[^0-9]/g, '')) /
              parseInt(product.originalPrice.replace(/[^0-9]/g, ''))) *
            100
        )
      : null;

  return (
    <div className="product-card group relative flex w-60 shrink-0 flex-col overflow-hidden rounded-2xl bg-white shadow-[0_2px_20px_rgba(0,0,0,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(0,0,0,0.12)]">
      {/* Image */}
      <div className="relative h-72 overflow-hidden bg-[#F5F5F5]">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="product-img object-cover transition-transform duration-500"
          sizes="240px"
        />
        {/* Badge */}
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
        {/* Discount chip */}
        {discount && (
          <span className="absolute right-3 top-3 rounded-full bg-green-500 px-2.5 py-0.5 text-xs font-bold text-white">
            -{discount}%
          </span>
        )}
        {/* Hover overlay */}
        <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <Link
            href={`/products/men`}
            className="rounded-full bg-[#E85D04] px-5 py-2 text-xs font-semibold text-white shadow-lg hover:bg-[#CC4D00]"
          >
            Quick View
          </Link>
        </div>
      </div>

      {/* Info */}
      <div className="flex flex-1 flex-col p-4">
        <span className="text-xs font-medium uppercase tracking-wider text-[#E85D04]">
          {product.category}
        </span>
        <h3 className="mt-1 font-display text-base font-semibold text-[#111111] leading-snug line-clamp-2">
          {product.name}
        </h3>
        {/* Rating (static) */}
        <div className="mt-2 flex items-center gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              size={11}
              className={i < 4 ? 'fill-[#F48C06] text-[#F48C06]' : 'fill-[#DDD] text-[#DDD]'}
            />
          ))}
          <span className="ml-1 text-xs text-[#AAA]">(24)</span>
        </div>
        {/* Price */}
        <div className="mt-3 flex items-center gap-2">
          <span className="font-display text-xl font-bold text-[#E85D04]">
            {product.price}
          </span>
          {product.originalPrice && (
            <span className="text-sm text-[#AAA] line-through">
              {product.originalPrice}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ProductScroll({
  title,
  eyebrow,
  products,
  viewAllHref,
  bgLight = false,
}: ProductScrollProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: 'left' | 'right') => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({ left: dir === 'left' ? -280 : 280, behavior: 'smooth' });
  };

  return (
    <section className={`py-20 px-6 ${bgLight ? 'bg-[#FFF8F2]' : 'bg-white'}`}>
      <div className="mx-auto max-w-7xl">
        {/* Header row */}
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow mb-2">{eyebrow}</p>
            <h2 className="font-display text-4xl font-bold text-[#111111] md:text-5xl orange-underline-left">
              {title}
            </h2>
          </div>
          <div className="flex items-center gap-3">
            {/* Scroll buttons */}
            <button
              onClick={() => scroll('left')}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E5E5E5] text-[#666] transition-all hover:border-[#E85D04] hover:bg-[#E85D04] hover:text-white"
              aria-label="Scroll left"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={() => scroll('right')}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E5E5E5] text-[#666] transition-all hover:border-[#E85D04] hover:bg-[#E85D04] hover:text-white"
              aria-label="Scroll right"
            >
              <ChevronRight size={18} />
            </button>
            <Link
              href={viewAllHref}
              className="group inline-flex items-center gap-2 rounded-full border border-[#111111] px-5 py-2 text-sm font-semibold text-[#111111] transition-all hover:bg-[#111111] hover:text-white"
            >
              View All
              <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* Scrollable strip */}
        <div
          ref={scrollRef}
          className="flex gap-5 overflow-x-auto hide-scrollbar pb-4"
        >
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
