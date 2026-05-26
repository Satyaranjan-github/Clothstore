interface PageHeroProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  bgColor?: string;       // tailwind gradient or solid bg class
  align?: 'left' | 'center';
  textLight?: boolean;    // white text on dark/colored bg
  breadcrumb?: string[];
}

export default function PageHero({
  eyebrow,
  title,
  subtitle,
  bgColor = 'bg-gradient-to-br from-[#E85D04] to-[#F48C06]',
  align = 'center',
  textLight = true,
  breadcrumb,
}: PageHeroProps) {
  const alignClass = align === 'center' ? 'text-center items-center' : 'text-left items-start';
  const textColor = textLight ? 'text-white' : 'text-[#111111]';

  return (
    <section className={`relative ${bgColor} overflow-hidden`}>
      {/* Decorative circles */}
      <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-white/5" />
      <div className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-black/10" />
      <div className="pointer-events-none absolute top-1/2 right-1/4 h-24 w-24 rounded-full bg-white/10" />

      <div
        className={`relative z-10 mx-auto flex min-h-[300px] max-w-4xl flex-col justify-center px-6 py-20 lg:py-28 ${alignClass}`}
      >
        {/* Breadcrumb */}
        {breadcrumb && breadcrumb.length > 0 && (
          <div className={`mb-4 flex items-center gap-2 text-xs font-medium ${textLight ? 'text-white/70' : 'text-black/50'}`}>
            {breadcrumb.map((crumb, i) => (
              <span key={i} className="flex items-center gap-2">
                {i > 0 && <span>/</span>}
                <span className={i === breadcrumb.length - 1 ? (textLight ? 'text-white font-semibold' : 'text-[#E85D04] font-semibold') : ''}>
                  {crumb}
                </span>
              </span>
            ))}
          </div>
        )}

        {eyebrow && (
          <p
            className={`eyebrow mb-4 anim-fade ${
              textLight ? 'text-white/80' : 'text-[#E85D04]'
            }`}
          >
            {eyebrow}
          </p>
        )}

        <h1
          className={`font-display text-4xl font-bold leading-tight md:text-5xl lg:text-6xl ${textColor} anim-fade-up`}
          style={{ animationDelay: '0.1s' }}
        >
          {title}
        </h1>

        {subtitle && (
          <p
            className={`mt-4 max-w-2xl text-base md:text-lg leading-relaxed anim-fade-up ${
              textLight ? 'text-white/80' : 'text-black/60'
            }`}
            style={{ animationDelay: '0.2s' }}
          >
            {subtitle}
          </p>
        )}

        {/* Orange accent line */}
        <div
          className={`mt-6 h-[3px] w-16 rounded-full anim-fade ${
            textLight ? 'bg-white/50' : 'bg-[#E85D04]'
          } ${align === 'center' ? 'mx-auto' : ''}`}
          style={{ animationDelay: '0.3s' }}
        />
      </div>
    </section>
  );
}
