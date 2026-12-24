import { SITE_INFO } from '@/lib/site-data';

interface ConsultationCTAProps {
  eyebrow?: string;
  title?: string;
  description?: string;
}

export function ConsultationCTA({
  eyebrow = 'Direct Consultation',
  title = 'Have a project or property question? Message us directly on WhatsApp.',
  description = 'Skip lengthy forms. Connect directly with our architects and civil engineers on WhatsApp or by phone for prompt, practical guidance.',
}: ConsultationCTAProps) {
  return (
    <section className="relative overflow-hidden bg-ink py-20 text-white sm:py-24 lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      <div className="relative mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.35fr_0.65fr] lg:gap-16">
          <div>
            <span className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.16em] text-white/75 uppercase">
              <span aria-hidden="true" className="h-px w-6 bg-white/50" />
              {eyebrow}
            </span>

            <h2 className="mt-4 max-w-2xl font-heading text-3xl leading-[1.18] font-semibold tracking-[-0.025em] text-white sm:text-4xl lg:text-[42px]">
              {title}
            </h2>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-[17px]">
              {description}
            </p>
          </div>

          <div className="flex flex-col gap-3.5 sm:flex-row lg:flex-col lg:items-stretch">
            <a
              href={SITE_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-accent px-7 py-3.5 text-sm font-semibold tracking-wide text-white transition-all duration-200 hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Chat on WhatsApp
              <span aria-hidden="true">→</span>
            </a>

            <a
              href={SITE_INFO.phoneHref}
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/25 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white transition-colors duration-200 hover:border-white/50 hover:bg-white/10"
            >
              Call {SITE_INFO.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
