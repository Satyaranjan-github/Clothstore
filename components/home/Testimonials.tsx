'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';
import { testimonials } from '@/lib/data';

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [transitioning, setTransitioning] = useState(false);

  const go = (dir: 'prev' | 'next') => {
    if (transitioning) return;
    setTransitioning(true);
    setCurrent((prev) =>
      dir === 'next'
        ? (prev + 1) % testimonials.length
        : (prev - 1 + testimonials.length) % testimonials.length
    );
    setTimeout(() => setTransitioning(false), 500);
  };

  // Auto-advance
  useEffect(() => {
    const timer = setInterval(() => go('next'), 6000);
    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current, transitioning]);

  const getVisible = () => {
    const len = testimonials.length;
    return [
      testimonials[(current - 1 + len) % len],
      testimonials[current],
      testimonials[(current + 1) % len],
    ];
  };

  const visible = getVisible();

  return (
    <section className="bg-[#111111] py-24 px-6 relative overflow-hidden">
      {/* Decorative pattern */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-16 top-0 h-64 w-64 rounded-full bg-[#E85D04]/8" />
        <div className="absolute -right-16 bottom-0 h-80 w-80 rounded-full bg-[#E85D04]/5" />
        <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/5" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-14 text-center">
          <p className="eyebrow mb-3 text-[#F48C06]">Testimonials</p>
          <h2 className="font-display text-4xl font-bold text-white md:text-5xl">
            What Our Customers Say
          </h2>
          <p className="mt-4 text-white/50 text-sm max-w-md mx-auto">
            Real stories from real people who&apos;ve made VogueNest their fashion home.
          </p>
        </div>

        {/* Cards */}
        <div className="hidden md:flex items-center gap-5 justify-center">
          {visible.map((t, i) => {
            const isCenter = i === 1;
            return (
              <div
                key={`${t.id}-${i}`}
                className={`flex flex-col rounded-2xl transition-all duration-500 ${
                  isCenter
                    ? 'w-96 bg-[#E85D04] shadow-2xl shadow-[#E85D04]/30 scale-105 z-10'
                    : 'w-80 bg-white/5 scale-95 opacity-60 border border-white/10'
                } p-7 relative overflow-hidden`}
              >
                {/* Quote icon */}
                <Quote
                  size={32}
                  className={`mb-4 ${isCenter ? 'text-white/40' : 'text-white/20'}`}
                  fill="currentColor"
                />

                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, si) => (
                    <Star
                      key={si}
                      size={14}
                      fill={isCenter ? 'white' : '#F48C06'}
                      className={isCenter ? 'text-white' : 'text-[#F48C06]'}
                    />
                  ))}
                </div>

                <p
                  className={`text-sm leading-relaxed mb-6 flex-1 ${
                    isCenter ? 'text-white' : 'text-white/60'
                  }`}
                >
                  &ldquo;{t.text}&rdquo;
                </p>

                {/* Author */}
                <div className="flex items-center gap-3">
                  <div className="relative h-10 w-10 overflow-hidden rounded-full">
                    <Image src={t.avatar} alt={t.name} fill className="object-cover" />
                  </div>
                  <div>
                    <p className={`text-sm font-semibold ${isCenter ? 'text-white' : 'text-white/80'}`}>
                      {t.name}
                    </p>
                    <p className={`text-xs ${isCenter ? 'text-white/70' : 'text-white/40'}`}>
                      {t.location}
                    </p>
                  </div>
                </div>

                {/* Center card decoration */}
                {isCenter && (
                  <div className="absolute -bottom-6 -right-6 h-20 w-20 rounded-full bg-white/10" />
                )}
              </div>
            );
          })}
        </div>

        {/* Mobile: single card */}
        <div className="md:hidden">
          <div className="rounded-2xl bg-[#E85D04] p-7">
            <Quote size={28} className="text-white/40 mb-4" fill="currentColor" />
            <div className="flex gap-1 mb-4">
              {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                <Star key={i} size={14} fill="white" className="text-white" />
              ))}
            </div>
            <p className="text-sm text-white leading-relaxed mb-6">
              &ldquo;{testimonials[current].text}&rdquo;
            </p>
            <div className="flex items-center gap-3">
              <div className="relative h-10 w-10 overflow-hidden rounded-full">
                <Image src={testimonials[current].avatar} alt={testimonials[current].name} fill className="object-cover" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">{testimonials[current].name}</p>
                <p className="text-xs text-white/70">{testimonials[current].location}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="mt-10 flex items-center justify-center gap-4">
          <button
            onClick={() => go('prev')}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/60 transition-all hover:border-[#E85D04] hover:bg-[#E85D04] hover:text-white"
            aria-label="Previous"
          >
            <ChevronLeft size={18} />
          </button>

          {/* Dots */}
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`rounded-full transition-all duration-300 ${
                  i === current ? 'w-6 h-2.5 bg-[#E85D04]' : 'w-2.5 h-2.5 bg-white/20 hover:bg-white/40'
                }`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>

          <button
            onClick={() => go('next')}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/60 transition-all hover:border-[#E85D04] hover:bg-[#E85D04] hover:text-white"
            aria-label="Next"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
