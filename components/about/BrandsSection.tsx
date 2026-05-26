import { brands } from '@/lib/data';

const brandColors = [
  'bg-[#111111] text-white',
  'bg-[#E85D04] text-white',
  'bg-[#1A1A1A] text-white',
  'bg-[#CC4D00] text-white',
  'bg-[#2D2D2D] text-white',
  'bg-[#F48C06] text-white',
  'bg-[#111111] text-white',
  'bg-[#E85D04] text-white',
];

export default function BrandsSection() {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 text-center">
          <p className="eyebrow mb-3">Our Partners</p>
          <h2 className="font-display text-4xl font-bold text-[#111111] md:text-5xl orange-underline">
            Brands We Carry
          </h2>
          <p className="mt-5 text-[#888] text-sm max-w-lg mx-auto leading-relaxed">
            We partner with India&apos;s most trusted and celebrated fashion houses to
            bring you authentic, high-quality garments for every occasion.
          </p>
        </div>

        {/* Brand grid */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {brands.map((brand, i) => (
            <div
              key={brand.id}
              className="group relative overflow-hidden rounded-2xl border border-[#F0F0F0] bg-[#FFF8F2] p-6 transition-all duration-300 hover:border-[#E85D04]/30 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(232,93,4,0.12)]"
            >
              {/* Abbr badge */}
              <div
                className={`mb-4 inline-flex h-14 w-14 items-center justify-center rounded-xl font-display text-xl font-bold ${brandColors[i % brandColors.length]}`}
              >
                {brand.abbr}
              </div>

              <h3 className="font-display text-lg font-bold text-[#111111] transition-colors group-hover:text-[#E85D04]">
                {brand.name}
              </h3>
              <p className="mt-1 text-xs text-[#888] italic">&ldquo;{brand.tagline}&rdquo;</p>

              {/* Hover arrow */}
              <div className="absolute bottom-0 right-0 flex h-10 w-10 items-center justify-center rounded-tl-xl bg-[#E85D04] text-white opacity-0 transition-opacity group-hover:opacity-100">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M7 17L17 7M17 7H7M17 7v10" />
                </svg>
              </div>
            </div>
          ))}
        </div>

        {/* Marquee strip */}
        <div className="mt-14 overflow-hidden border-y border-[#F0F0F0] py-4">
          <div className="flex anim-marquee whitespace-nowrap">
            {[...brands, ...brands].map((b, i) => (
              <span
                key={i}
                className="mx-8 font-display text-2xl font-bold text-[#E5E5E5] hover:text-[#E85D04] transition-colors cursor-default"
              >
                {b.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
