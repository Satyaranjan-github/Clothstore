import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { aboutImages } from '@/lib/data';

const highlights = [
  'Over 15 years of fashion expertise',
  'Premium quality fabric & stitching',
  '5000+ designs across all categories',
  'Trusted by 12,500+ happy families',
];

export default function AboutSnippet() {
  return (
    <section className="py-20 px-6 bg-white overflow-hidden">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-center lg:gap-16">

          {/* ─── Left: Image Grid ─── */}
          <div className="relative w-full lg:w-1/2 shrink-0">
            <div className="grid grid-cols-2 gap-3">
              {/* Top-left: large image */}
              <div className="relative col-span-1 row-span-1 overflow-hidden rounded-2xl anim-left">
                <Image
                  src={aboutImages[0]}
                  alt="Store interior"
                  width={500}
                  height={400}
                  className="h-56 w-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
              {/* Top-right */}
              <div className="relative overflow-hidden rounded-2xl anim-right delay-100">
                <Image
                  src={aboutImages[1]}
                  alt="Fashion collection"
                  width={500}
                  height={400}
                  className="h-56 w-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
              {/* Bottom-left */}
              <div className="relative overflow-hidden rounded-2xl anim-left delay-200">
                <Image
                  src={aboutImages[2]}
                  alt="Customer service"
                  width={500}
                  height={400}
                  className="h-56 w-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
              {/* Bottom-right */}
              <div className="relative overflow-hidden rounded-2xl anim-right delay-300">
                <Image
                  src={aboutImages[3]}
                  alt="New arrivals"
                  width={500}
                  height={400}
                  className="h-56 w-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-4 -right-4 flex h-24 w-24 flex-col items-center justify-center rounded-full bg-[#E85D04] text-white shadow-xl shadow-[#E85D04]/30 lg:-right-8">
              <span className="font-display text-2xl font-bold leading-none">15+</span>
              <span className="text-[10px] font-medium uppercase tracking-wider text-white/80">Years</span>
            </div>
          </div>

          {/* ─── Right: Text Content ─── */}
          <div className="flex-1 anim-right">
            <p className="eyebrow mb-3">About VogueNest</p>
            <h2 className="font-display text-4xl font-bold leading-tight text-[#111111] md:text-5xl orange-underline-left">
              Fashion That Tells
              <br />
              <span className="text-[#E85D04] italic">Your Story</span>
            </h2>

            <p className="mt-6 text-base text-[#666] leading-relaxed">
              Founded in 2009, VogueNest began with a simple belief — that every person
              deserves to feel confident and beautiful in what they wear. We curate the finest
              ethnic and contemporary wear from across India and bring it to you under one roof.
            </p>
            <p className="mt-4 text-base text-[#666] leading-relaxed">
              From heritage Banarasi sarees to modern western fusion, from sharp men&apos;s
              formals to adorable kids&apos; wear — we&apos;ve dressed generations of families
              for every occasion that matters.
            </p>

            {/* Highlights */}
            <ul className="mt-6 space-y-3">
              {highlights.map((h) => (
                <li key={h} className="flex items-center gap-3 text-sm font-medium text-[#444]">
                  <CheckCircle2 size={18} className="shrink-0 text-[#E85D04]" />
                  {h}
                </li>
              ))}
            </ul>

            <Link
              href="/about"
              className="group mt-8 inline-flex items-center gap-2 rounded-full bg-[#111111] px-7 py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#E85D04] hover:-translate-y-0.5 hover:shadow-lg"
            >
              Our Full Story
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
