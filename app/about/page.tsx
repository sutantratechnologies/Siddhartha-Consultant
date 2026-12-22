import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

const values = [
  {
    title: "Engineering judgement",
    description:
      "We apply practical technical judgement to every site condition and project requirement.",
  },
  {
    title: "Clear counsel",
    description:
      "We explain decisions clearly and keep communication direct and considered.",
  },
  {
    title: "Long-term thinking",
    description:
      "We design and plan for durable performance, buildability and lasting value.",
  },
];

export default function AboutPage() {
  return (
    <>
      <SiteHeader />

      <main>
        {/* Hero */}
        <section className="border-b border-stone bg-cream px-4 py-10 sm:px-6 sm:py-14 md:py-16">
          <div className="mx-auto w-full max-w-[1180px]">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.12em] text-accent">
              About Siddhartha
            </p>

            <h1 className="mb-4 mt-3 max-w-[850px] text-[32px] leading-[1.2] font-bold tracking-[-0.02em] sm:text-[38px] md:text-[42px]">
              Civil engineering grounded in practical experience
            </h1>

            <p className="max-w-[650px] text-base leading-7 text-muted sm:text-[17px] sm:leading-8">
              We combine local knowledge with the technical perspective of an
              architecture and construction practice.
            </p>
          </div>
        </section>

        {/* Our approach */}
        <section className="mx-auto w-[calc(100%-2rem)] max-w-[1180px] py-10 sm:w-[calc(100%-3rem)] sm:py-14 md:py-16">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.12em] text-accent">
            Our approach
          </p>

          <h2 className="max-w-[750px] text-[28px] leading-[1.25] font-bold tracking-[-0.02em] sm:text-[34px]">
            Strong projects start with clear information
          </h2>

          <p className="mt-5 max-w-[750px] text-base leading-7 text-muted sm:text-lg sm:leading-8">
            Based in Butwal with work across Kathmandu and Nepal, Siddhartha
            Consultant and Architect helps clients plan, design and deliver structures with
            patience and practical care.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {values.map((value) => (
              <article
                key={value.title}
                className="rounded-lg border border-stone bg-cream p-5 sm:p-6"
              >
                <h3 className="mb-3 mt-0 text-[17px] leading-6 font-bold text-ink">
                  {value.title}
                </h3>

                <p className="m-0 text-[15px] leading-7 text-muted">
                  {value.description}
                </p>
              </article>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
