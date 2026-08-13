import { useState } from "react";
import { Mail, MapPin, Phone, Printer } from "lucide-react";

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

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
          {submitted ? (
            <div className="bg-white/10 border border-[#FFAC00]/30 rounded p-6 text-center text-[#FFAC00] animate-in fade-in duration-500">
              <h3 className="font-display text-2xl mb-2">Thank You!</h3>
              <p className="text-xs text-white/80">
                Your enquiry has been sent. We will get back to you shortly.
              </p>
            </div>
          ) : (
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
          )}
        </div>
      </div>
    </section>
  );
}
