'use client';

import { useEffect, useState } from 'react';
import { SITE_INFO } from '@/lib/site-data';

const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '9779847475983';

const MESSAGE =
  'Hello Siddhartha Architect & Consultant, I would like to discuss a project with your team.';

function WhatsAppIcon({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M16.04 2.67A13.3 13.3 0 0 0 4.6 22.75L2.67 29.33l6.74-1.9A13.32 13.32 0 1 0 16.04 2.67Zm0 24.2c-2.04 0-4.03-.55-5.77-1.6l-.41-.24-4 1.12 1.08-3.9-.27-.42a10.88 10.88 0 1 1 9.37 5.04Zm5.98-8.15c-.33-.16-1.95-.96-2.25-1.07-.3-.11-.52-.16-.74.16-.22.33-.85 1.07-1.04 1.29-.19.22-.38.25-.71.08-.33-.16-1.39-.51-2.65-1.63-.98-.87-1.64-1.95-1.83-2.28-.19-.33-.02-.5.14-.66.15-.15.33-.38.49-.57.16-.19.22-.33.33-.55.11-.22.05-.41-.03-.57-.08-.16-.74-1.78-1.01-2.44-.27-.64-.54-.55-.74-.56h-.63c-.22 0-.57.08-.87.41-.3.33-1.14 1.12-1.14 2.74 0 1.62 1.17 3.18 1.33 3.4.16.22 2.31 3.53 5.6 4.95.78.34 1.39.54 1.87.69.79.25 1.51.21 2.08.13.64-.1 1.95-.8 2.23-1.57.27-.77.27-1.43.19-1.57-.08-.14-.3-.22-.63-.38Z" />
    </svg>
  );
}

export default function WhatsAppFloatingButton() {
  const phone = WHATSAPP_NUMBER.replace(/\D/g, '');
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    if (!phone) return;

    const timer = window.setTimeout(() => {
      setShowBanner(true);
    }, 5000);

    return () => window.clearTimeout(timer);
  }, [phone]);

  useEffect(() => {
    if (!showBanner) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeBanner();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showBanner]);

  const closeBanner = () => {
    setShowBanner(false);
  };

  if (!phone) return null;

  const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(MESSAGE)}`;

  return (
    <>
      {/* Centered WhatsApp Banner Modal (animates smoothly open & closed) */}
      <div
        role="dialog"
        aria-modal={showBanner}
        aria-hidden={!showBanner}
        aria-labelledby="whatsapp-banner-title"
        onClick={closeBanner}
        className={`fixed inset-0 z-[10000] flex items-center justify-center p-4 transition-all duration-300 ease-out ${
          showBanner
            ? 'bg-ink/35 backdrop-blur-[2px] opacity-100 pointer-events-auto'
            : 'bg-ink/0 backdrop-blur-none opacity-0 pointer-events-none'
        }`}
      >
        <div
          onClick={(event) => event.stopPropagation()}
          className={`relative w-full max-w-md rounded-2xl border border-border bg-white p-7 shadow-[0_24px_60px_rgba(33,56,78,0.24)] transition-all duration-300 ease-out sm:p-8 ${
            showBanner
              ? 'translate-x-0 translate-y-0 scale-100 opacity-100'
              : 'translate-x-10 translate-y-12 scale-90 opacity-0'
          }`}
        >
            {/* Close Button */}
            <button
              type="button"
              onClick={closeBanner}
              aria-label="Close WhatsApp prompt"
              className="absolute top-4 right-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-border bg-white text-ink transition-colors hover:bg-surface hover:text-accent"
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <path strokeLinecap="round" d="m6 6 12 12M18 6 6 18" />
              </svg>
            </button>

            {/* Header */}
            <div className="flex items-center gap-3.5 pr-8">
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#25d366] text-white">
                <WhatsAppIcon className="h-7 w-7" />
              </span>
              <div>
                <h2
                  id="whatsapp-banner-title"
                  className="m-0 font-heading text-lg font-semibold text-ink"
                >
                  Start a Quick Query
                </h2>
                <p className="mt-0.5 mb-0 text-xs font-medium text-muted">
                  {SITE_INFO.name}
                </p>
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-muted">
              Have a question about house design, engineering, or construction?
              Message us directly on WhatsApp or call our office.
            </p>

            {/* Contact Info & Location */}
            <div className="mt-5 flex flex-col gap-3 rounded-xl border border-border bg-surface p-4 text-sm">
              <div>
                <span className="text-[11px] font-semibold tracking-wider text-muted uppercase">
                  Location
                </span>
                <a
                  href={SITE_INFO.mapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-0.5 block font-medium text-ink transition-colors hover:text-accent"
                >
                  {SITE_INFO.primaryOffice}
                </a>
              </div>

              <div>
                <span className="text-[11px] font-semibold tracking-wider text-muted uppercase">
                  Contact No.
                </span>
                <a
                  href={SITE_INFO.phoneHref}
                  className="mt-0.5 block font-medium text-ink transition-colors hover:text-accent"
                >
                  {SITE_INFO.phone}
                </a>
              </div>
            </div>

            {/* Actions */}
            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeBanner}
                className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
              >
                Chat on WhatsApp
                <span aria-hidden="true">→</span>
              </a>

              <a
                href={SITE_INFO.phoneHref}
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-border bg-white px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-surface"
              >
                Call Now
              </a>
            </div>
          </div>
      </div>

      {/* Regular Bottom-Right Floating WhatsApp Button (hidden while banner is open, returns when closed) */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Siddhartha Architect and Consultant on WhatsApp"
        className={`fixed right-6 bottom-6 z-[9999] inline-flex items-center justify-center gap-3 rounded-full border border-[#e5e5e5] bg-white py-[10px] pr-5 pl-[10px] text-base font-semibold whitespace-nowrap text-[#171717] shadow-[0_4px_18px_rgb(0_0_0_/_10%)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgb(0_0_0_/_15%)] focus-visible:outline-3 focus-visible:outline-[#25d366] focus-visible:outline-offset-4 max-[640px]:right-4 max-[640px]:bottom-[calc(1rem+env(safe-area-inset-bottom))] max-[640px]:gap-2 max-[640px]:py-[7px] max-[640px]:pr-[15px] max-[640px]:pl-[7px] max-[640px]:text-sm motion-reduce:transition-none ${
          showBanner
            ? 'scale-90 opacity-0 pointer-events-none'
            : 'scale-100 opacity-100 pointer-events-auto'
        }`}
      >
        <WhatsAppIcon className="h-11 w-11 shrink-0 rounded-full bg-[#25d366] p-[5px] text-white max-[640px]:h-10 max-[640px]:w-10" />
        <span>Chat on WhatsApp</span>
      </a>
    </>
  );
}
