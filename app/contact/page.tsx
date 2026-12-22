import { Suspense } from "react";

import { ContactForm } from "@/components/contact-form";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

const contactDetails = [
  {
    label: "Phone",
    value: "+977 984-7475983",
    href: "tel:+9779847475983",
  },
  {
    label: "Email",
    value: "siddharthaconsultant@gmail.com",
    href: "mailto:siddharthaconsultant@gmail.com",
  },
  {
    label: "Office",
    value: "Butwal, Nepal",
  },
];

export default function ContactPage() {
  return (
    <>
      <SiteHeader />

      <main className="w-full overflow-x-clip">
        {/* Hero Section */}
        <section className="border-b border-stone bg-cream px-4 py-10 sm:px-6 sm:py-14 md:py-16">
          <div className="mx-auto w-full max-w-[1180px]">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.12em] text-accent">
              Contact
            </p>

            <h1 className="mb-4 mt-3 max-w-[850px] text-[32px] leading-[1.2] font-bold tracking-[-0.02em] sm:text-[38px] md:text-[42px]">
              Let’s discuss your project
            </h1>

            <p className="max-w-[650px] text-base leading-7 text-muted sm:text-[17px] sm:leading-8">
              Call, WhatsApp or send us an enquiry. We’ll be glad to hear about
              your plans.
            </p>
          </div>
        </section>

        {/* Contact Content */}
        <section className="mx-auto grid w-full max-w-[1180px] grid-cols-1 gap-10 px-4 py-10 sm:px-6 sm:py-14 md:grid-cols-[0.75fr_1fr] md:gap-12 md:py-16 lg:gap-16">
          {/* Contact Information */}
          <div className="min-w-0">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.12em] text-accent">
              Get in touch
            </p>

            <h2 className="text-[28px] leading-[1.25] font-bold tracking-[-0.02em] sm:text-[34px]">
              Talk to our team
            </h2>

            <div className="mt-7 flex flex-col gap-5 sm:mt-8">
              {contactDetails.map((detail) => (
                <div
                  key={detail.label}
                  className="flex min-w-0 flex-col gap-1.5"
                >
                  <span className="text-xs font-bold uppercase tracking-[0.08em] text-ink">
                    {detail.label}
                  </span>

                  {detail.href ? (
                    <a
                      href={detail.href}
                      className="w-fit max-w-full break-words text-base leading-7 font-semibold text-ink transition-colors hover:text-accent"
                    >
                      {detail.value}
                    </a>
                  ) : (
                    <span className="text-base leading-7 font-semibold text-ink">
                      {detail.value}
                    </span>
                  )}
                </div>
              ))}

              <a
                href="https://wa.me/9779847475983"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex min-h-12 w-full items-center justify-center rounded-md bg-[#25d366] px-5 py-3 text-base font-bold text-white transition-colors hover:bg-[#1da955] sm:w-fit"
              >
                Message us on WhatsApp
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="min-w-0 w-full">
            <Suspense
              fallback={
                <div className="rounded-xl bg-cream p-6 text-sm text-muted sm:p-8">
                  Loading enquiry form…
                </div>
              }
            >
              <ContactForm />
            </Suspense>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
