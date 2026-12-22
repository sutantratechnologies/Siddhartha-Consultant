const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '9779847475983';

const MESSAGE =
  'Hello Siddhartha Consultant and Architect, I am interested in your engineering services. Could you please assist me?';

export default function WhatsAppFloatingButton() {
  const phone = WHATSAPP_NUMBER.replace(/\D/g, '');

  if (!phone) return null;

  const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(MESSAGE)}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Siddhartha Consultant and Architect on WhatsApp"
      className="fixed right-6 bottom-6 z-[9999] inline-flex items-center justify-center gap-3 rounded-full border border-[#e5e5e5] bg-white py-[10px] pr-5 pl-[10px] text-base font-semibold whitespace-nowrap text-[#171717] shadow-[0_4px_18px_rgb(0_0_0_/_10%)] transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgb(0_0_0_/_15%)] focus-visible:outline-3 focus-visible:outline-[#25d366] focus-visible:outline-offset-4 max-[640px]:right-4 max-[640px]:bottom-[calc(1rem+env(safe-area-inset-bottom))] max-[640px]:gap-2 max-[640px]:py-[7px] max-[640px]:pr-[15px] max-[640px]:pl-[7px] max-[640px]:text-sm motion-reduce:transition-none"
    >
      <svg
        viewBox="0 0 32 32"
        className="h-11 w-11 shrink-0 rounded-full bg-[#25d366] p-[5px] text-white max-[640px]:h-10 max-[640px]:w-10"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M16.04 2.67A13.3 13.3 0 0 0 4.6 22.75L2.67 29.33l6.74-1.9A13.32 13.32 0 1 0 16.04 2.67Zm0 24.2c-2.04 0-4.03-.55-5.77-1.6l-.41-.24-4 1.12 1.08-3.9-.27-.42a10.88 10.88 0 1 1 9.37 5.04Zm5.98-8.15c-.33-.16-1.95-.96-2.25-1.07-.3-.11-.52-.16-.74.16-.22.33-.85 1.07-1.04 1.29-.19.22-.38.25-.71.08-.33-.16-1.39-.51-2.65-1.63-.98-.87-1.64-1.95-1.83-2.28-.19-.33-.02-.5.14-.66.15-.15.33-.38.49-.57.16-.19.22-.33.33-.55.11-.22.05-.41-.03-.57-.08-.16-.74-1.78-1.01-2.44-.27-.64-.54-.55-.74-.56h-.63c-.22 0-.57.08-.87.41-.3.33-1.14 1.12-1.14 2.74 0 1.62 1.17 3.18 1.33 3.4.16.22 2.31 3.53 5.6 4.95.78.34 1.39.54 1.87.69.79.25 1.51.21 2.08.13.64-.1 1.95-.8 2.23-1.57.27-.77.27-1.43.19-1.57-.08-.14-.3-.22-.63-.38Z" />
      </svg>
      <span>Chat on WhatsApp</span>
    </a>
  );
}
