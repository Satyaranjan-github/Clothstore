'use client';

import { useEffect, useRef, useState } from 'react';
import { Users, Layers, Clock, ShoppingBag } from 'lucide-react';
import { stats } from '@/lib/data';

const icons = [Users, Layers, Clock, ShoppingBag];

function useCountUp(target: number, duration: number, start: boolean) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [start, target, duration]);

  return count;
}

function StatCard({ value, suffix, label, icon: Icon, delay, started }: {
  value: number;
  suffix: string;
  label: string;
  icon: React.ElementType;
  delay: number;
  started: boolean;
}) {
  const count = useCountUp(value, 2000 + delay * 200, started);

  return (
    <div
      className="group relative flex flex-col items-center p-8 rounded-2xl bg-white shadow-[0_4px_30px_rgba(0,0,0,0.06)] border border-[#F0F0F0] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(232,93,4,0.15)] hover:border-[#E85D04]/30"
      style={{ animationDelay: `${delay * 0.1}s` }}
    >
      {/* Icon */}
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#FFF0E0] text-[#E85D04] transition-all duration-300 group-hover:bg-[#E85D04] group-hover:text-white">
        <Icon size={24} />
      </div>

      {/* Number */}
      <div className="flex items-end gap-0.5">
        <span className="font-display text-5xl font-bold text-[#111111] leading-none">
          {count.toLocaleString()}
        </span>
        <span className="mb-1 font-display text-3xl font-bold text-[#E85D04]">{suffix}</span>
      </div>

      {/* Label */}
      <p className="mt-2 text-sm font-medium text-[#888] tracking-wide uppercase">
        {label}
      </p>

      {/* Bottom accent */}
      <div className="absolute bottom-0 left-1/2 h-[3px] w-0 -translate-x-1/2 rounded-full bg-[#E85D04] transition-all duration-300 group-hover:w-12" />
    </div>
  );
}

export default function StatsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="bg-[#FFF8F2] py-20 px-6">
      <div ref={ref} className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-12 text-center">
          <p className="eyebrow mb-3">Our Numbers</p>
          <h2 className="font-display text-4xl font-bold text-[#111111] md:text-5xl orange-underline">
            Trusted by Thousands
          </h2>
          <p className="mt-4 text-[#888] max-w-md mx-auto text-sm leading-relaxed">
            Over 15 years of dressing families across India with love, quality, and impeccable style.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
          {stats.map((stat, i) => {
            const Icon = icons[i % icons.length];
            return (
              <StatCard
                key={stat.id}
                value={stat.value}
                suffix={stat.suffix}
                label={stat.label}
                icon={Icon}
                delay={i}
                started={started}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
