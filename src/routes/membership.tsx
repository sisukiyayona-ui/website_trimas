import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ContactSection } from "@/components/site/ContactSection";
import { ChevronLeft, ChevronRight } from "lucide-react";

import cert1 from "@/assets/cert-1.jpg";
import cert2 from "@/assets/cert-2.jpg";
import cert3 from "@/assets/cert-3.jpg";

export const Route = createFileRoute("/membership")({
  head: () => ({
    meta: [
      { title: "Membership & Certifications — PT Trimas Sarana Garment Industry" },
      {
        name: "description",
        content:
          "PT Trimas holds international quality and social compliance certifications, ensuring audited working conditions, fair wages and workplace safety.",
      },
      { property: "og:title", content: "Trimas Memberships & Certificates" },
      {
        property: "og:description",
        content: "Social compliance and quality standard certifications held by PT Trimas.",
      },
    ],
  }),
  component: Membership,
});

const certificates = [cert1, cert2, cert3];

function Membership() {
  const [slide, setSlide] = useState(0);

  const handlePrev = () => setSlide((s) => (s - 1 + certificates.length) % certificates.length);
  const handleNext = () => setSlide((s) => (s + 1) % certificates.length);

  return (
    <div className="overflow-x-hidden bg-white">
      {/* Figma Line 23: full-width divider 2px #D9D9D9 with shadow */}
      <div className="w-full h-0 border-t-2 border-[#D9D9D9] shadow-[0px_1px_4px_rgba(0,0,0,0.25)]" />

      {/* Page Header */}
      <div className="flex flex-col items-center pt-12 pb-8">
        {/* Title: Figma "Membership" — Times New Roman 48px, #0A2D5F, centered, w:262px */}
        <h1 className="font-display font-normal text-[48px] leading-[55px] text-[#0A2D5F] text-center">
          Membership
        </h1>

        {/* Line 16: 274px gold underline */}
        <div className="w-[274px] h-0 border-t border-[#FFAC00] mt-3" />
      </div>

      {/* Certificate Carousel (Figma image 5: 412px × 563px, drop-shadow, flanked by 73×72 circle arrows) */}
      <div className="relative flex items-center justify-center pb-12">
        {/* Arrow left-circle (Figma: left:122px, top:532px, 73×72px, drop-shadow) */}
        <button
          onClick={handlePrev}
          className="flex items-center justify-center w-[73px] h-[72px] rounded-full border-[1.6px] border-[#0A2D5F] bg-white filter drop-shadow-[0px_8px_4px_rgba(0,0,0,0.5)] transition-all hover:border-[#FFAC00] hover:text-[#FFAC00] text-[#0A2D5F] cursor-pointer active:scale-95 shrink-0 mr-[60px]"
          aria-label="Previous Certificate"
        >
          <ChevronLeft className="h-8 w-8" />
        </button>

        {/* Certificate image frame (Figma image 5: 412px × 563px) */}
        <div
          className="relative overflow-hidden bg-white shrink-0"
          style={{
            width: "412px",
            height: "563px",
            filter: "drop-shadow(0px 4px 4px rgba(0,0,0,0.25))",
          }}
        >
          {certificates.map((c, i) => (
            <img
              key={c}
              src={c}
              alt={`PT Trimas certificate ${i + 1}`}
              className={`absolute inset-0 w-full h-full object-contain transition-all duration-500 ease-in-out ${
                i === slide
                  ? "opacity-100 translate-x-0"
                  : i < slide
                  ? "opacity-0 -translate-x-full"
                  : "opacity-0 translate-x-full"
              }`}
            />
          ))}

          {/* Dot indicators */}
          <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 z-10">
            {certificates.map((_, i) => (
              <button
                key={i}
                onClick={() => setSlide(i)}
                className={`w-2 h-2 rounded-full transition-all cursor-pointer ${
                  i === slide ? "bg-[#FFAC00] scale-125" : "bg-[#0A2D5F]/30 hover:bg-[#0A2D5F]/60"
                }`}
                aria-label={`Go to certificate ${i + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Arrow right-circle (Figma: left:1247px, top:532px, 73×72px, drop-shadow) */}
        <button
          onClick={handleNext}
          className="flex items-center justify-center w-[73px] h-[72px] rounded-full border-[1.6px] border-[#0A2D5F] bg-white filter drop-shadow-[0px_8px_4px_rgba(0,0,0,0.5)] transition-all hover:border-[#FFAC00] hover:text-[#FFAC00] text-[#0A2D5F] cursor-pointer active:scale-95 shrink-0 ml-[60px]"
          aria-label="Next Certificate"
        >
          <ChevronRight className="h-8 w-8" />
        </button>
      </div>

      {/* Social Compliance Banner
          Figma Rectangle 65: 1196px × 159px, bg rgba(10,45,95,0.1)
          Line 21 & 22: 4px gold vertical bars on left and right edges (rotated 90°)
      */}
      <div className="mx-auto max-w-[1196px] pb-20">
        <div
          className="relative flex flex-col items-center justify-center text-center"
          style={{
            width: "100%",
            minHeight: "159px",
            background: "rgba(10, 45, 95, 0.1)",
            paddingLeft: "40px",
            paddingRight: "40px",
            paddingTop: "20px",
            paddingBottom: "20px",
          }}
        >
          {/* Line 21: left vertical gold bar — Figma: 159px height (rotated 90°), 4px border, left:123px */}
          <div
            className="absolute left-0 top-0 h-full w-[4px] bg-[#FFAC00]"
            aria-hidden="true"
          />

          {/* Line 22: right vertical gold bar — Figma: 159px height (rotated 90°), 4px border, left:1318px */}
          <div
            className="absolute right-0 top-0 h-full w-[4px] bg-[#FFAC00]"
            aria-hidden="true"
          />

          {/* "Social Compliance": Times New Roman 40px, #0A2D5F, centered */}
          <h2 className="font-display font-normal text-[40px] leading-[46px] text-[#0A2D5F] text-center">
            Social Compliance
          </h2>

          {/* Description: Poppins 400, 18px, black, centered, max-w:731px */}
          <p className="font-sans font-normal text-[18px] leading-[27px] text-black text-center mt-4 max-w-[731px]">
            Audited working conditions, fair wages and workplace safety programmes.
          </p>
        </div>
      </div>

      {/* Contact Section */}
      <ContactSection />
    </div>
  );
}
