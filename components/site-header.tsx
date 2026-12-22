import Image from "next/image";
import Link from "next/link";

const navigation = [
  { label: "About us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 h-16 border-b border-stone bg-white/95 backdrop-blur-xl sm:h-[76px]">
      <div className="relative mx-auto flex h-full w-full max-w-[1180px] items-center justify-between gap-3 px-4 sm:px-6">
        {/* Logo */}
        <Link
          href="/"
          aria-label="Siddhartha Consultant and Architect home"
          className="flex shrink-0 items-center gap-2"
        >
          <Image
            src="/logo.webp"
            alt="Siddhartha Consultant and Architect"
            width={64}
            height={64}
            priority
            className="h-12 w-12 object-contain sm:h-[54px] sm:w-[54px]"
          />
          <span className="max-w-[175px] text-sm leading-tight font-bold text-ink sm:max-w-[220px] sm:text-base">
            Siddhartha Consultant and Architect
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav
          className="hidden items-center gap-7 text-sm font-medium text-ink md:flex"
          aria-label="Primary navigation"
        >
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="transition-colors duration-200 hover:text-accent"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTA */}
        <a
          href="tel:+9779847475983"
          className="hidden shrink-0 items-center justify-center bg-ink px-5 py-3 text-[13px] font-bold text-white transition-colors duration-200 hover:bg-accent sm:inline-flex"
        >
          Talk to Our Team
        </a>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 md:hidden">
          {/* Mobile Menu */}
          <details className="group relative">
            <summary
              aria-label="Toggle navigation menu"
              className="flex h-10 w-10 cursor-pointer list-none items-center justify-center border border-stone text-ink transition-colors hover:bg-cream [&::-webkit-details-marker]:hidden"
            >
              {/* Hamburger */}
              <svg
                className="h-5 w-5 group-open:hidden"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
              </svg>

              {/* Close */}
              <svg
                className="hidden h-5 w-5 group-open:block"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <path strokeLinecap="round" d="m6 6 12 12M18 6 6 18" />
              </svg>
            </summary>

            <nav
              aria-label="Mobile navigation"
              className="absolute right-0 top-[calc(100%+16px)] w-[min(290px,calc(100vw-32px))] border border-stone bg-white p-3 shadow-xl"
            >
              <div className="flex flex-col">
                {navigation.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="px-4 py-3 text-sm font-medium text-ink transition-colors hover:bg-cream hover:text-accent"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>

              <div className="mt-2 border-t border-stone pt-3">
                <a
                  href="tel:+9779847475983"
                  className="flex w-full items-center justify-center bg-ink px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-accent"
                >
                  Talk to Our Team
                </a>
              </div>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
