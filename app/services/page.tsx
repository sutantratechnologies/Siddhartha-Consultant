import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
const services = [
  [
    "Civil engineering",
    "Structural planning, engineering analysis and practical solutions for residential and commercial projects.",
  ],
  [
    "Architectural design",
    "Functional layouts and considered architectural design tailored to your site and requirements.",
  ],
  [
    "Construction supervision",
    "On-site coordination and quality-focused supervision from work commencement to completion.",
  ],
  [
    "Project consultation",
    "Clear technical advice covering feasibility, scope, costing and project next steps.",
  ],
  [
    "Renovation & retrofit",
    "Assessment and engineering support for strengthening or improving existing structures.",
  ],
];
export default function ServicesPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="border-b border-stone bg-cream px-4 py-10 sm:px-6 sm:py-14 md:py-16">
          <div className="mx-auto w-full max-w-[1180px]">
            <p className="mb-3 text-xs font-bold tracking-[0.12em] text-accent uppercase">What we do</p>
            <h1 className="mb-4 mt-3 max-w-[850px] text-[32px] leading-[1.2] font-bold tracking-[-0.02em] sm:text-[38px] md:text-[42px]">
              Engineering expertise for every stage
            </h1>
            <p className="max-w-[650px] text-base leading-7 text-muted sm:text-[17px] sm:leading-8">
              Practical civil engineering, architecture and construction
              consultancy from Nepal.
            </p>
          </div>
        </section>
        <section className="mx-auto w-[calc(100%-2rem)] max-w-[1180px] py-10 sm:w-[calc(100%-3rem)] sm:py-14 md:py-16">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:gap-5">
            {services.map(([title, copy], i) => (
              <article className="rounded-lg border border-stone bg-white p-5 sm:p-6" key={title}>
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-cream text-sm font-bold text-accent">
                  0{i + 1}
                </span>
                <h2 className="mb-3 mt-5 text-[21px] leading-[1.25] font-bold text-ink">{title}</h2>
                <p className="m-0 text-[15px] leading-7 text-muted sm:text-base">{copy}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
