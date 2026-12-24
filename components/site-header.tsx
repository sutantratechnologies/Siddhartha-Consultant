'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { SITE_INFO } from '@/lib/site-data';

const navigation = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Contact', href: '/contact' },
];

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showTopTrigger, setShowTopTrigger] = useState(false);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(y > 80);
      setShowTopTrigger(docHeight > 200 ? y > Math.min(320, docHeight * 0.35) : y > 200);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    return () => {
      if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    };
  }, []);

  const openMenu = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setMenuOpen(true);
  };

  const scheduleCloseMenu = () => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    closeTimeoutRef.current = setTimeout(() => {
      setMenuOpen(false);
    }, 180);
  };

  const showFloatingCircle = !isHome || scrolled || menuOpen;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Full Top Navbar: ONLY on Home hero section when at top */}
      {isHome ? (
        <header
          className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ease-out ${
            scrolled || menuOpen
              ? '-translate-y-full opacity-0 pointer-events-none'
              : 'translate-y-0 opacity-100'
          }`}
        >
          <div className="mx-auto flex h-20 w-full max-w-[1240px] items-center justify-between gap-6 px-5 sm:h-22 sm:px-8">
            {/* Brand Identity */}
            <Link
              href="/"
              aria-label={`${SITE_INFO.name} home`}
              className="flex shrink-0 items-center gap-3 transition-opacity hover:opacity-90"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/95 p-1 shadow-xs sm:h-12 sm:w-12">
                <Image
                  src="/logo.webp"
                  alt={SITE_INFO.name}
                  width={48}
                  height={48}
                  priority
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-heading text-sm leading-tight font-semibold tracking-tight text-white sm:text-[15px]">
                  Siddhartha
                </span>
                <span className="text-[11px] font-medium tracking-[0.06em] text-white/80 uppercase">
                  Architect &amp; Consultant
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav
              className="hidden items-center gap-9 text-sm font-medium md:flex"
              aria-label="Primary navigation"
            >
              {navigation.map((item) => {
                const isActive = pathname === item.href;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`relative py-1 transition-colors duration-200 ${
                      isActive ? 'font-semibold text-white' : 'text-white/85 hover:text-white'
                    }`}
                  >
                    {item.label}
                    {isActive ? (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-white"
                      />
                    ) : null}
                  </Link>
                );
              })}
            </nav>

            {/* Desktop Actions */}
            <div className="hidden items-center gap-5 md:flex">
              <a
                href={SITE_INFO.phoneHref}
                className="text-xs font-semibold tracking-wide text-white/90 transition-colors hover:text-white lg:text-sm"
              >
                {SITE_INFO.phone}
              </a>
              <a
                href={SITE_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center justify-center rounded-full bg-accent px-5 py-2.5 text-[13px] font-semibold tracking-wide text-white transition-colors duration-200 hover:bg-accent-hover"
              >
                WhatsApp Us
              </a>
            </div>

            {/* Mobile Hamburger on Hero */}
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-label="Open navigation menu"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-white/15 text-white transition-colors hover:bg-white/25 md:hidden"
            >
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>
          </div>
        </header>
      ) : null}

      {/* Floating Right-Side Morphing Circle -> Vertical Pill (Hamburger + Move-to-Top) */}
      <div
        onMouseEnter={openMenu}
        onMouseLeave={scheduleCloseMenu}
        className={`fixed top-5 right-5 z-50 transition-all duration-300 ease-out sm:top-6 sm:right-8 ${
          showFloatingCircle
            ? 'translate-x-0 opacity-100 pointer-events-auto'
            : 'translate-x-10 opacity-0 pointer-events-none'
        }`}
      >
        <div
          className={`group flex w-12 flex-col items-center overflow-hidden rounded-full border border-border bg-white shadow-[0_8px_28px_rgba(33,56,78,0.16)] transition-all duration-300 ease-out hover:border-accent ${
            showTopTrigger ? 'h-12 hover:h-24' : 'h-12'
          }`}
        >
          {/* Top 48px: Hamburger / Close Button */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center text-ink transition-colors hover:text-accent"
          >
            {menuOpen ? (
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <path strokeLinecap="round" d="m6 6 12 12M18 6 6 18" />
              </svg>
            ) : (
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>

          {/* Bottom 48px: Move-to-Top Arrow (revealed as pill stretches down on hover) */}
          {showTopTrigger ? (
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll to top"
              title="Back to top"
              className="flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center text-ink opacity-0 transition-all duration-300 ease-out group-hover:opacity-100 hover:text-accent"
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 19V5" />
                <path d="m5 12 7-7 7 7" />
              </svg>
            </button>
          ) : null}
        </div>
      </div>

      {/* Hover / Slide-in Menu Bar positioned cleanly beside the pill */}
      <aside
        onMouseEnter={openMenu}
        onMouseLeave={scheduleCloseMenu}
        aria-label="Hover navigation menu"
        className={`fixed top-18 right-5 z-50 flex w-[min(320px,calc(100vw-2.5rem))] flex-col justify-between rounded-2xl border border-border bg-white p-6 shadow-[0_24px_60px_rgba(33,56,78,0.22)] transition-all duration-300 ease-out sm:top-6 sm:right-24 ${
          menuOpen
            ? 'translate-x-0 opacity-100 pointer-events-auto'
            : 'translate-x-4 opacity-0 pointer-events-none'
        }`}
      >
        <div>
          <div className="flex items-center justify-between border-b border-border pb-4">
            <Link
              href="/"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-2.5"
            >
              <Image
                src="/logo.webp"
                alt={SITE_INFO.name}
                width={40}
                height={40}
                className="h-9 w-9 object-contain"
              />
              <div className="flex flex-col">
                <span className="font-heading text-sm font-semibold text-ink">
                  Siddhartha
                </span>
                <span className="text-[10px] font-medium tracking-[0.06em] text-muted uppercase">
                  Architect &amp; Consultant
                </span>
              </div>
            </Link>
          </div>

          <nav aria-label="Menu navigation" className="mt-4 flex flex-col gap-1.5">
            {navigation.map((item) => {
              const isActive =
                item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-surface font-semibold text-accent'
                      : 'text-ink hover:bg-surface hover:text-accent'
                  }`}
                >
                  <span>{item.label}</span>
                  <span aria-hidden="true" className="text-xs opacity-60">
                    →
                  </span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="mt-6 flex flex-col gap-2.5 border-t border-border pt-5">
          <a
            href={SITE_INFO.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
          >
            Chat on WhatsApp
            <span aria-hidden="true">→</span>
          </a>

          <a
            href={SITE_INFO.phoneHref}
            onClick={() => setMenuOpen(false)}
            className="inline-flex min-h-11 items-center justify-center rounded-full border border-border bg-white px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-surface"
          >
            Call {SITE_INFO.phone}
          </a>
        </div>
      </aside>
    </>
  );
}
