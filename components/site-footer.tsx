import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="bg-[#052e5b] py-10 text-[15px] text-[#dceafa] sm:py-12">
      <div className="mx-auto grid w-[calc(100%-2rem)] max-w-[1180px] grid-cols-1 gap-8 sm:w-[calc(100%-3rem)] md:grid-cols-[1.4fr_1fr] md:items-start md:gap-12">
        <div className="max-w-md">
          <p className="m-0 text-base font-bold text-white">
            Siddhartha Consultant and Architect
          </p>
          <p className="mt-2 mb-0 leading-7">
            Butwal, Nepal
            <br />
            <a className="hover:text-white" href="tel:+9779847475983">
              +977 984-7475983
            </a>
          </p>
        </div>

        <div>
          <p className="mb-3 font-bold text-white">Quick links</p>
          <nav className="grid grid-cols-2 gap-x-5 gap-y-3 md:grid-cols-4" aria-label="Footer navigation">
            <Link className="hover:text-white" href="/about">About</Link>
            <Link className="hover:text-white" href="/services">Services</Link>
            <Link className="hover:text-white" href="/contact">Contact</Link>
          <a
            className="hover:text-white"
            href="https://wa.me/9779847475983"
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp
          </a>
          </nav>
        </div>

        <p className="border-t border-white/20 pt-5 text-sm md:col-span-2">
          © {new Date().getFullYear()} Siddhartha Consultant and Architect
        </p>
      </div>
    </footer>
  );
}
