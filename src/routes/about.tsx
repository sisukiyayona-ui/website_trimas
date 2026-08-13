import { useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { ContactSection } from "@/components/site/ContactSection";
import { ChevronLeft, ChevronRight } from "lucide-react";

import directorImg from "@/assets/ChatGPT Image 15 Jul 2026, 09.36.16 1.png";
import aerialBw from "@/assets/factory-aerial-bw.jpg";
import cert1 from "@/assets/cert-1.jpg";
import cert2 from "@/assets/cert-2.jpg";
import cert3 from "@/assets/cert-3.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — PT Trimas Sarana Garment Industry" },
      {
        name: "description",
        content:
          "PT Trimas is an OEM and ODM garment manufacturer with 30+ years of experience, 1,000+ employees and 90,000 pcs monthly capacity in Bandung, Indonesia.",
      },
      { property: "og:title", content: "About PT Trimas" },
      {
        property: "og:description",
        content: "Company overview, manufacturing strength, vision and certifications.",
      },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: About,
});

const whatWeDo = [
  "OEM Manufacturing",
  "ODM Product Development",
  "Pattern Making",
  "Sampling",
  "Fabric Sourcing",
  "Mass Production",
  "Quality Control",
  "Packaging & Delivery",
];

const strengths = [
  { bold: "1,000+", rest: "Skilled Employees", width: "w-full", bg: "bg-[#FFAC00]", shadow: "shadow-[0px_4px_4px_rgba(0,0,0,0.25),_inset_0px_8px_10px_rgba(0,0,0,0.25)]", isSerifRest: false },
  { bold: "90,000/PCS", rest: "Monthly Production Capacity", width: "w-[94%]", bg: "bg-[#FFBC32]", shadow: "shadow-[0px_6px_4px_rgba(0,0,0,0.25),_inset_0px_4px_10px_rgba(0,0,0,0.25)]", isSerifRest: false },
  { bold: "5", rest: "Production Lines", width: "w-[88%]", bg: "bg-[#FFCA5B]", shadow: "shadow-[0px_4px_4px_rgba(0,0,0,0.25),_inset_0px_4px_10px_rgba(0,0,0,0.25)]", isSerifRest: true },
  { bold: "Strict Quality Control Process", rest: "", width: "w-[82%]", bg: "bg-[#FFD887]", shadow: "shadow-[0px_2px_4px_rgba(0,0,0,0.25),_inset_0px_4px_10px_rgba(0,0,0,0.25)]", isSerifRest: true },
  { bold: "Modern Manufacturing Equipment", rest: "", width: "w-[76%]", bg: "bg-[#FFE6B2]", shadow: "shadow-[inset_0px_4px_10px_rgba(0,0,0,0.25)]", isSerifRest: true },
];

const certificates = [cert1, cert2, cert3];

