import { createFileRoute } from "@tanstack/react-router";
import { ContactSection } from "@/components/site/ContactSection";
import { useRef } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

import aerialBw from "@/assets/factory-aerial-bw.jpg";

export const Route = createFileRoute("/client")({
  head: () => ({
    meta: [
      { title: "Our Clients — PT Trimas Sarana Garment Industry" },
      {
        name: "description",
        content:
          "PT Trimas manufactures apparel for brands and corporate buyers across Japan, the United States and Europe.",
      },
      { property: "og:title", content: "Trimas Clients & Export Markets" },
      {
        property: "og:description",
        content: "Serving apparel brands and corporate buyers worldwide since 1991.",
      },
    ],
  }),
  component: Client,
});

// Full 22-logo grid matching Figma logo.png grid layout
const logos: { name: string; rows?: number }[] = [
  { name: "JOBB" },
  { name: "yukshopping" },
  { name: "PUMA" },
  { name: "TRISULA" },
  { name: "DESCENTE" },
  { name: "le coq sportif" },
  { name: "PGA TOUR" },
  { name: "Munsingwear" },
  { name: "BRIDGESTONE GOLF" },
  { name: "Golden Bear" },
  { name: "Jack Nicklaus" },
  { name: "PIN HIGH" },
  { name: "MIZUNO" },
  { name: "SRIXON" },
  { name: "CUTTER & BUCK" },
  { name: "NHG EDUCATION" },
  { name: "ACADEMY" },
  { name: "cobra" },
  { name: "Singapore Post" },
  { name: "UNITED ARROWS" },
  { name: "BOUNDARY" },
  { name: "WESTERN RISE" },
];

