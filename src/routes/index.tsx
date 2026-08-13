import { useRef, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { ContactSection } from "@/components/site/ContactSection";

import heroImg from "@/assets/Rectangle 4.png";
import aerialImg from "@/assets/factory-aerial.jpg";
import exteriorImg from "@/assets/BANGUNAN TRIMAS 4.png";
import formalImg from "@/assets/cat-formal.jpg";
import casualImg from "@/assets/cat-casual.jpg";
import sportsImg from "@/assets/cat-sports.jpg";
import uniformImg from "@/assets/cat-uniform.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "PT Trimas — Garment Manufacturing Since 1991" },
      {
        name: "description",
        content:
          "PT Trimas Sarana Garment Industry: OEM & ODM garment manufacturer of formal, casual, sport and uniform apparel for global brands since 1991.",
      },
      { property: "og:title", content: "PT Trimas — Garment Manufacturing Since 1991" },
      {
        property: "og:description",
        content: "Crafting Quality. Creating Excellence. Trusted garment partner since 1991.",
      },
    ],
  }),
  component: Index,
});

const categories = [
  { img: formalImg, name: "FORMAL", note: "Business Apparel" },
  { img: casualImg, name: "CASUAL", note: "Everyday Clothing" },
  { img: sportsImg, name: "SPORTS", note: "Active Apparel" },
  { img: uniformImg, name: "UNIFORM", note: "Workwear Solution" },
];

