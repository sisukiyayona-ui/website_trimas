import { useState } from "react";
import { CheckCircle2, Mail, MapPin, Phone, Printer, X } from "lucide-react";

export function ContactSection() {
  const [toastVisible, setToastVisible] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    e.currentTarget.reset();
    setToastVisible(true);
    setTimeout(() => setToastVisible(false), 5000);
  };

  const closeToast = () => setToastVisible(false);

  return (
    <section className="bg-[#0A2D5F] text-white py-16 px-6 relative overflow-hidden">
      <div className="mx-auto max-w-[1222px] grid gap-[198px] grid-cols-1 md:grid-cols-[265px_1fr] items-start">
        {/* Left Column: Contact Details (Matches Figma Specs) */}
        <div className="space-y-[45px]">
          <div>
            <h2 className="font-display text-[48px] leading-[55px] text-white tracking-normal font-normal">
              Contact Us
            </h2>
            {/* Figma Line 26 */}
            <div className="w-[252px] h-0 border-t border-[#FFAC00] mt-[8px]" />
          </div>

          <ul className="space-y-[20px] text-white">
            <li className="flex gap-[16px] items-start">
              {/* Figma location icon background */}
              <div className="bg-[#FFAC00] p-1.5 rounded-sm shrink-0 mt-0.5">
                <MapPin className="h-5 w-5 text-[#0A2D5F]" />
              </div>
              <span className="font-sans font-medium text-[14px] leading-[21px]">
                Jl. Raya Kopo KM 7 No. 82, Margahayu Selatan, Kecamatan Margahayu,
                <br />
                Kabupaten Bandung, Jawa Barat 40218, Indonesia
              </span>
            </li>
            <li className="flex gap-[16px] items-center">
              <div className="bg-[#FFAC00] p-1.5 rounded-sm shrink-0">
                <Phone className="h-5 w-5 text-[#0A2D5F]" />
              </div>
              <a
                href="tel:+62225400488"
                className="font-sans font-medium text-[14px] leading-[21px] hover:text-[#FFAC00] transition-colors"
              >
                +62 22 540 0488
              </a>
            </li>
            <li className="flex gap-[16px] items-center">
              <div className="bg-[#FFAC00] p-1.5 rounded-sm shrink-0">
                <Printer className="h-5 w-5 text-[#0A2D5F]" />
              </div>
              <span className="font-sans font-medium text-[14px] leading-[21px] font-mono">
                +62 22 540 7505
              </span>
            </li>
            <li className="flex gap-[16px] items-center">
              <div className="bg-[#FFAC00] p-1.5 rounded-sm shrink-0">
                <Mail className="h-5 w-5 text-[#0A2D5F]" />
              </div>
              <a
                href="mailto:trimaskp@trisula.co.id"
                className="font-sans font-medium text-[14px] leading-[21px] hover:text-[#FFAC00] transition-colors underline"
              >
                trimaskp@trisula.co.id
              </a>
            </li>
          </ul>
        </div>

        {/* Right Column: Contact Form (Matches Figma Specs Heights & Widths) */}
        <div className="w-full max-w-[772px]">
          <form onSubmit={handleSubmit} className="space-y-[16px]">
            <div>
              <label
                htmlFor="figma-name"
                className="block font-sans font-medium text-[16px] leading-[24px] text-white mb-1"
              >
                Name
              </label>
              <input
                id="figma-name"
                type="text"
                required
                className="w-full h-[35px] bg-[#D9D9D9] text-[#0A2D5F] px-3 py-1 text-sm outline-none focus:ring-1 focus:ring-[#FFAC00] transition-all rounded-[2px]"
              />
            </div>

            <div>
              <label
                htmlFor="figma-email"
                className="block font-sans font-medium text-[16px] leading-[24px] text-white mb-1"
              >
                Email
              </label>
              <input
                id="figma-email"
                type="email"
                required
                className="w-full h-[39px] bg-[#D9D9D9] text-[#0A2D5F] px-3 py-1 text-sm outline-none focus:ring-1 focus:ring-[#FFAC00] transition-all rounded-[2px]"
              />
            </div>

            <div>
              <label
                htmlFor="figma-message"
                className="block font-sans font-medium text-[16px] leading-[24px] text-white mb-1"
              >
                Message
              </label>
              <textarea
                id="figma-message"
                required
                rows={2}
                className="w-full h-[65px] bg-[#D9D9D9] text-[#0A2D5F] px-3 py-1.5 text-sm outline-none focus:ring-1 focus:ring-[#FFAC00] transition-all rounded-[2px] resize-none"
              />
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="submit"
                className="w-[238px] h-[42px] bg-[#FFAC00] hover:bg-[#e09700] active:scale-95 text-[#0A2D5F] font-sans font-medium text-[16px] leading-[24px] rounded-[6px] shadow transition-all cursor-pointer flex items-center justify-center"
              >
                Send Enquiry
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Success toast — fixed top-right (shadcn-style) */}
      {toastVisible && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-6 right-6 z-[100] flex items-start gap-3 rounded-lg border border-[#FFAC00]/40 bg-[#0A2D5F] px-4 py-3 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.5)] animate-in slide-in-from-top-4 fade-in duration-300"
        >
          <CheckCircle2 className="h-5 w-5 shrink-0 text-[#FFAC00] mt-0.5" />
          <div className="pr-4">
            <p className="font-sans font-semibold text-[14px] text-white leading-[20px]">
              Enquiry Sent!
            </p>
            <p className="font-sans font-normal text-[12px] text-white/70 leading-[18px]">
              Your message has been sent successfully.
            </p>
          </div>
          <button
            onClick={closeToast}
            aria-label="Dismiss notification"
            className="absolute top-2 right-2 text-white/50 hover:text-white transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}
    </section>
  );
}