// Render each logo as styled text/SVG matching the authentic brand look
function LogoItem({ name }: { name: string }) {
  const styles: Record<string, React.ReactNode> = {
    "JOBB": (
      <span className="font-serif font-black text-2xl tracking-tighter text-black border-y-[3px] border-black px-2 py-0.5 leading-none">
        JOBB
      </span>
    ),
    "yukshopping": (
      <div className="flex items-center gap-1.5">
        <svg viewBox="0 0 24 24" className="h-6 w-6 fill-none stroke-sky-600 stroke-2">
          <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4H6z" />
          <path d="M3 6h18M16 10a4 4 0 01-8 0" />
        </svg>
        <span className="font-sans font-bold text-lg tracking-tight text-slate-800 leading-none">
          yuk<span className="text-sky-600 font-light">shopping</span>
        </span>
      </div>
    ),
    "PUMA": (
      <span className="font-sans font-black italic text-2xl tracking-tight text-black leading-none">
        PUMA
      </span>
    ),
    "TRISULA": (
      <div className="flex flex-col items-center gap-0.5">
        <svg viewBox="0 0 40 40" className="h-7 w-7 text-navy stroke-current stroke-2 fill-none">
          <circle cx="20" cy="14" r="9" />
          <circle cx="12" cy="27" r="9" />
          <circle cx="28" cy="27" r="9" />
        </svg>
        <span className="font-sans font-bold text-[10px] tracking-[0.2em] text-navy uppercase">TRISULA</span>
      </div>
    ),
    "DESCENTE": (
      <div className="flex flex-col items-center gap-1">
        <svg viewBox="0 0 80 40" className="h-6 w-14" fill="#0A2D5F">
          <polygon points="0,0 40,40 20,0" />
          <polygon points="20,0 60,40 40,0" />
          <polygon points="40,0 80,40 60,0" />
        </svg>
        <span className="font-sans font-black text-[9px] tracking-[0.2em] text-black uppercase leading-none">DESCENTE</span>
      </div>
    ),
    "le coq sportif": (
      <div className="flex items-center gap-1.5">
        <svg viewBox="0 0 24 24" className="h-7 w-7 fill-none stroke-black stroke-[1.5]">
          <polygon points="12,2 22,22 2,22" />
        </svg>
        <span className="font-sans font-extrabold text-[8px] tracking-tight uppercase leading-tight">
          le coq<br />sportif
        </span>
      </div>
    ),
    "PGA TOUR": (
      <div className="flex items-center gap-1.5 bg-[#003087] text-white px-2.5 py-1 rounded-sm">
        <span className="font-sans font-black text-[11px] tracking-[0.15em] leading-none">PGA TOUR</span>
      </div>
    ),
    "Munsingwear": (
      <div className="flex items-center gap-1.5">
        <svg viewBox="0 0 24 24" className="h-7 w-7 fill-[#0A2D5F]">
          <path d="M12 2C9 2 7 4.5 7 6a5 5 0 003 4.5 5 5 0 003-4.5c0-1.5-2-4.5-1-6z M5 12c-2 1-3.5 3-3 5.5C2.5 20 4 22 7 22c2 0 4-1.5 5-3.5C11 21 13 22 15 22c3 0 4.5-2 5-4.5.5-2.5-1-4.5-3-5.5" />
        </svg>
        <span className="font-sans font-bold text-[10px] tracking-wider uppercase text-slate-800 leading-none">
          Munsingwear
        </span>
      </div>
    ),
    "BRIDGESTONE GOLF": (
      <div className="flex items-center gap-1.5">
        <span className="font-sans font-black text-[28px] text-red-600 italic leading-none">B</span>
        <div className="flex flex-col leading-none">
          <span className="font-sans font-bold text-[8px] tracking-[0.12em] text-slate-700">BRIDGESTONE</span>
          <span className="font-sans font-black text-[9px] tracking-[0.1em] text-red-600">GOLF</span>
        </div>
      </div>
    ),
    "Golden Bear": (
      <div className="flex items-center gap-1.5">
        <svg viewBox="0 0 24 24" className="h-7 w-7 fill-[#FFAC00]">
          <path d="M15.5 6.5A2.5 2.5 0 0113 4a2.5 2.5 0 01-2.5 2.5A2.5 2.5 0 0113 9a2.5 2.5 0 012.5-2.5zM13 10c-3.3 0-6 2.7-6 6s2.7 6 6 6 6-2.7 6-6-2.7-6-6-6z" />
        </svg>
        <span className="font-sans font-bold text-[10px] tracking-widest uppercase text-[#c8860a] leading-none">
          Golden Bear
        </span>
      </div>
    ),
    "Jack Nicklaus": (
      <div className="flex flex-col items-center">
        <svg viewBox="0 0 24 24" className="h-6 w-6 fill-[#FFAC00]">
          <path d="M15.5 6.5A2.5 2.5 0 0113 4a2.5 2.5 0 01-2.5 2.5A2.5 2.5 0 0113 9a2.5 2.5 0 012.5-2.5zM13 10c-3.3 0-6 2.7-6 6s2.7 6 6 6 6-2.7 6-6-2.7-6-6-6z" />
        </svg>
        <span className="font-serif italic text-[11px] font-semibold tracking-tight text-slate-800 leading-none">Jack Nicklaus</span>
      </div>
    ),
    "PIN HIGH": (
      <div className="flex items-center gap-1 italic">
        <svg viewBox="0 0 24 24" className="h-5 w-5 fill-emerald-700">
          <path d="M19 4H9v4h10V4zM7 2h2v20H7V2z" />
        </svg>
        <span className="font-sans font-black text-[11px] tracking-widest text-slate-800 uppercase leading-none">
          PIN HIGH
        </span>
      </div>
    ),
    "MIZUNO": (
      <div className="flex flex-col items-center gap-0.5">
        <div className="flex">
          <svg viewBox="0 0 60 20" className="h-4 w-12 fill-[#003087]">
            <path d="M0 18C12 4 28 4 40 10 28 2 12 2 0 18z" />
            <path d="M12 20C24 12 38 12 50 16 38 8 24 8 12 20z" />
          </svg>
        </div>
        <span className="font-sans font-black text-[8px] tracking-[0.25em] text-[#003087] uppercase">MIZUNO</span>
      </div>
    ),
    "SRIXON": (
      <span className="font-sans font-black italic text-xl tracking-tighter text-red-600 leading-none">
        SRIXON
      </span>
    ),
    "CUTTER & BUCK": (
      <div className="flex items-center gap-2">
        <div className="h-7 w-7 border-2 border-slate-700 rounded-full flex items-center justify-center font-sans font-black text-[10px] text-slate-700 shrink-0">
          CB
        </div>
        <span className="font-sans font-semibold text-[8px] tracking-[0.12em] text-slate-800 leading-tight uppercase">
          Cutter<br />& Buck
        </span>
      </div>
    ),
    "NHG EDUCATION": (
      <div className="flex items-center gap-1.5">
        <div className="h-7 w-7 bg-teal-600 rounded-sm flex items-center justify-center font-sans font-bold text-sm text-white shrink-0">
          N
        </div>
        <span className="font-sans font-bold text-[9px] tracking-widest text-teal-700 leading-tight uppercase">
          NHG<br /><span className="text-[7px] font-medium tracking-normal">Education</span>
        </span>
      </div>
    ),
    "ACADEMY": (
      <div className="flex items-center gap-1.5">
        <svg viewBox="0 0 24 24" className="h-6 w-6 fill-[#0A2D5F]">
          <path d="M12 3L2 22h20L12 3zm0 5l6 12H6L12 8z" />
        </svg>
        <span className="font-sans font-bold text-[9px] tracking-[0.1em] text-[#0A2D5F] uppercase leading-tight">
          Academy<br /><span className="text-[#FFAC00] font-semibold">Uniforms</span>
        </span>
      </div>
    ),
    "cobra": (
      <div className="flex items-center gap-1.5">
        <svg viewBox="0 0 40 40" className="h-8 w-8 fill-black">
          <path d="M20 4C14 4 10 8 10 12c0 2 1 4 3 5-1 1-2 3-2 5 0 5 4 10 9 10s9-5 9-10c0-2-1-4-2-5 2-1 3-3 3-5 0-4-4-8-10-8zm0 26c-3 0-5-3-5-6s2-6 5-6 5 3 5 6-2 6-5 6z" />
        </svg>
        <span className="font-sans font-black text-xs tracking-widest uppercase leading-none">cobra</span>
      </div>
    ),
    "Singapore Post": (
      <div className="flex items-center gap-1.5">
        <div className="h-6 w-6 bg-red-600 rounded-full flex items-center justify-center font-sans font-bold text-[10px] text-white shrink-0">
          S
        </div>
        <span className="font-sans font-bold text-[9px] tracking-tight text-red-600 leading-tight">
          Singapore<br /><span className="text-[#003087] font-extrabold text-[10px]">Post</span>
        </span>
      </div>
    ),
    "UNITED ARROWS": (
      <span className="font-serif text-[10px] tracking-[0.22em] text-black font-semibold uppercase leading-none">
        United Arrows
      </span>
    ),
    "BOUNDARY": (
      <div className="flex flex-col items-center gap-0.5">
        <div className="w-8 h-8 border-2 border-black flex items-center justify-center">
          <span className="font-sans font-black text-[10px] text-black">A</span>
        </div>
        <span className="font-sans font-black text-[8px] tracking-[0.2em] text-black uppercase">BOUNDARY</span>
      </div>
    ),
    "WESTERN RISE": (
      <span className="font-sans font-light text-[11px] tracking-[0.28em] text-slate-800 uppercase leading-none">
        Western <span className="font-bold text-black">Rise</span>
      </span>
    ),
  };

  return (
    <div className="w-full h-full flex items-center justify-center p-3">
      {styles[name] || (
        <span className="font-sans font-bold text-xs text-slate-700 uppercase tracking-wider text-center leading-tight">
          {name}
        </span>
      )}
    </div>
  );
}

