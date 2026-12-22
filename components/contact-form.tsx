"use client";

import { FormEvent, useState } from "react";

export function ContactForm() {
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = "Project enquiry";
    const body = `Name: ${form.get("name")}\nPhone: ${form.get("phone")}\nEmail: ${form.get("email")}\n\n${form.get("message")}`;
    window.location.href = `mailto:siddharthaconsultant@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }
  return (
    <form
      className="flex flex-col gap-5 rounded-lg border border-stone bg-cream p-5 sm:p-7"
      onSubmit={submit}
    >
      <p className="m-0 text-[20px] font-bold text-ink">Send an enquiry</p>

      <label className="flex flex-col gap-2 text-sm font-bold text-ink">
        Name
        <input
          className="min-h-12 w-full rounded-md border border-[#b9c8d6] bg-white px-4 py-3 text-base text-ink"
          required
          name="name"
          autoComplete="name"
        />
      </label>
      <label className="flex flex-col gap-2 text-sm font-bold text-ink">
        Phone
        <input
          className="min-h-12 w-full rounded-md border border-[#b9c8d6] bg-white px-4 py-3 text-base text-ink"
          required
          name="phone"
          type="tel"
          autoComplete="tel"
        />
      </label>
      <label className="flex flex-col gap-2 text-sm font-bold text-ink">
        Email
        <input
          className="min-h-12 w-full rounded-md border border-[#b9c8d6] bg-white px-4 py-3 text-base text-ink"
          required
          name="email"
          type="email"
          autoComplete="email"
        />
      </label>
      <label className="flex flex-col gap-2 text-sm font-bold text-ink">
        How can we help?
        <textarea
          className="min-h-32 w-full resize-y rounded-md border border-[#b9c8d6] bg-white px-4 py-3 text-base leading-7 text-ink"
          required
          name="message"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="Tell us about your project."
        />
      </label>
      <button
        className="inline-flex min-h-12 cursor-pointer items-center justify-center rounded-md border-0 bg-ink px-5 py-3 text-base font-bold text-white transition-colors hover:bg-accent"
        type="submit"
      >
        Send enquiry
      </button>
      {sent && (
        <p className="m-0 text-[13px] leading-[1.5] text-accent">
          Your email app is opening with your enquiry. Send the prepared message
          to reach us.
        </p>
      )}
    </form>
  );
}
