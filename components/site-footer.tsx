import Image from 'next/image';
import Link from 'next/link';
import { SERVICES, SITE_INFO } from '@/lib/site-data';

export function SiteFooter() {
  return (
    <footer className="relative z-10 -mt-10 rounded-t-[36px] bg-white text-ink shadow-[0_-12px_40px_rgba(33,56,78,0.06)] sm:-mt-14 sm:rounded-t-[56px] lg:-mt-16 lg:rounded-t-[72px]">
      <div className="mx-auto w-full max-w-[1200px] px-5 pt-16 pb-10 sm:px-8 sm:pt-20">
        <div className="grid grid-cols-1 gap-12 pb-14 sm:grid-cols-2 lg:grid-cols-[1.35fr_0.8fr_1.15fr_1fr] lg:gap-10">
          {/* Brand Column */}
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center ">
                <Image
                  src="/logo.png"
                  alt={SITE_INFO.name}
                  width={40}
                  height={40}
                  className="h-9 w-9 object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-heading text-base font-semibold tracking-tight text-ink">
                  Siddhartha
                </span>
                <span className="text-[11px] font-medium tracking-[0.08em] text-muted uppercase">
                  Architect &amp; Consultant
                </span>
              </div>
            </Link>

            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted">
              Architecture, structural engineering, interior space planning, and
              construction consultancy delivering enduring spaces across Butwal,
              Lumbini, and Nepal.
            </p>
            <p className="mt-3 mb-0 text-xs font-medium text-ink/80">
              Reg. No.: {SITE_INFO.registrationNumber}
            </p>
          </div>

          {/* Navigation Column */}
          <div>
            <p className="font-heading text-xs font-semibold tracking-[0.14em] text-muted uppercase">
              Navigation
            </p>
            <nav aria-label="Footer navigation" className="mt-4 flex flex-col gap-3 text-sm">
              <Link href="/" className="text-ink transition-colors hover:text-accent">
                Home
              </Link>
              <Link href="/about" className="text-ink transition-colors hover:text-accent">
                About Us
              </Link>
              <Link href="/services" className="text-ink transition-colors hover:text-accent">
                Services
              </Link>
              <Link href="/contact" className="text-ink transition-colors hover:text-accent">
                Contact
              </Link>
            </nav>
          </div>

          {/* Services Column */}
          <div>
            <p className="font-heading text-xs font-semibold tracking-[0.14em] text-muted uppercase">
              Services
            </p>
            <ul className="mt-4 flex list-none flex-col gap-2.5 p-0 text-sm">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services#${service.id}`}
                    className="text-ink/85 transition-colors hover:text-accent"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Location Column */}
          <div>
            <p className="font-heading text-xs font-semibold tracking-[0.14em] text-muted uppercase">
              Location
            </p>
            <div className="mt-4 flex flex-col gap-3.5 text-sm text-ink">
              <div>
                <p className="text-xs text-muted">Office Address</p>
                <a
                  href={SITE_INFO.mapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-0.5 inline-block font-medium text-ink transition-colors hover:text-accent"
                >
                  {SITE_INFO.primaryOffice}
                </a>
              </div>
              <div>
                <p className="text-xs text-muted">Phone</p>
                <a
                  href={SITE_INFO.phoneHref}
                  className="mt-0.5 inline-block font-medium text-ink transition-colors hover:text-accent"
                >
                  {SITE_INFO.phone}
                </a>
              </div>
              <div>
                <p className="text-xs text-muted">Email</p>
                <a
                  href={SITE_INFO.emailHref}
                  className="mt-0.5 inline-block break-all font-medium text-ink transition-colors hover:text-accent"
                >
                  {SITE_INFO.email}
                </a>
              </div>
              <div className="pt-1">
                <a
                  href={SITE_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-accent-hover hover:decoration-accent"
                >
                  Connect on WhatsApp
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-border pt-7 text-xs text-muted sm:flex-row sm:items-center">
          <p className="m-0">
            © {new Date().getFullYear()} {SITE_INFO.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <span className="m-0">Butwal-05 · Lumbini · Nepal</span>
            <a
              href="https://sutantratechnology.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Powered by Sutantra Technologies"
              className="inline-flex items-center transition-opacity hover:opacity-85"
            >
              <Image
                src="/powerbyimage.png"
                alt="Powered by Sutantra Technologies"
                width={180}
                height={48}
                className="h-9 w-auto object-contain"
              />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
