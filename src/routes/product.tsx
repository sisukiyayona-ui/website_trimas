import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ContactSection } from "@/components/site/ContactSection";
import { ChevronLeft, ChevronRight } from "lucide-react";

import formalImg from "@/assets/cat-formal.jpg";
import casualImg from "@/assets/cat-casual.jpg";
import sportsImg from "@/assets/cat-sports.jpg";
import uniformImg from "@/assets/cat-uniform.jpg";

export const Route = createFileRoute("/product")({
  head: () => ({
    meta: [
      { title: "Products — Formal, Casual, Sport & Uniform | PT Trimas" },
      {
        name: "description",
        content:
          "Explore Trimas garment categories: formal business apparel, casual everyday clothing, active sportswear and corporate uniforms.",
      },
      { property: "og:title", content: "Trimas Product Categories" },
      {
        property: "og:description",
        content: "Formal, casual, sport and uniform garments manufactured to order.",
      },
    ],
  }),
  component: Product,
});

interface ProductDetail {
  id: string;
  name: string;
  img: string;
  note: string;
  spec1: string;
  spec2: string;
  desc: string;
  characteristics: string[];
}

const products: ProductDetail[] = [
  {
    id: "FORMAL",
    name: "FORMAL BLAZER",
    img: formalImg,
    note: "Business Apparel",
    spec1: "80% Polyester | 18% Rayon | 2% Spandex",
    spec2: "Fit : Regular Fit",
    desc: "A timeless formal blazer crafted for a sophisticated and professional appearance. Designed with premium fabric, precise tailoring, and lasting comfort, making it ideal for business wear, corporate uniforms, and OEM/ODM manufacturing.",
    characteristics: [
      "Premium Fabric",
      "Wrinkle Resistant",
      "Durable",
      "Soft Touch",
      "Neat Stitching",
    ],
  },
  {
    id: "CASUAL",
    name: "CASUAL SMART CHINOS",
    img: casualImg,
    note: "Everyday Clothing",
    spec1: "98% Cotton | 2% Spandex Twill",
    spec2: "Fit : Slim Fit",
    desc: "Versatile and comfortable smart casual trousers. Crafted from premium breathable stretch cotton twill, offering flexibility for everyday work and weekend wear. Reinforced stitching ensures longevity.",
    characteristics: [
      "Breathable Cotton",
      "Comfort Stretch",
      "Color Fastness",
      "Easy Care",
      "Double-Stitched Pockets",
    ],
  },
  {
    id: "SPORT",
    name: "PERFORMANCE ACTIVEWEAR",
    img: sportsImg,
    note: "Active Apparel",
    spec1: "100% Recycled Polyester",
    spec2: "Fit : Athletic Fit",
    desc: "Lightweight, high-performance athletic apparel engineered for maximum ventilation. Features advanced moisture-wicking technology and anti-odor treatment, perfect for active team sports and training.",
    characteristics: [
      "Moisture Wicking",
      "Ultra Lightweight",
      "Anti-Odor Tech",
      "Quick Dry",
      "Flatlock Seams",
    ],
  },
  {
    id: "UNIFORM",
    name: "PREMIUM CORPORATE WORKWEAR",
    img: uniformImg,
    note: "Workwear Solution",
    spec1: "65% Polyester | 35% Cotton Blend",
    spec2: "Fit : Comfort Fit",
    desc: "Heavy-duty corporate and industrial uniforms designed to withstand rigorous daily wear. Tailored for comfort, ease of movement, and professional styling, with options for custom corporate embroidery.",
    characteristics: [
      "Stain Resistant",
      "Tear Resistant",
      "Industrial Wash Safe",
      "Wrinkle Free",
      "Embroidery Ready",
    ],
  },
];

