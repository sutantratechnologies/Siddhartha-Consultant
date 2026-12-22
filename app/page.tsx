import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

const containerClass = "mx-auto w-full max-w-[1180px] px-4 sm:px-6";

const sectionSpacing = "py-14 sm:py-16 lg:py-[88px]";

export default function Home() {
  return (
    <>
      <SiteHeader />

      <main>
        {/* Hero */}
        <section className="relative isolate grid min-h-[620px] place-items-center overflow-hidden text-white sm:min-h-[640px] lg:min-h-[680px]">
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-20 bg-[url('https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=2200&q=90')] bg-cover bg-center"
          />

          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-linear-to-r from-[#042b52]/90 via-[#042b52]/70 to-[#042b52]/35"
          />

          <div className={`${containerClass} py-16 sm:py-20 lg:py-24`}>
            <div className="max-w-3xl">
              <p className="mb-3 text-[11px] font-bold tracking-[0.15em] text-[#dceafa] uppercase sm:text-xs">
                Civil engineering · Kathmandu · Butwal
              </p>

              <h1 className="mb-5 max-w-[720px] text-[clamp(2.5rem,7vw,4.75rem)] leading-[1.08] font-bold tracking-[-0.025em]">
                Building strong foundations for the future.
              </h1>

              <p className="max-w-[580px] text-base leading-relaxed text-[#f3f1eb] sm:text-lg">
                Practical engineering, architectural planning and construction
                support for residential and commercial projects across Nepal.
              </p>

              <Link
                className="mt-8 inline-flex min-h-12 items-center justify-center bg-white px-6 py-3 text-sm font-bold text-ink transition-colors hover:bg-accent hover:text-white"
                href="/contact"
              >
                Discuss your project
              </Link>
            </div>
          </div>
        </section>

        {/* Introduction */}
        <section className={`${containerClass} py-10 sm:py-12 lg:py-14`}>
          <div className="grid grid-cols-1 gap-5 sm:gap-7 lg:grid-cols-[0.75fr_1.25fr] lg:items-start lg:gap-14">
            <div>
              <p className="mb-3 text-xs font-bold tracking-[0.12em] text-accent uppercase">
                Built with purpose
              </p>
              <h2 className="m-0 max-w-[520px] text-[28px] leading-[1.25] font-bold tracking-[-0.02em] text-ink sm:text-[34px]">
                Technical expertise and reliable delivery
              </h2>
            </div>

            <div className="lg:border-l lg:border-stone lg:pl-8">
              <p className="m-0 max-w-[650px] text-base leading-7 text-muted sm:text-lg sm:leading-8">
                From initial feasibility and drawings through site execution,
                Siddhartha Consultant and Architect provides clear guidance at every stage.
              </p>
            </div>
          </div>
        </section>

        {/* Services */}
        <section className={`${containerClass} pb-10 sm:pb-12 lg:pb-14`}>
          <div className="border-t border-stone pt-8 sm:pt-9">
            <p className="mb-3 text-xs font-bold tracking-[0.12em] text-accent uppercase">
              Core expertise
            </p>
            <h2 className="mb-6 text-[28px] leading-[1.25] font-bold tracking-[-0.02em] text-ink sm:text-[34px]">
              Support at every stage
            </h2>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
              <article className="rounded-md border border-stone bg-white p-5">
                <h3 className="mb-2 text-[17px] font-bold text-ink">Structural design</h3>
                <p className="m-0 text-[15px] leading-7 text-muted">
                  Safe, efficient structural solutions tailored to your site.
                </p>
              </article>

              <article className="rounded-md border border-stone bg-white p-5">
                <h3 className="mb-2 text-[17px] font-bold text-ink">Project planning</h3>
                <p className="m-0 text-[15px] leading-7 text-muted">
                  Feasibility, estimates, scheduling and construction oversight.
                </p>
              </article>

              <article className="rounded-md border border-stone bg-white p-5">
                <h3 className="mb-2 text-[17px] font-bold text-ink">Architecture</h3>
                <p className="m-0 text-[15px] leading-7 text-muted">
                  Functional planning and considered design for lasting spaces.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="bg-ink py-12 text-white sm:py-16 lg:py-20">
          <div className={containerClass}>
            <div className="max-w-2xl">
              <p className="mb-3 text-xs font-bold tracking-[0.12em] text-[#dceafa] uppercase">
                Start a project
              </p>

              <h2 className="mb-4 text-[32px] leading-[1.2] font-bold tracking-[-0.02em] sm:text-[38px] lg:text-[42px]">
                Have a project in mind?
              </h2>

              <p className="max-w-[560px] text-base leading-7 text-[#dceafa] sm:text-lg sm:leading-8">
                Tell us what you have in mind and our team will help you take
                the next step.
              </p>

              <Link
                className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-md bg-white px-6 py-3 text-base font-bold text-ink transition-colors hover:bg-accent hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:w-auto"
                href="/contact"
              >
                Start a conversation
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
