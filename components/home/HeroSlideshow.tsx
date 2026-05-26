'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronRight, ArrowRight } from 'lucide-react';
import { heroSlides } from '@/lib/data';

export default function HeroSlideshow() {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);

  const goTo = useCallback(
    (index: number) => {
      if (animating) return;
      setAnimating(true);
      setCurrent(index);
      setTimeout(() => setAnimating(false), 700);
    },
    [animating]
  );

  // Auto-advance
  useEffect(() => {
    const timer = setInterval(() => {
      goTo((current + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [current, goTo]);

  return (
    <section className="relative min-h-screen bg-[#FFF8F2] flex items-stretch overflow-hidden">
      {/* ─── Left: Text Panel ─── */}
      <div className="relative z-10 flex w-full flex-col justify-center px-8 py-16 md:w-1/2 lg:px-16 xl:px-20">
        {/* Background pattern */}
        <div className="pointer-events-none absolute inset-0 opacity-5">
          <div className="absolute left-8 top-20 h-64 w-64 rounded-full border-[40px] border-[#E85D04]" />
          <div className="absolute -bottom-10 right-10 h-40 w-40 rounded-full border-[25px] border-[#111111]" />
        </div>

        <div className="relative">
          {/* Eyebrow */}
          <div className="mb-4 flex items-center gap-3 anim-left" key={`eyebrow-${current}`}>
            <span className="h-px w-8 bg-[#E85D04]" />
            <span className="eyebrow">New Collection 2024</span>
          </div>

          {/* Main title */}
          <h1
            className="font-display text-5xl font-bold leading-[1.08] text-[#111111] md:text-6xl lg:text-7xl anim-fade-up"
            key={`title-${current}`}
          >
            Dress to{' '}
            <span className="text-[#E85D04] italic">Express,</span>
            <br />
            Not to Impress
          </h1>

          {/* Subtitle */}
          <p
            className="mt-6 max-w-md text-base text-[#555] leading-relaxed anim-fade-up delay-200"
            key={`sub-${current}`}
          >
            Discover our curated collection of premium fashion for men, women, and
            children. Ethnic elegance meets contemporary style — only at VogueNest.
          </p>

          {/* CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-4 anim-fade-up delay-300">
            <Link
              href="/products/men"
              className="group inline-flex items-center gap-2 rounded-full bg-[#E85D04] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#E85D04]/30 transition-all hover:bg-[#CC4D00] hover:shadow-xl hover:-translate-y-0.5"
            >
              Shop Now
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/gallery"
              className="group inline-flex items-center gap-2 rounded-full border border-[#111111] px-7 py-3.5 text-sm font-semibold text-[#111111] transition-all hover:bg-[#111111] hover:text-white"
            >
              View Gallery
              <ChevronRight size={16} />
            </Link>
          </div>

          {/* Slide indicators */}
          <div className="mt-10 flex items-center gap-2">
            {heroSlides.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className={`rounded-full transition-all duration-300 ${
                  i === current
                    ? 'w-8 h-3 bg-[#E85D04]'
                    : 'w-3 h-3 bg-[#DDD] hover:bg-[#E85D04]/50'
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* ─── Right: Image Slideshow ─── */}
      <div className="hidden md:block md:w-1/2 relative overflow-hidden">
        {/* Clipping shape */}
        <div className="absolute inset-0 clip-diagonal z-0 bg-[#111111]/5" />

        {heroSlides.map((slide, i) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-all duration-700 ease-in-out ${
              i === current
                ? 'opacity-100 scale-100'
                : 'opacity-0 scale-105'
            }`}
          >
            <Image
              src={slide.image}
              alt={slide.alt}
              fill
              priority={i === 0}
              className="object-cover"
              sizes="50vw"
            />
            {/* Gradient overlay on image */}
            <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-[#FFF8F2]/30" />
          </div>
        ))}

        {/* Slide counter badge */}
        <div className="absolute bottom-8 right-8 z-10 flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-sm font-semibold text-[#111111] shadow-lg backdrop-blur-sm">
          <span className="text-[#E85D04]">{String(current + 1).padStart(2, '0')}</span>
          <span className="text-[#BBB]">/</span>
          <span>{String(heroSlides.length).padStart(2, '0')}</span>
        </div>

        {/* Next button */}
        <button
          onClick={() => goTo((current + 1) % heroSlides.length)}
          className="absolute bottom-8 left-8 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#E85D04] text-white shadow-lg transition-all hover:bg-[#CC4D00] hover:scale-110"
          aria-label="Next slide"
        >
          <ChevronRight size={20} />
        </button>
      </div>
    </section>
  );
}
