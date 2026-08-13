import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/product", label: "Product" },
  { to: "/client", label: "Client" },
  { to: "/membership", label: "Membership" },
  { to: "/contact", label: "Contact Us" },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-white">
      <div className="mx-auto grid max-w-[1130px] gap-10 px-6 py-14 md:grid-cols-[216px_1fr_auto] items-start text-[#0A2D5F]">
        {/* Left Column: Logo */}
        <div className="flex flex-col items-center">
          <Logo className="scale-110" />
        </div>

        {/* Center Column: Address details (Poppins 500, 14px, 21px, #0A2D5F) */}
        <div className="font-sans font-medium text-[14px] leading-[21px] space-y-4">
          <h3 className="font-display font-normal text-[20px] leading-[23px] text-[#0A2D5F]">
            PT Trimas Sarana Garment Industry
          </h3>
          <p className="max-w-[433px]">
            Jl. Raya Kopo KM 7 No. 82 Desa/Kelurahan Margahayu Selatan, Kecamatan Margahayu,
            Kabupaten Bandung, Jawa Barat 40218, Indonesia.
          </p>
          <div className="space-y-1 font-sans font-medium">
            <p>Fax : +62 22 540 7505</p>
            <p>Telp : +62 22 540 0488</p>
            <p>Email : trimaskp@trisula.co.id</p>
          </div>
        </div>

        {/* Right Column: Links (Poppins 400, 16px, 24px) */}
        <ul className="space-y-2 font-sans font-normal text-[16px] leading-[24px]">
          {links.map((l) => (
            <li key={l.to}>
              <Link to={l.to} className="hover:text-[#FFAC00] transition-colors">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Copyright row (Poppins 500, 16px, 24px, #0A2D5F) */}
      <div className="mx-auto max-w-[1130px] px-6 pb-12 flex justify-end">
        <span className="font-sans font-medium text-[16px] leading-[24px] text-[#0A2D5F]">
          © 2026 PT Trimas. All Rights Reserved. <span className="text-[#FFAC00]">Created by Jeannete</span>
        </span>
      </div>
    </footer>
  );
}