function About() {
  const [tab, setTab] = useState<"VISION" | "MISSION">("VISION");
  const [slide, setSlide] = useState(0);

  const directorRef = useRef<HTMLDivElement>(null);
  const directorRevealed = useScrollReveal(directorRef, 0.15);

  const overviewRef = useRef<HTMLDivElement>(null);
  const overviewRevealed = useScrollReveal(overviewRef, 0.2);

  const whatWeDoRef = useRef<HTMLDivElement>(null);
  const whatWeDoRevealed = useScrollReveal(whatWeDoRef, 0.2);

  const strengthRef = useRef<HTMLDivElement>(null);
  const strengthRevealed = useScrollReveal(strengthRef, 0.15);

  const visionMissionRef = useRef<HTMLDivElement>(null);
  const visionMissionRevealed = useScrollReveal(visionMissionRef, 0.2);

  const certsRef = useRef<HTMLDivElement>(null);
  const certsRevealed = useScrollReveal(certsRef, 0.15);

  const handlePrevCert = () => {
    setSlide((s) => (s - 1 + certificates.length) % certificates.length);
  };

  const handleNextCert = () => {
    setSlide((s) => (s + 1) % certificates.length);
  };

  return (
    <div className="overflow-x-hidden bg-white">
      {/* Director Hero (Figma w:1440, h:685) */}
      <section
        ref={directorRef}
        className="relative isolate bg-zinc-900 overflow-hidden shadow-[inset_0px_11px_10px_rgba(0,0,0,0.25)] lg:h-[685px]"
      >
        {/* Photo: block first on mobile, full-bleed background on desktop */}
        <img
          src={directorImg}
          alt="President Director of PT Trimas"
          className="h-[300px] w-full object-cover object-top filter brightness-95 lg:absolute lg:inset-0 lg:-z-10 lg:h-full"
        />
        <div className="absolute inset-0 -z-10 hidden bg-gradient-to-r from-black/20 via-transparent to-black/30 lg:block" />

        <div className="relative mx-auto w-full max-w-[1240px] bg-white px-6 py-10 lg:h-[685px] lg:bg-transparent lg:flex lg:justify-end lg:items-center">
          <div className="mx-auto w-full max-w-[433px] lg:mx-0">
            {/* Mobile-only heading: “Message from / The President Director” */}
            <div className="mb-6 lg:hidden">
              <h2 className="font-display text-[30px] leading-[36px] text-[#FFAC00]">
                “Message from
              </h2>
              <h2 className="font-display text-[30px] leading-[36px] text-navy">
                The President Director”
              </h2>
            </div>

            {/* Figma Quote Container layout: gold block at back, navy block at front */}
            <div className="relative lg:w-[433px] lg:h-[603px]">
              {/* Rectangle 27 (Gold box background) */}
              <div className="absolute -left-[10px] -top-[12px] -bottom-[12px] -right-[10px] bg-[#FFAC00] lg:-left-[16px] lg:-top-[19px] lg:right-auto lg:bottom-auto lg:w-[422px] lg:h-[578px]" />

              {/* Rectangle 1 (Navy box front) */}
              <div className="relative lg:absolute lg:inset-0 bg-[#0A2D5F]/80 p-6 md:p-8 flex flex-col justify-center text-white shadow-2xl rounded-sm">
                <blockquote className="font-sans font-normal text-[16px] md:text-[18px] leading-[24px] md:leading-[27px] text-white text-justify space-y-4">
                  <p className="italic">
                    “With over 30 years of experience, Trimas Sarana Garment Industry has become one of
                    the world’s leading manufacturers for apparel brands.
                  </p>
                  <p className="italic">
                    Our spirit of quality, care, and commitment leads us to deliver high quality products
                    for our customers, keeping our environment sustainable, and creating a better life
                    for all.
                  </p>
                  <p className="italic">
                    Start your fashion journey with us and let our product quality takes you higher”
                  </p>
                  <footer className="pt-2 text-[12px] tracking-widest uppercase text-white/70 leading-relaxed font-sans">
                    Message from The President Director
                    <br />
                    <span className="text-[#FFAC00] font-semibold">- Kartono Budiman (Kevin Oen) -</span>
                  </footer>
                </blockquote>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Company Overview (Figma layout: text left, horizontal rotated image right) */}
      <section ref={overviewRef} className="mx-auto max-w-[1240px] px-6 py-20">
        <h2 className="font-display font-bold text-[34px] leading-[39px] text-[#FFAC00] mb-8">
          COMPANY OVERVIEW
        </h2>
        
        <div className="grid gap-[80px] lg:grid-cols-[1fr_500px] items-start">
          <div className="space-y-8 font-sans font-normal text-[18px] leading-[27px] text-[#0A2D5F] text-justify">
            <p>
              PT Trimas is a trusted garment manufacturing company specializing in OEM (Original
              Equipment Manufacturer) and ODM (Original Design Manufacturer) services. We are
              committed to delivering high-quality apparel that meets the diverse needs of
              businesses, brands, and organizations in both domestic and international markets.
            </p>
            <p>
              Supported by experienced professionals, modern production facilities, and a strict
              quality management process, PT TRIMAS
            </p>
          </div>
          
          {/* Horizontal layout for foto trimas 1 */}
          <div className="w-full h-[320px] overflow-hidden rounded shadow-lg border border-border">
            <img
              src={aerialBw}
              alt="Aerial view of PT Trimas factory"
              loading="lazy"
              className="w-full h-full object-cover hover:scale-102 transition-transform duration-700"
            />
          </div>
        </div>

        {/* Text paragraph 3 (full width at the bottom) */}
        <p className="font-sans font-normal text-[18px] leading-[27px] text-[#0A2D5F] text-justify mt-8 max-w-[1240px]">
          provides end-to-end manufacturing solutions—from product development and sampling to mass
          production and final delivery. Our commitment to quality, efficiency, and customer
          satisfaction has enabled us to build long-term partnerships with clients across various
          industries.
        </p>
      </section>

      {/* What We Do (Figma Rectangle 44: w:1255px, h:328px, border 2px #FFAC00, rounded 8px) */}
      <section ref={whatWeDoRef} className="w-full px-4 pb-20">
        <div
          className={`border-2 border-[#FFAC00] rounded-lg p-8 md:p-12 shadow-[10px_10px_20px_rgba(0,0,0,0.25),_inset_0px_4px_10px_rgba(0,0,0,0.25)] bg-white transition-all duration-1000 transform ${
            whatWeDoRevealed ? "opacity-100 scale-100" : "opacity-0 scale-95"
          }`}
        >
          <h2 className="text-center font-display text-[45px] leading-[52px] font-bold text-[#FFAC00] mb-2 justify-center">
            What We Do
          </h2>
          <p className="text-center font-sans font-normal text-[18px] leading-[27px] text-[#0A2D5F] w-full mb-10">
            We provide comprehensive garment manufacturing services, including:
          </p>
          
          <div className="grid gap-[12px] grid-cols-2 sm:grid-cols-4 lg:grid-cols-8">
            {whatWeDo.map((w, index) => (
              <div
                key={w}
                className="bg-[#0A2D5F] border-2 border-[#FFAC00] w-full h-[42px] flex items-center justify-center rounded-[6px] shadow relative overflow-hidden group cursor-pointer transition-all duration-300"
              >
                <div className="absolute inset-0 bg-[#FFAC00] transform scale-x-0 origin-center transition-transform duration-300 ease-out group-hover:scale-x-100 -z-10" />
                <span className="font-sans font-medium text-[12px] leading-[18px] text-white group-hover:text-[#0A2D5F] transition-colors duration-300 block select-none text-center px-1">
                  {w}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Manufacturing Strength (Figma Rectangle 43: w:1255px, h:513px, border 2px #0A2D5F, rounded 8px) */}
      <section ref={strengthRef} className="mx-auto max-w-[1255px] px-4 pb-20">
        <div className="border-2 border-[#0A2D5F] rounded-lg p-8 md:p-12 shadow-[10px_10px_20px_rgba(0,0,0,0.25)] bg-white">
          <h2 className="text-center font-display text-[40px] leading-[46px] font-bold text-[#0A2D5F] mb-10 tracking-wide">
            Our Manufacturing Strength
          </h2>
          
          <div className="space-y-4 max-w-[1211px] mx-auto">
            {strengths.map((s, index) => (
              <div key={s.bold} className="w-full bg-zinc-100 overflow-hidden rounded-[8px]">
                <div
                  className={`${s.bg} ${s.shadow} h-[56.74px] px-6 flex items-center text-[#0A2D5F] transition-all duration-[1200ms] cubic-bezier(0.16, 1, 0.3, 1)`}
                  style={{
                    width: strengthRevealed ? (s.width === "w-full" ? "100%" : s.width.match(/\d+/)?.[0] + "%") : "0%",
                    transitionDelay: `${index * 150}ms`,
                  }}
                >
                  <div className="flex items-center gap-4">
                    <span className="font-display text-[36px] leading-[41px] font-bold">
                      {s.bold}
                    </span>
                    {s.rest && (
                      <span className={`text-[18px] leading-[27px] ${s.isSerifRest ? "font-display font-bold text-[36px]" : "font-sans font-normal"}`}>
                        {s.rest}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision & Mission Tabs (Figma Rectangle 45 active box layout) */}
      <section ref={visionMissionRef} className="mx-auto max-w-[1256px] px-4 pb-20">
        <div className="flex justify-center gap-[60px] border-b border-border pb-4 mb-8">
          <button
            onClick={() => setTab("VISION")}
            className={`pb-2 font-display text-[24px] leading-[28px] font-bold tracking-widest transition-all relative cursor-pointer ${
              tab === "VISION" ? "text-[#FFAC00]" : "text-[#0A2D5F] hover:text-[#FFAC00]"
            }`}
          >
            VISION
            {tab === "VISION" && (
              <span className="absolute bottom-0 inset-x-0 h-0.5 bg-[#0A2D5F] shadow-[4px_4px_4px_rgba(0,0,0,0.5)] animate-scale-x" />
            )}
          </button>

          <button
            onClick={() => setTab("MISSION")}
            className={`pb-2 font-display text-[24px] leading-[28px] font-bold tracking-widest transition-all relative cursor-pointer ${
              tab === "MISSION" ? "text-[#FFAC00]" : "text-[#0A2D5F] hover:text-[#FFAC00]"
            }`}
          >
            MISSION
            {tab === "MISSION" && (
              <span className="absolute bottom-0 inset-x-0 h-0.5 bg-[#FFAC00] animate-scale-x" />
            )}
          </button>
        </div>
        
        {/* Active box: Figma Rectangle 45 w:1256px, h:228px, bg: #0A2D5F, border: 2px #FFAC00, rounded 8px */}
        <div className="relative min-h-[228px]">
          {tab === "VISION" ? (
            <div className="animate-in fade-in slide-in-from-bottom-6 duration-500 rounded-lg border-2 border-[#FFAC00] bg-[#0A2D5F] w-full min-h-[228px] p-8 md:p-12 flex flex-col justify-center text-center shadow-[10px_10px_20px_rgba(0,0,0,0.25)]">
              <h3 className="font-display text-[44px] leading-[51px] font-bold text-[#FFAC00] mb-4">
                VISION
              </h3>
              <p className="mx-auto max-w-[1145px] text-[20px] sm:text-[30px] leading-[30px] sm:leading-[45px] text-white font-sans font-light">
                To become a trusted garment manufacturing partner recognized for quality,
                innovation, and sustainable growth.
              </p>
            </div>
          ) : (
            <div className="animate-in fade-in slide-in-from-bottom-6 duration-500 rounded-lg border-2 border-[#0A2D5F] bg-[#FFAC00] w-full min-h-[228px] p-8 md:p-12 flex flex-col justify-center text-center shadow-[10px_10px_20px_rgba(0,0,0,0.25)]">
              <h3 className="font-display text-[44px] leading-[51px] font-bold text-[#0A2D5F] mb-4">
                MISSION
              </h3>
              <ul className="mx-auto max-w-[1145px] space-y-3 text-sm sm:text-base text-[#0A2D5F] font-medium text-left">
                <li className="flex items-start gap-2.5">
                  <span className="h-2 w-2 rounded-full bg-[#0A2D5F] mt-2 shrink-0" />
                  <span>Deliver garments that meet international quality and conformity expectations.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="h-2 w-2 rounded-full bg-[#0A2D5F] mt-2 shrink-0" />
                  <span>Build long-term partnerships through responsiveness, reliability, and trust.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="h-2 w-2 rounded-full bg-[#0A2D5F] mt-2 shrink-0" />
                  <span>Grow responsibly through investing in skilled people, lean manufacturing, and modern technology.</span>
                </li>
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* Certificates Slider (Figma: flanking arrows, cards 364px x 500px, drop shadow) */}
      <section ref={certsRef} className="mx-auto max-w-7xl px-8 pb-24 relative">
        <h2 className="text-center font-display text-[36px] font-bold text-navy mb-12 tracking-wide">
          Certifications & Quality Standards
        </h2>
        
        {/* Navigation Left Arrow */}
        <button
          onClick={handlePrevCert}
          className="absolute left-0 top-[340px] -translate-y-1/2 flex items-center justify-center h-12 w-12 border border-[#0A2D5F]/35 rounded-full hover:border-[#FFAC00] hover:text-[#FFAC00] text-[#0A2D5F] transition-all cursor-pointer shadow-sm hover:shadow active:scale-95 z-20 bg-white"
          aria-label="Previous Certificate"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>

        {/* Navigation Right Arrow */}
        <button
          onClick={handleNextCert}
          className="absolute right-0 top-[340px] -translate-y-1/2 flex items-center justify-center h-12 w-12 border border-[#0A2D5F]/35 rounded-full hover:border-[#FFAC00] hover:text-[#FFAC00] text-[#0A2D5F] transition-all cursor-pointer shadow-sm hover:shadow active:scale-95 z-20 bg-white"
          aria-label="Next Certificate"
        >
          <ChevronRight className="h-6 w-6" />
        </button>

        <div className="flex gap-[40px] justify-center items-center max-w-[1130px] mx-auto overflow-hidden py-4">
          {certificates.map((c, i) => {
            const isSelected = i === slide;
            return (
              <div
                key={c}
                className={`w-[364px] h-[502px] border p-4 bg-white rounded-sm transition-all duration-500 ease-out transform filter drop-shadow-[0px_4px_4px_rgba(0,0,0,0.25)] shrink-0 ${
                  isSelected
                    ? "border-[#FFAC00] scale-105 z-10 ring-4 ring-[#FFAC00]/10 opacity-100"
                    : "border-border scale-90 z-0 opacity-40 hover:opacity-75"
                }`}
              >
                <img
                  src={c}
                  alt={`PT Trimas certificate ${i + 1}`}
                  loading="lazy"
                  className="w-full h-full object-contain"
                />
              </div>
            );
          })}
        </div>
      </section>

      {/* Contact Form & Info Footer */}
      <ContactSection />
    </div>
  );
}