function Index() {
  const [activeCard, setActiveCard] = useState<number | null>(null);

  const servicesRef = useRef<HTMLDivElement>(null);
  const servicesRevealed = useScrollReveal(servicesRef, 0.15);

  const aboutRef = useRef<HTMLDivElement>(null);
  const aboutRevealed = useScrollReveal(aboutRef, 0.2);

  const statsRef = useRef<HTMLDivElement>(null);
  const statsRevealed = useScrollReveal(statsRef, 0.2);

  const categoriesRef = useRef<HTMLDivElement>(null);
  const categoriesRevealed = useScrollReveal(categoriesRef, 0.15);

  return (
    <div className="overflow-x-hidden bg-white">
      {/* Hero Section (Figma: w:1440, h:631, bg: #0A2D5F with 0.5 opacity overlay) */}
      <section className="relative isolate h-[631px] flex items-center justify-center bg-[#0A2D5F] overflow-hidden">
        <img
          src={heroImg}
          alt="Trimas garment production floor"
          className="absolute inset-0 -z-10 h-full w-full object-cover opacity-60 animate-scale-up"
        />
        {/* Figma Rectangle 4 overlay */}
        <div
          className="absolute inset-0 bg-[#0A2D5F]/50 shadow-[inset_0px_8px_14px_#FFFFFF] -z-10"
          aria-hidden="true"
        />
        <div className="mx-auto w-full max-w-[1240px] px-6 text-center md:text-left">
          <div className="space-y-8 max-w-[1231px]">
            {/* Title: Times New Roman, 100px, line-height 115px, text-shadow */}
            <h1 className="font-display text-[55px] md:text-[100px] leading-[65px] md:leading-[115px] text-white font-normal tracking-wide text-shadow-[0px_4px_4px_rgba(0,0,0,0.5)] animate-slide-up-slow">
              Crafting Quality.
              <br />
              Creating Excellence.
            </h1>
            {/* Subtitle: Poppins 500, 20px, line-height 30px */}
            <p className="font-sans font-medium text-[16px] md:text-[20px] leading-[26px] md:leading-[30px] text-white text-shadow-[0px_4px_4px_rgba(0,0,0,0.5)] max-w-[609px] animate-fade-in-delayed">
              Trusted Garment Manufacturing Partner Since 1991.
            </p>
          </div>
        </div>
      </section>

      {/* About Us Block (Figma Rectangle 10: w:1312px, h:483px, bg:#0A2D5F, shadow, border-radius 8px) */}
      <section ref={aboutRef} className="mx-auto max-w-[1312px] px-4 py-20">
        <div
          className={`bg-[#0A2D5F] rounded-lg p-8 md:p-12 shadow-[10px_10px_14px_rgba(0,0,0,0.25)] grid gap-12 md:grid-cols-[331px_1fr] items-center transition-all duration-1000 transform ${
            aboutRevealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          {/* Image 1: w: 331px, h: 387px */}
          <div className="w-full max-w-[331px] h-[387px] overflow-hidden rounded shadow-lg border border-white/10 mx-auto">
            <img
              src={aerialImg}
              alt="Aerial view of the Trimas factory complex"
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>
          {/* Text: Poppins 400, 16px, line-height 24px, color #FFFFFF */}
          <div className="font-sans font-normal text-[16px] leading-[24px] text-white text-justify space-y-6">
            <p>
              Since 1991, PT Trimas has evolved into a trusted global garment manufacturer.
              Originally founded as a joint venture with Japanese partners before joining Trisula
              Corp in 2011, we started with a focus on men’s formal trousers for Japan. Today,
              leveraging advanced machinery and expert craftsmanship, we produce high-quality formal
              and casual pants, sportswear, and corporate uniforms for clients worldwide,
              positioning ourselves as a flexible, innovative leader in ready-made apparel.
            </p>
            <ul className="grid gap-3 sm:grid-cols-2 text-[#FFAC00] font-sans font-medium text-sm tracking-wider">
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FFAC00]" /> 30+ Years of Experience
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FFAC00]" /> Millions of Garments Annually
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FFAC00]" /> Global Export Destinations
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FFAC00]" /> 100% Quality Inspection
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Stats Ellipses (Figma Ellipse 7, 8, 9: 371px x 360px, gold border, inner white circle 261px x 258px) */}
      <section
        ref={statsRef}
        className="mx-auto max-w-[1240px] px-6 pb-24 flex flex-col md:flex-row items-center justify-between gap-12"
      >
        {/* Stat 1: Employees */}
        <div
          className="relative w-[371px] h-[360px] rounded-full border border-[#FFAC00] bg-white shadow-[4px_4px_4px_rgba(0,0,0,0.25)] flex items-center justify-center overflow-hidden transition-all duration-1000 transform"
          style={{
            transform: statsRevealed ? "scale(1) translateY(0)" : "scale(0.8) translateY(50px)",
            opacity: statsRevealed ? 1 : 0,
            transitionDelay: "0ms",
          }}
        >
          <img
            src={heroImg}
            alt=""
            className="absolute inset-0 h-full w-full object-cover filter blur-[1px] opacity-40"
          />
          <div className="relative w-[261px] h-[258px] rounded-full bg-white opacity-95 shadow-[4px_4px_4px_rgba(0,0,0,0.25),_inset_4px_4px_4px_rgba(0,0,0,0.25)] flex flex-col items-center justify-center p-4">
            <span className="font-sans font-semibold text-[70px] leading-[70px] text-[#0A2D5F]">
              1,000+
            </span>
            <span className="font-display font-bold text-[20px] leading-[23px] text-[#FFAC00] mt-2">
              EMPLOYEES
            </span>
          </div>
        </div>

        {/* Stat 2: Capacity */}
        <div
          className="relative w-[371px] h-[360px] rounded-full border border-[#FFAC00] bg-white shadow-[4px_4px_4px_rgba(0,0,0,0.25)] flex items-center justify-center overflow-hidden transition-all duration-1000 transform"
          style={{
            transform: statsRevealed ? "scale(1) translateY(0)" : "scale(0.8) translateY(50px)",
            opacity: statsRevealed ? 1 : 0,
            transitionDelay: "150ms",
          }}
        >
          <img
            src={aerialImg}
            alt=""
            className="absolute inset-0 h-full w-full object-cover filter blur-[1px] opacity-40"
          />
          <div className="relative w-[264px] h-[259px] rounded-full bg-white opacity-95 shadow-[4px_4px_4px_rgba(0,0,0,0.25),_inset_4px_4px_4px_rgba(0,0,0,0.25)] flex flex-col items-center justify-center p-4">
            <span className="font-sans font-semibold text-[68px] leading-[68px] text-[#0A2D5F]">
              90,000
            </span>
            <span className="font-display font-bold text-[20px] leading-[23px] text-[#FFAC00] mt-2">
              PCS/MONTH
            </span>
          </div>
        </div>

        {/* Stat 3: Lines */}
        <div
          className="relative w-[371px] h-[360px] rounded-full border border-[#FFAC00] bg-white shadow-[4px_4px_4px_rgba(0,0,0,0.25)] flex items-center justify-center overflow-hidden transition-all duration-1000 transform"
          style={{
            transform: statsRevealed ? "scale(1) translateY(0)" : "scale(0.8) translateY(50px)",
            opacity: statsRevealed ? 1 : 0,
            transitionDelay: "300ms",
          }}
        >
          <img
            src={exteriorImg}
            alt=""
            className="absolute inset-0 h-full w-full object-cover filter blur-[1px] opacity-40"
          />
          <div className="relative w-[264px] h-[259px] rounded-full bg-white opacity-95 shadow-[4px_4px_4px_rgba(0,0,0,0.25),_inset_4px_4px_4px_rgba(0,0,0,0.25)] flex flex-col items-center justify-center p-4">
            <span className="font-sans font-semibold text-[90px] leading-[90px] text-[#0A2D5F]">
              5
            </span>
            <span className="font-display font-bold text-[20px] leading-[23px] text-[#FFAC00] mt-2">
              PRODUCTION LINES
            </span>
          </div>
        </div>
      </section>

      {/* Categories (Figma Cards: 298px x 384px, hover scale highlighted in #FFAC00) */}
      <section ref={categoriesRef} className="mx-auto max-w-[1240px] px-6 pb-24">
        <p className="mb-12 text-center font-sans font-medium text-[20px] leading-[30px] text-[#0A2D5F]">
          Explore our wide range of garment products, crafted with precision and premium quality.
        </p>
        <div className="grid gap-[16px] grid-cols-1 sm:grid-cols-2 md:grid-cols-4 justify-items-center">
          {categories.map((c, index) => (
            <Link
              key={c.name}
              to="/product"
              className="group block transition-all duration-300"
              style={{
                transform: categoriesRevealed ? "translateY(0)" : "translateY(40px)",
                opacity: categoriesRevealed ? 1 : 0,
                transition: `all 800ms cubic-bezier(0.16, 1, 0.3, 1)`,
                transitionDelay: `${index * 100}ms`,
              }}
            >
              {/* Card Container: 298px x 384px, gold highlight on hover */}
              <div className="relative w-[298px] h-[384px] overflow-hidden border border-border bg-white shadow-md rounded-sm transition-all duration-300 group-hover:w-[310px] group-hover:h-[434px] group-hover:bg-[#FFAC00] group-hover:shadow-[4px_4px_10px_rgba(0,0,0,0.25)] group-hover:scale-102 flex flex-col items-center justify-center p-4">
                <img
                  src={c.img}
                  alt={`${c.name} category`}
                  className="w-full h-full object-contain p-2 transition-transform duration-500 group-hover:scale-105"
                />
                {/* White transparent overlay */}
                <div className="absolute inset-0 bg-white/25 group-hover:bg-transparent transition-colors duration-300" />
                {/* Centered Name: Times New Roman, bold, 25px, white with shadow */}
                <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
                  <span className="font-display text-[25px] leading-[29px] font-bold text-white tracking-wider drop-shadow-[0_4px_4px_rgba(0,0,0,0.5)]">
                    {c.name}
                  </span>
                  {/* View Button */}
                  <span className="mt-4 opacity-0 transform translate-y-2 bg-white text-black font-sans text-xs tracking-wider px-4 py-1.5 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 rounded-[4px] shadow-md">
                    VIEW
                  </span>
                </div>
              </div>
              {/* Subtitle Below Card (Poppins 400, 16px, color #0A2D5F) */}
              <p className="mt-4 font-sans font-normal text-[16px] leading-[24px] text-[#0A2D5F] group-hover:text-[#FFAC00] transition-colors pl-2">
                {c.note}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Collapsible 2x2 Services Grid (Matches Figma sizes: 576px x 84px and 148px) */}
      <section
        ref={servicesRef}
        className="relative isolate bg-cover bg-center py-24 px-6 overflow-hidden min-h-[750px] flex items-center justify-center"
      >
        <img
          src={exteriorImg}
          alt="PT Trimas factory building grayscale"
          loading="lazy"
          className="absolute inset-0 -z-10 h-full w-full object-cover filter grayscale contrast-125 brightness-[0.3]"
        />
        
        <div className="w-full max-w-[1240px] mx-auto z-10">
          <div className="grid gap-[40px] md:grid-cols-2 justify-items-center">
            
            {/* CARD 1: OEM & ODM Manufacturing (Navy top, White bottom) */}
            <div
              className="flex flex-col transform transition-all duration-1000 group cursor-pointer w-full max-w-[576px]"
              onMouseEnter={() => setActiveCard(1)}
              onMouseLeave={() => setActiveCard(null)}
              onClick={() => setActiveCard(activeCard === 1 ? null : 1)}
              style={{
                opacity: servicesRevealed ? 1 : 0,
                transform: servicesRevealed ? "translateY(0)" : "translateY(50px)",
                transitionDelay: "0ms",
              }}
            >
              {/* Top: Navy Box (Figma Rectangle 26: 576px x 148px, bg #0A2D5F, border 2px #FFAC00, inset shadow) */}
              <div
                className={`bg-[#0A2D5F] transition-all duration-500 ease-in-out overflow-hidden flex flex-col justify-center text-white text-xs md:text-sm leading-relaxed text-justify rounded-t-[10px] shadow-[inset_4px_4px_4px_rgba(0,0,0,0.25)] ${
                  activeCard === 1
                    ? "h-[148px] opacity-100 border-2 border-b-0 border-[#FFAC00] px-8"
                    : "h-0 opacity-0 border-0 p-0 group-hover:h-[148px] group-hover:opacity-100 group-hover:border-2 group-hover:border-b-0 group-hover:border-[#FFAC00] group-hover:px-8"
                }`}
              >
                <p className="font-sans font-medium text-[12px] leading-[18px] text-white text-center">
                  PT Trimas provides comprehensive OEM and ODM garment manufacturing services, supporting clients from product development to mass production. Whether you already have a finished design or need assistance creating one, our experienced team delivers high-quality apparel tailored to your brand's requirements.
                </p>
              </div>
              {/* Bottom: White Title Box (Figma Rectangle 6: 576px x 84px, border 4px #FFAC00, shadow) */}
              <div className="bg-white border-[4px] border-[#FFAC00] h-[84px] text-center rounded-b-[10px] shadow-[14px_14px_10px_rgba(0,0,0,0.25)] select-none transition-colors duration-300 group-hover:bg-[#FFAC00]/5 flex items-center justify-center px-6">
                <h3 className="font-display text-[25px] leading-[29px] text-[#0A2D5F] font-normal tracking-wide">
                  OEM & ODM Manufacturing
                </h3>
              </div>
            </div>

            {/* CARD 2: Product Categories (Navy top, White bottom) */}
            <div
              className="flex flex-col transform transition-all duration-1000 group cursor-pointer w-full max-w-[576px]"
              onMouseEnter={() => setActiveCard(2)}
              onMouseLeave={() => setActiveCard(null)}
              onClick={() => setActiveCard(activeCard === 2 ? null : 2)}
              style={{
                opacity: servicesRevealed ? 1 : 0,
                transform: servicesRevealed ? "translateY(0)" : "translateY(50px)",
                transitionDelay: "150ms",
              }}
            >
              {/* Top: Navy Box - Collapsible */}
              <div
                className={`bg-[#0A2D5F] transition-all duration-500 ease-in-out overflow-hidden flex flex-col justify-center text-white text-xs md:text-sm leading-relaxed text-justify rounded-t-[10px] shadow-[inset_4px_4px_4px_rgba(0,0,0,0.25)] ${
                  activeCard === 2
                    ? "h-[148px] opacity-100 border-2 border-b-0 border-[#FFAC00] px-8"
                    : "h-0 opacity-0 border-0 p-0 group-hover:h-[148px] group-hover:opacity-100 group-hover:border-2 group-hover:border-b-0 group-hover:border-[#FFAC00] group-hover:px-8"
                }`}
              >
                <p className="font-sans font-medium text-[12px] leading-[18px] text-white text-center mb-2">
                  Explore our diverse range of high-quality garments, crafted to meet the needs of businesses, brands, and organizations across various industries.
                </p>
                <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-white text-[11px] font-semibold tracking-wider max-w-xs mx-auto pl-2 border-l border-[#FFAC00]/40">
                  <span>• Formal Wear</span>
                  <span>• Sportswear</span>
                  <span>• Casual Wear</span>
                  <span>• Uniform</span>
                </div>
              </div>
              {/* Bottom: White Title Box (Figma Rectangle 8) */}
              <div className="bg-white border-[4px] border-[#FFAC00] h-[84px] text-center rounded-b-[10px] shadow-[14px_14px_10px_rgba(0,0,0,0.25)] select-none transition-colors duration-300 group-hover:bg-[#FFAC00]/5 flex items-center justify-center px-6">
                <h3 className="font-display text-[25px] leading-[29px] text-[#0A2D5F] font-normal tracking-wide">
                  Product Categories
                </h3>
              </div>
            </div>

            {/* CARD 3: Capacity & Technology (White top, Navy bottom) */}
            <div
              className="flex flex-col transform transition-all duration-1000 group cursor-pointer w-full max-w-[576px]"
              onMouseEnter={() => setActiveCard(3)}
              onMouseLeave={() => setActiveCard(null)}
              onClick={() => setActiveCard(activeCard === 3 ? null : 3)}
              style={{
                opacity: servicesRevealed ? 1 : 0,
                transform: servicesRevealed ? "translateY(0)" : "translateY(50px)",
                transitionDelay: "300ms",
              }}
            >
              {/* Top: White Title Box (Figma Rectangle 7) */}
              <div className="bg-white border-[4px] border-[#FFAC00] h-[84px] text-center rounded-t-[10px] shadow-[14px_14px_10px_rgba(0,0,0,0.25)] select-none transition-colors duration-300 group-hover:bg-[#FFAC00]/5 flex items-center justify-center px-6">
                <h3 className="font-display text-[25px] leading-[29px] text-[#0A2D5F] font-normal tracking-wide">
                  Capacity & Technology
                </h3>
              </div>
              {/* Bottom: Navy Box - Collapsible */}
              <div
                className={`bg-[#0A2D5F] transition-all duration-500 ease-in-out overflow-hidden flex flex-col justify-center text-white text-xs md:text-sm leading-relaxed text-justify rounded-b-[10px] shadow-[inset_4px_4px_4px_rgba(0,0,0,0.25)] ${
                  activeCard === 3
                    ? "h-[148px] opacity-100 border-2 border-t-0 border-[#FFAC00] px-8"
                    : "h-0 opacity-0 border-0 p-0 group-hover:h-[148px] group-hover:opacity-100 group-hover:border-2 group-hover:border-t-0 group-hover:border-[#FFAC00] group-hover:px-8"
                }`}
              >
                <p className="font-sans font-medium text-[12px] leading-[18px] text-white text-center">
                  Our integrated production facility is designed to meet international manufacturing standards, combining advanced technology, skilled craftsmanship, and rigorous quality control to deliver exceptional garment products.
                </p>
              </div>
            </div>

            {/* CARD 4: Quality Control & Standard (White top, Navy bottom) */}
            <div
              className="flex flex-col transform transition-all duration-1000 group cursor-pointer w-full max-w-[576px]"
              onMouseEnter={() => setActiveCard(4)}
              onMouseLeave={() => setActiveCard(null)}
              onClick={() => setActiveCard(activeCard === 4 ? null : 4)}
              style={{
                opacity: servicesRevealed ? 1 : 0,
                transform: servicesRevealed ? "translateY(0)" : "translateY(50px)",
                transitionDelay: "450ms",
              }}
            >
              {/* Top: White Title Box (Figma Rectangle 9) */}
              <div className="bg-white border-[4px] border-[#FFAC00] h-[84px] text-center rounded-t-[10px] shadow-[14px_14px_10px_rgba(0,0,0,0.25)] select-none transition-colors duration-300 group-hover:bg-[#FFAC00]/5 flex items-center justify-center px-6">
                <h3 className="font-display text-[25px] leading-[29px] text-[#0A2D5F] font-normal tracking-wide">
                  Quality Control & Standard
                </h3>
              </div>
              {/* Bottom: Navy Box - Collapsible */}
              <div
                className={`bg-[#0A2D5F] transition-all duration-500 ease-in-out overflow-hidden flex flex-col justify-center text-white text-xs md:text-sm leading-relaxed text-justify rounded-b-[10px] shadow-[inset_4px_4px_4px_rgba(0,0,0,0.25)] ${
                  activeCard === 4
                    ? "h-[148px] opacity-100 border-2 border-t-0 border-[#FFAC00] px-8"
                    : "h-0 opacity-0 border-0 p-0 group-hover:h-[148px] group-hover:opacity-100 group-hover:border-2 group-hover:border-t-0 group-hover:border-[#FFAC00] group-hover:px-8"
                }`}
              >
                <p className="font-sans font-medium text-[12px] leading-[18px] text-white text-center mb-2">
                  We maintain strict quality control procedures throughout the manufacturing process to deliver garments that meet customer requirements for quality, consistency, and performance.
                </p>
                <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-white text-[11px] font-semibold tracking-wider max-w-xs mx-auto pl-2 border-l border-[#FFAC00]/40">
                  <span>• Material Inspection</span>
                  <span>• Final Inspection</span>
                  <span>• In-Process Quality</span>
                  <span>• Packing Verification</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Dynamic contact section footer component */}
      <ContactSection />
    </div>
  );
}