function Client() {
  const containerRef = useRef<HTMLDivElement>(null);
  const revealed = useScrollReveal(containerRef, 0.15);

  return (
    <div className="overflow-x-hidden bg-white">
      {/* Main Section: Figma layout w:1440 h:986 with handshake background */}
      <section className="relative w-full min-h-[986px] flex flex-col">
        {/* Handshake Background Image (Figma: jabat tangan.png, w:1440px h:716px from top:270px) */}
        <div className="absolute left-0 w-full top-[270px] h-[716px] -z-10 overflow-hidden">
          <img
            src={aerialBw}
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover filter grayscale brightness-125 opacity-30"
          />
        </div>

        {/* Figma Rectangle 60: 1336px x 892px, white 80% opacity, box-shadow */}
        <div className="mx-auto w-full max-w-[1336px] bg-white/80 shadow-[0px_4px_4px_rgba(0,0,0,0.25)] mt-[170px] mb-8 px-8 py-12">
          {/* Title: Times New Roman 48px, color #0A2D5F */}
          <h1 className="font-display font-normal text-[48px] leading-[55px] text-[#0A2D5F]">
            Client
          </h1>

          {/* Line 15: 152px, color #FFAC00 */}
          <div className="w-[152px] h-0 border-t border-[#FFAC00] mt-3 mb-4" />

          {/* Description: Poppins 400, 20px, #0A2D5F */}
          <p className="font-sans font-normal text-[20px] leading-[30px] text-[#0A2D5F] max-w-[1104px] mb-12">
            We partner with apparel brands, retailers and corporate buyers who need reliable capacity,
            consistent quality and on-time delivery.
          </p>

          {/* Logo Grid (Figma logo.png: 732px x 706px, centered) */}
          <div
            ref={containerRef}
            className={`mx-auto transition-all duration-1000 transform ${
              revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
            style={{ maxWidth: "732px" }}
          >
            <div className="grid grid-cols-5 gap-0 border border-slate-200">
              {logos.map((logo, index) => (
                <div
                  key={logo.name}
                  className={`border border-slate-200 min-h-[120px] flex items-center justify-center transition-all duration-300 hover:bg-slate-50/80 hover:shadow-inner cursor-pointer group ${
                    index % 5 === 4 && logos.length % 5 !== 0 && index === logos.length - 1
                      ? "col-span-2"
                      : ""
                  }`}
                  style={{
                    transitionDelay: `${(index % 5) * 40}ms`,
                  }}
                >
                  <div className="opacity-75 group-hover:opacity-100 transition-opacity duration-300 transform group-hover:scale-105">
                    <LogoItem name={logo.name} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <ContactSection />
    </div>
  );
}