function Product() {
  const [active, setActive] = useState<string>("FORMAL");
  const [selectedThumb, setSelectedThumb] = useState<number>(0);

  const current = products.find((p) => p.id === active) || products[0];

  const handleTabChange = (tabId: string) => {
    setActive(tabId);
    setSelectedThumb(0);
  };

  const handlePrevThumb = () => {
    setSelectedThumb((t) => (t - 1 + 4) % 4);
  };

  const handleNextThumb = () => {
    setSelectedThumb((t) => (t + 1) % 4);
  };

  const getTabColor = (tabId: string) => {
    if (tabId === "FORMAL" || tabId === "SPORT") return "text-[#0A2D5F]";
    return "text-[#FFAC00]";
  };

  return (
    <div className="overflow-x-hidden bg-white">
      {/* Product Tabs Navigation (Matches Figma Rectangle 47 & 48) */}
      <div className="h-[79px] border-b border-border bg-white shadow-[0_4px_4px_rgba(0,0,0,0.1),_inset_0_4px_4px_rgba(0,0,0,0.15)] sticky top-[68px] z-40">
        <div className="mx-auto flex max-w-7xl h-full justify-center">
          {products.map((p) => (
            <button
              key={p.id}
              onClick={() => handleTabChange(p.id)}
              className={`w-[150px] sm:w-[178px] h-full font-display text-[22px] sm:text-[24px] font-normal transition-all cursor-pointer text-center flex items-center justify-center ${getTabColor(
                p.id
              )} ${active === p.id ? "bg-[#d9d9d9]/40 border-b-2 border-[#0A2D5F]" : ""}`}
            >
              {p.id}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content Layout (Spacious, exact spacing matching Figma) */}
      <section className="mx-auto max-w-[1240px] px-8 py-20 animate-in fade-in duration-700 relative">
        {/* Navigation Left Arrow (Flanking the entire section) */}
        <button
          onClick={handlePrevThumb}
          className="absolute left-0 top-[380px] -translate-y-1/2 flex items-center justify-center h-12 w-12 border border-[#0A2D5F]/35 rounded-full hover:border-[#FFAC00] hover:text-[#FFAC00] text-[#0A2D5F] transition-all cursor-pointer shadow-sm hover:shadow active:scale-95 z-20 bg-white"
          aria-label="Previous Detail Image"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>

        {/* Navigation Right Arrow (Flanking the entire section) */}
        <button
          onClick={handleNextThumb}
          className="absolute right-0 top-[380px] -translate-y-1/2 flex items-center justify-center h-12 w-12 border border-[#0A2D5F]/35 rounded-full hover:border-[#FFAC00] hover:text-[#FFAC00] text-[#0A2D5F] transition-all cursor-pointer shadow-sm hover:shadow active:scale-95 z-20 bg-white"
          aria-label="Next Detail Image"
        >
          <ChevronRight className="h-6 w-6" />
        </button>

        <div className="grid gap-[120px] grid-cols-1 lg:grid-cols-[459px_1fr] items-start justify-center max-w-[1130px] mx-auto">
          
          {/* Left Column: Big Image & Thumbnails Gallery */}
          <div className="w-full flex flex-col items-center lg:items-start space-y-10">
            {/* Primary Display: MAN BLAZER.png dimensions (459px x 649px) */}
            <div className="bg-white border border-border shadow-2xl rounded-sm overflow-hidden w-full max-w-[459px] aspect-[459/649] flex items-center justify-center p-2 filter drop-shadow-[0_8px_12px_rgba(0,0,0,0.25)]">
              <img
                src={current.img}
                alt={`${current.name} product`}
                className={`w-full h-full object-contain transition-all duration-500 transform ${
                  selectedThumb === 0 ? "scale-100" : ""
                } ${selectedThumb === 1 ? "scale-[2.2] object-top translate-y-12" : ""} ${
                  selectedThumb === 2 ? "scale-[2.8] object-center" : ""
                } ${selectedThumb === 3 ? "scale-[1.8] object-bottom -translate-y-8" : ""}`}
              />
            </div>

            {/* 3 square thumbnails below the main image (Figma a1, a2, a3) */}
            <div className="flex gap-[18px] w-full max-w-[459px] justify-between">
              <button
                onClick={() => setSelectedThumb(1)}
                className={`w-[138px] h-[138px] aspect-square border rounded-sm overflow-hidden bg-slate-50 transition-all cursor-pointer ${
                  selectedThumb === 1 ? "border-[#FFAC00] ring-4 ring-[#FFAC00]/10 shadow-md scale-102" : "border-zinc-200 hover:border-[#FFAC00]/60"
                }`}
                aria-label="View collar detail"
              >
                <img src={current.img} alt="Collar view thumb" className="w-full h-full object-cover object-top scale-[2.2] translate-y-2" />
              </button>

              <button
                onClick={() => setSelectedThumb(2)}
                className={`w-[138px] h-[138px] aspect-square border rounded-sm overflow-hidden bg-slate-50 transition-all cursor-pointer ${
                  selectedThumb === 2 ? "border-[#FFAC00] ring-4 ring-[#FFAC00]/10 shadow-md scale-102" : "border-zinc-200 hover:border-[#FFAC00]/60"
                }`}
                aria-label="View fabric detail"
              >
                <img src={current.img} alt="Fabric view thumb" className="w-full h-full object-cover object-center scale-[2.8]" />
              </button>

              <button
                onClick={() => setSelectedThumb(3)}
                className={`w-[138px] h-[138px] aspect-square border rounded-sm overflow-hidden bg-slate-50 transition-all cursor-pointer ${
                  selectedThumb === 3 ? "border-[#FFAC00] ring-4 ring-[#FFAC00]/10 shadow-md scale-102" : "border-zinc-200 hover:border-[#FFAC00]/60"
                }`}
                aria-label="View stitching detail"
              >
                <img src={current.img} alt="Stitching view thumb" className="w-full h-full object-cover object-bottom scale-[1.8] -translate-y-2" />
              </button>
            </div>
          </div>

          {/* Right Column: Descriptions & Details Table (Polished borders & spacing) */}
          <div className="w-full max-w-[544px] flex flex-col justify-start pt-4">
            <h1 className="font-display text-[40px] leading-[46px] text-[#0A2D5F] font-normal tracking-wide">
              {current.name}
            </h1>
            
            {/* Description Text in Poppins 300, 14px, 21px, Justify */}
            <p className="text-[14px] leading-[21px] text-black font-sans font-light text-justify mt-[24px] max-w-[544px]">
              {current.desc}
            </p>

            {/* Spec Line in Gold (Poppins 300, 18px, 27px) */}
            <div className="flex items-center gap-x-4 font-sans font-light text-[18px] leading-[27px] text-[#FFAC00] tracking-wide mt-[24px] uppercase select-none">
              <span>{current.spec1}</span>
              <span className="text-zinc-300">|</span>
              <span>{current.spec2}</span>
            </div>

            {/* Clean Boxed Characteristics (No checkmarks, full-width separators matching Image 4) */}
            <div className="border-t border-black/25 mt-[28px] max-w-[544px]">
              {current.characteristics.map((char) => (
                <div
                  key={char}
                  className="h-[44px] flex items-center border-b border-black/25 px-1 hover:bg-slate-50/50 transition-colors"
                >
                  <span className="font-display text-[20px] leading-[23px] text-[#0A2D5F] font-normal tracking-wide">
                    {char}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* Dynamic contact section footer component */}
      <ContactSection />
    </div>
  );
}
