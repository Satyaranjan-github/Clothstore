'use client';

import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Twitter, Youtube, Send, CheckCircle2 } from 'lucide-react';

const socials = [
  { icon: Instagram, handle: '@voguentest', label: 'Instagram', color: 'hover:bg-gradient-to-br hover:from-purple-500 hover:to-pink-500', followers: '24.5K' },
  { icon: Facebook, handle: 'VogueNest Official', label: 'Facebook', color: 'hover:bg-blue-600', followers: '18.2K' },
  { icon: Twitter, handle: '@voguentest', label: 'Twitter / X', color: 'hover:bg-[#111111]', followers: '9.1K' },
  { icon: Youtube, handle: 'VogueNest TV', label: 'YouTube', color: 'hover:bg-red-600', followers: '5.4K' },
];

export default function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate submission
    await new Promise((res) => setTimeout(res, 1500));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <>
      {/* ─── Map + Form section ─── */}
      <section className="py-20 px-6 bg-white">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 text-center">
            <p className="eyebrow mb-3">Reach Out</p>
            <h2 className="font-display text-4xl font-bold text-[#111111] md:text-5xl orange-underline">
              Let&apos;s Connect
            </h2>
            <p className="mt-4 text-[#888] text-sm max-w-md mx-auto leading-relaxed">
              Whether you have a question, want to place a custom order, or just want to say hello — we&apos;re here for you.
            </p>
          </div>

          <div className="flex flex-col gap-10 lg:flex-row">
            {/* Map & Details */}
            <div className="flex w-full flex-col gap-6 lg:w-5/12">
              {/* Map */}
              <div className="overflow-hidden rounded-2xl shadow-xl h-72">
                <iframe
                  src="https://www.openstreetmap.org/export/embed.html?bbox=85.7800%2C20.2900%2C85.8200%2C20.3200&layer=mapnik&marker=20.3010%2C85.8000"
                  className="w-full h-full border-0"
                  loading="lazy"
                  title="VogueNest Location"
                />
              </div>

              {/* Contact details */}
              <div className="rounded-2xl bg-[#FFF8F2] border border-[#F0F0F0] p-6 space-y-4">
                {[
                  { icon: MapPin, text: '12, Fashion Street, Near City Mall, Bhubaneswar — 751001' },
                  { icon: Phone, text: '+91 67890 12345 | +91 98765 43210' },
                  { icon: Mail, text: 'hello@voguentest.com' },
                  { icon: Clock, text: 'Mon–Sat: 10 AM – 9 PM  |  Sun: 11 AM – 7 PM' },
                ].map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-start gap-4">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FFF0E0] text-[#E85D04]">
                      <Icon size={16} />
                    </div>
                    <p className="text-sm text-[#555] leading-relaxed pt-1">{text}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Form */}
            <div className="flex-1">
              {submitted ? (
                <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-[#F0F0F0] bg-[#FFF8F2] p-12 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-600 mb-5">
                    <CheckCircle2 size={32} />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#111111] mb-3">
                    Message Sent!
                  </h3>
                  <p className="text-sm text-[#888] max-w-sm leading-relaxed">
                    Thank you for reaching out. Our team will get back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => { setSubmitted(false); setForm({ name: '', email: '', phone: '', subject: '', message: '' }); }}
                    className="mt-6 rounded-full bg-[#E85D04] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#CC4D00] transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="rounded-2xl border border-[#F0F0F0] p-7 shadow-[0_4px_30px_rgba(0,0,0,0.04)]">
                  <div className="grid gap-4 sm:grid-cols-2">
                    {/* Name */}
                    <div className="sm:col-span-1">
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#888]">
                        Full Name *
                      </label>
                      <input
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        placeholder="Your full name"
                        className="w-full rounded-xl border border-[#E5E5E5] px-4 py-3 text-sm text-[#333] outline-none transition-all focus:border-[#E85D04] focus:ring-2 focus:ring-[#E85D04]/15 placeholder:text-[#CCC]"
                      />
                    </div>
                    {/* Email */}
                    <div className="sm:col-span-1">
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#888]">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        placeholder="you@example.com"
                        className="w-full rounded-xl border border-[#E5E5E5] px-4 py-3 text-sm text-[#333] outline-none transition-all focus:border-[#E85D04] focus:ring-2 focus:ring-[#E85D04]/15 placeholder:text-[#CCC]"
                      />
                    </div>
                    {/* Phone */}
                    <div className="sm:col-span-1">
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#888]">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+91 00000 00000"
                        className="w-full rounded-xl border border-[#E5E5E5] px-4 py-3 text-sm text-[#333] outline-none transition-all focus:border-[#E85D04] focus:ring-2 focus:ring-[#E85D04]/15 placeholder:text-[#CCC]"
                      />
                    </div>
                    {/* Subject */}
                    <div className="sm:col-span-1">
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#888]">
                        Subject *
                      </label>
                      <select
                        name="subject"
                        value={form.subject}
                        onChange={handleChange}
                        required
                        className="w-full rounded-xl border border-[#E5E5E5] px-4 py-3 text-sm text-[#333] outline-none transition-all focus:border-[#E85D04] focus:ring-2 focus:ring-[#E85D04]/15 bg-white"
                      >
                        <option value="">Select a subject</option>
                        <option>General Inquiry</option>
                        <option>Custom Order</option>
                        <option>Bulk Order</option>
                        <option>Feedback</option>
                        <option>Other</option>
                      </select>
                    </div>
                    {/* Message */}
                    <div className="sm:col-span-2">
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#888]">
                        Your Message *
                      </label>
                      <textarea
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        placeholder="Tell us how we can help you…"
                        className="w-full resize-none rounded-xl border border-[#E5E5E5] px-4 py-3 text-sm text-[#333] outline-none transition-all focus:border-[#E85D04] focus:ring-2 focus:ring-[#E85D04]/15 placeholder:text-[#CCC]"
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#E85D04] py-4 text-sm font-semibold text-white shadow-lg shadow-[#E85D04]/30 transition-all hover:bg-[#CC4D00] hover:-translate-y-0.5 hover:shadow-xl disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {loading ? (
                      <>
                        <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
                        </svg>
                        Sending…
                      </>
                    ) : (
                      <>
                        <Send size={16} />
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Social Media Box ─── */}
      <section className="py-16 px-6 bg-[#FFF8F2]">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 text-center">
            <p className="eyebrow mb-3">Stay Connected</p>
            <h2 className="font-display text-3xl font-bold text-[#111111] md:text-4xl orange-underline">
              Follow Our Journey
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {socials.map(({ icon: Icon, handle, label, color, followers }) => (
              <a
                key={label}
                href="#"
                className={`group relative overflow-hidden flex flex-col items-center gap-3 rounded-2xl bg-[#111111] p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${color}`}
              >
                {/* Icon */}
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition-transform duration-300 group-hover:scale-110">
                  <Icon size={24} />
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-white/50 mb-1">
                    {label}
                  </p>
                  <p className="text-sm font-semibold text-white">{handle}</p>
                  <p className="mt-1 text-xs text-white/60">{followers} followers</p>
                </div>

                {/* Follow badge */}
                <span className="rounded-full border border-white/30 px-4 py-1 text-xs font-semibold text-white transition-colors group-hover:bg-white group-hover:text-[#111111]">
                  Follow
                </span>

                {/* Background icon */}
                <div className="pointer-events-none absolute -bottom-3 -right-3 opacity-5">
                  <Icon size={80} />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
