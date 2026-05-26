import { MapPin, Phone, Mail, Clock, ExternalLink } from 'lucide-react';

const contactDetails = [
  {
    icon: MapPin,
    label: 'Address',
    lines: ['12, Fashion Street, Near City Mall,', 'Bhubaneswar, Odisha — 751001'],
  },
  {
    icon: Phone,
    label: 'Phone',
    lines: ['+91 67890 12345', '+91 98765 43210'],
  },
  {
    icon: Mail,
    label: 'Email',
    lines: ['hello@voguentest.com', 'support@voguentest.com'],
  },
  {
    icon: Clock,
    label: 'Store Hours',
    lines: ['Mon–Sat: 10:00 AM – 9:00 PM', 'Sunday: 11:00 AM – 7:00 PM'],
  },
];

export default function GetInTouch() {
  return (
    <section className="py-20 px-6 bg-[#FFF8F2]">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-12 text-center">
          <p className="eyebrow mb-3">Find Us</p>
          <h2 className="font-display text-4xl font-bold text-[#111111] md:text-5xl orange-underline">
            Get In Touch
          </h2>
          <p className="mt-4 text-[#888] text-sm max-w-md mx-auto">
            We&apos;d love to see you in-store or hear from you online.
          </p>
        </div>

        <div className="flex flex-col gap-8 lg:flex-row">
          {/* ─── Left: Map ─── */}
          <div className="w-full overflow-hidden rounded-2xl shadow-xl lg:w-3/5">
            <div className="relative h-[420px] lg:h-full">
              <iframe
                src="https://www.openstreetmap.org/export/embed.html?bbox=85.7800%2C20.2900%2C85.8200%2C20.3200&layer=mapnik&marker=20.3010%2C85.8000"
                className="absolute inset-0 h-full w-full border-0"
                loading="lazy"
                title="VogueNest Store Location"
              />
              {/* Map overlay badge */}
              <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 shadow-lg">
                <div className="h-3 w-3 rounded-full bg-[#E85D04] animate-ping" />
                <span className="text-sm font-semibold text-[#111111]">VogueNest Store</span>
                <a
                  href="https://maps.openstreetmap.org/?mlat=20.3010&mlon=85.8000#map=15/20.3010/85.8000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-1 text-[#E85D04] hover:text-[#CC4D00]"
                  aria-label="Open in maps"
                >
                  <ExternalLink size={14} />
                </a>
              </div>
            </div>
          </div>

          {/* ─── Right: Contact Details ─── */}
          <div className="flex w-full flex-col gap-5 lg:w-2/5">
            {contactDetails.map(({ icon: Icon, label, lines }) => (
              <div
                key={label}
                className="group flex items-start gap-4 rounded-2xl bg-white p-5 shadow-[0_2px_15px_rgba(0,0,0,0.05)] border border-[#F0F0F0] transition-all hover:border-[#E85D04]/30 hover:shadow-[0_6px_30px_rgba(232,93,4,0.1)]"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFF0E0] text-[#E85D04] transition-colors group-hover:bg-[#E85D04] group-hover:text-white">
                  <Icon size={20} />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#BBB] mb-1">
                    {label}
                  </p>
                  {lines.map((line, i) => (
                    <p key={i} className="text-sm font-medium text-[#333]">
                      {line}
                    </p>
                  ))}
                </div>
              </div>
            ))}

            {/* Direction CTA */}
            <a
              href="https://maps.openstreetmap.org/?mlat=20.3010&mlon=85.8000#map=15/20.3010/85.8000"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-center gap-2 rounded-2xl bg-[#E85D04] py-4 text-sm font-semibold text-white shadow-lg shadow-[#E85D04]/30 transition-all hover:bg-[#CC4D00] hover:-translate-y-0.5 hover:shadow-xl"
            >
              <MapPin size={16} />
              Get Directions
              <ExternalLink size={14} className="opacity-70" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
