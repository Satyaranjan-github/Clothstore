import Image from 'next/image';
import { Scissors, Heart, Award, Truck } from 'lucide-react';

const values = [
  {
    icon: Scissors,
    title: 'Expert Craftsmanship',
    desc: 'Every piece is carefully curated for quality stitching, premium fabric, and lasting durability.',
  },
  {
    icon: Heart,
    title: 'Customer First',
    desc: 'Your satisfaction drives us. Our team assists you in finding the perfect outfit for every occasion.',
  },
  {
    icon: Award,
    title: 'Authentic Brands',
    desc: "We carry only genuine products from India's most reputed fashion labels and weavers.",
  },
  {
    icon: Truck,
    title: 'Wide Reach',
    desc: 'Shop in-store or online. We deliver across Odisha and ship pan-India for your convenience.',
  },
];

export default function StoreDescription() {
  return (
    <>
      {/* Story section */}
      <section className="py-20 px-6 bg-white">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-12 lg:flex-row lg:items-center lg:gap-16">
            {/* Text */}
            <div className="flex-1 anim-left">
              <p className="eyebrow mb-3">Our Story</p>
              <h2 className="font-display text-4xl font-bold text-[#111111] md:text-5xl leading-tight orange-underline-left">
                Rooted in Tradition,<br />
                <span className="text-[#E85D04] italic">Dressed for Today</span>
              </h2>
              <div className="mt-6 space-y-4 text-[#666] text-base leading-relaxed">
                <p>
                  VogueNest was born in 2009 from a simple but powerful vision: to create
                  a fashion destination where every Indian family could find their perfect
                  outfit — whether for a grand wedding, a festive puja, a casual outing, or
                  a corporate day.
                </p>
                <p>
                  Starting with a modest 500 sq ft store in Bhubaneswar, we&apos;ve grown into
                  a 5,000 sq ft fashion paradise, housing over 5,000 unique designs across
                  men&apos;s, women&apos;s, and children&apos;s categories.
                </p>
                <p>
                  Today, we proudly partner with 8+ national brands and hundreds of
                  artisans across India — from Banarasi weavers to Jaipur block-printers —
                  to bring authenticity and diversity to every rack in our store.
                </p>
                <p>
                  More than a store, VogueNest is a community. A place where families
                  return generation after generation, where new trends meet timeless
                  elegance, and where every customer leaves feeling like royalty.
                </p>
              </div>
            </div>

            {/* Image */}
            <div className="relative w-full lg:w-2/5 shrink-0 anim-right">
              <div className="overflow-hidden rounded-2xl">
                <Image
                  src="https://picsum.photos/seed/about_store/700/600"
                  alt="VogueNest store"
                  width={700}
                  height={600}
                  className="w-full object-cover h-96 lg:h-[480px] hover:scale-105 transition-transform duration-700"
                />
              </div>
              {/* Floating stat */}
              <div className="absolute -left-5 bottom-8 rounded-2xl bg-[#E85D04] px-6 py-4 text-white shadow-xl">
                <p className="font-display text-3xl font-bold">2009</p>
                <p className="text-xs text-white/80 mt-0.5">Year Founded</p>
              </div>
              {/* Orange ring */}
              <div className="absolute -top-4 -right-4 h-24 w-24 rounded-full border-4 border-[#E85D04]/30" />
            </div>
          </div>
        </div>
      </section>

      {/* Values section */}
      <section className="py-20 px-6 bg-[#FFF8F2]">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="eyebrow mb-3">Why Choose Us</p>
            <h2 className="font-display text-4xl font-bold text-[#111111] md:text-5xl orange-underline">
              Our Core Values
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ icon: Icon, title, desc }, i) => (
              <div
                key={title}
                className="group rounded-2xl bg-white p-7 shadow-[0_2px_20px_rgba(0,0,0,0.05)] border border-[#F0F0F0] text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_16px_40px_rgba(232,93,4,0.12)] hover:border-[#E85D04]/30 anim-fade-up"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#FFF0E0] text-[#E85D04] transition-all group-hover:bg-[#E85D04] group-hover:text-white group-hover:rotate-6">
                  <Icon size={24} />
                </div>
                <h3 className="font-display text-lg font-bold text-[#111111] mb-3 group-hover:text-[#E85D04] transition-colors">
                  {title}
                </h3>
                <p className="text-sm text-[#888] leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
