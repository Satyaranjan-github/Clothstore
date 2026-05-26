'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, ShoppingBag } from 'lucide-react';

interface NavItem {
  label: string;
  href: string;
  dropdown?: { label: string; href: string }[];
}

const navItems: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  {
    label: 'Products',
    href: '#',
    dropdown: [
      { label: 'Men', href: '/products/men' },
      { label: 'Women', href: '/products/women' },
      { label: 'Children', href: '/products/children' },
    ],
  },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Contact Us', href: '/contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileDropOpen, setMobileDropOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
    setMobileDropOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-[#E85D04] transition-all duration-300 ${
        scrolled ? 'shadow-[0_4px_24px_rgba(0,0,0,0.2)]' : ''
      }`}
    >
      {/* ─── Desktop bar ─── */}
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <ShoppingBag className="text-white" size={22} />
          <span className="font-display text-2xl font-bold tracking-widest text-white">
            VOGUE<span className="text-black">NEST</span>
          </span>
        </Link>

        {/* Desktop links */}
        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) =>
            item.dropdown ? (
              <div key={item.label} className="group relative">
                <button className="flex items-center gap-1 rounded-md px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#CC4D00]">
                  {item.label}
                  <ChevronDown
                    size={14}
                    className="transition-transform duration-200 group-hover:rotate-180"
                  />
                </button>
                {/* Dropdown */}
                <div className="invisible absolute left-1/2 top-full mt-2 min-w-[150px] -translate-x-1/2 rounded-lg bg-[#111111] shadow-2xl opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100">
                  <div className="overflow-hidden rounded-lg">
                    {item.dropdown.map((sub, i) => (
                      <Link
                        key={sub.label}
                        href={sub.href}
                        className={`block px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#E85D04] ${
                          i < item.dropdown!.length - 1
                            ? 'border-b border-white/10'
                            : ''
                        } ${
                          pathname === sub.href
                            ? 'bg-[#E85D04] font-semibold'
                            : ''
                        }`}
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={item.label}
                href={item.href}
                className={`rounded-md px-4 py-2 text-sm font-medium transition-colors ${
                  pathname === item.href
                    ? 'bg-black/20 text-white font-semibold'
                    : 'text-white hover:bg-[#CC4D00]'
                }`}
              >
                {item.label}
              </Link>
            )
          )}
        </nav>

        {/* CTA */}
        <Link
          href="/contact"
          className="hidden md:inline-flex items-center gap-2 rounded-full bg-black px-5 py-2 text-sm font-semibold text-white transition-all hover:bg-[#1A1A1A] hover:shadow-lg"
        >
          Visit Store
        </Link>

        {/* Hamburger */}
        <button
          className="md:hidden rounded-md p-2 text-white transition-colors hover:bg-[#CC4D00]"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* ─── Mobile drawer ─── */}
      <div
        className={`md:hidden bg-[#111111] transition-all duration-300 overflow-hidden ${
          mobileOpen ? 'max-h-[500px]' : 'max-h-0'
        }`}
      >
        <nav className="px-6 py-4 space-y-0.5">
          {navItems.map((item) =>
            item.dropdown ? (
              <div key={item.label}>
                <button
                  onClick={() => setMobileDropOpen(!mobileDropOpen)}
                  className="flex w-full items-center justify-between border-b border-white/10 py-3 text-sm font-medium text-white"
                >
                  {item.label}
                  <ChevronDown
                    size={16}
                    className={`transition-transform ${
                      mobileDropOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <div
                  className={`overflow-hidden transition-all duration-200 ${
                    mobileDropOpen ? 'max-h-40' : 'max-h-0'
                  }`}
                >
                  {item.dropdown.map((sub) => (
                    <Link
                      key={sub.label}
                      href={sub.href}
                      className="block pl-5 py-2.5 text-sm text-white/70 hover:text-[#F48C06] transition-colors"
                    >
                      → {sub.label}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link
                key={item.label}
                href={item.href}
                className={`block border-b border-white/10 py-3 text-sm font-medium transition-colors ${
                  pathname === item.href
                    ? 'text-[#F48C06]'
                    : 'text-white hover:text-[#F48C06]'
                }`}
              >
                {item.label}
              </Link>
            )
          )}
          <div className="pt-4 pb-2">
            <Link
              href="/contact"
              className="block w-full rounded-full bg-[#E85D04] py-3 text-center text-sm font-semibold text-white"
            >
              Visit Store
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
