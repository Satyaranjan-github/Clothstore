import Link from 'next/link';
import { MapPin, Phone, Mail, Instagram, Facebook, Twitter, Youtube, ShoppingBag } from 'lucide-react';

const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Contact Us', href: '/contact' },
];

const collections = [
  { label: "Men's Collection", href: '/products/men' },
  { label: "Women's Collection", href: '/products/women' },
  { label: "Children's Wear", href: '/products/children' },
  { label: 'Ethnic Wear', href: '/products/men' },
  { label: 'Bridal Collection', href: '/products/women' },
];

const socials = [
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Twitter, href: '#', label: 'Twitter / X' },
  { icon: Youtube, href: '#', label: 'YouTube' },
];

export default function Footer() {
  return (
    <footer className="relative bg-[#111111] text-white overflow-hidden">
      {/* Background image overlay */}
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-[0.07]"
        style={{
          backgroundImage: "url('https://picsum.photos/seed/footerbg/1920/600')",
        }}
      />
      {/* Orange top border */}
      <div className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#E85D04] via-[#F48C06] to-[#E85D04]" />

      {/* Main footer grid */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-5">
              <ShoppingBag className="text-[#E85D04]" size={22} />
              <span className="font-display text-2xl font-bold tracking-widest">
                VOGUE<span className="text-[#E85D04]">NEST</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed text-white/60 mb-6">
              Your trusted fashion destination since 2009. We bring you the finest
              ethnic, western, and fusion wear for the whole family.
            </p>
            <div className="flex gap-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white/70 transition-all hover:bg-[#E85D04] hover:text-white hover:scale-110"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#E85D04]">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="text-sm text-white/60 transition-colors hover:text-[#F48C06] flex items-center gap-2 group"
                  >
                    <span className="inline-block w-4 h-px bg-white/30 group-hover:bg-[#F48C06] group-hover:w-6 transition-all duration-200" />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Collections */}
          <div>
            <h4 className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#E85D04]">
              Collections
            </h4>
            <ul className="space-y-3">
              {collections.map((c) => (
                <li key={c.label}>
                  <Link
                    href={c.href}
                    className="text-sm text-white/60 transition-colors hover:text-[#F48C06] flex items-center gap-2 group"
                  >
                    <span className="inline-block w-4 h-px bg-white/30 group-hover:bg-[#F48C06] group-hover:w-6 transition-all duration-200" />
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#E85D04]">
              Visit Us
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 shrink-0 text-[#E85D04]" size={16} />
                <span className="text-sm text-white/60 leading-relaxed">
                  12, Fashion Street, Near City Mall,<br />
                  Bhubaneswar, Odisha — 751001
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="shrink-0 text-[#E85D04]" size={16} />
                <a href="tel:+916789012345" className="text-sm text-white/60 hover:text-[#F48C06] transition-colors">
                  +91 67890 12345
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="shrink-0 text-[#E85D04]" size={16} />
                <a href="mailto:hello@voguentest.com" className="text-sm text-white/60 hover:text-[#F48C06] transition-colors">
                  hello@voguentest.com
                </a>
              </li>
            </ul>

            <div className="mt-6 rounded-xl bg-white/5 border border-white/10 p-4">
              <p className="text-xs text-white/40 mb-1 uppercase tracking-wider">Store Hours</p>
              <p className="text-sm text-white/70">Mon – Sat: 10:00 AM – 9:00 PM</p>
              <p className="text-sm text-white/70">Sunday: 11:00 AM – 7:00 PM</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="relative z-10 border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} VogueNest. All rights reserved.
          </p>
          <p className="text-xs text-white/40">
            Crafted with ♥ in Bhubaneswar, Odisha
          </p>
        </div>
      </div>
    </footer>
  );
}
