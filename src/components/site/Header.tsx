import { Link, useLocation } from "@tanstack/react-router";
import { CircleAlert, Home, Search, Shirt, Trophy, User } from "lucide-react";
import { Logo } from "./Logo";

const links = [
  { to: "/", label: "HOME", icon: Home },
  { to: "/about", label: "ABOUT US", icon: CircleAlert },
  { to: "/product", label: "PRODUCT", icon: Shirt },
  { to: "/client", label: "CLIENT", icon: User },
  { to: "/membership", label: "MEMBERSHIP", icon: Trophy },
] as const;

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
      <div className="relative mx-auto flex w-full items-center justify-between px-16 py-3">
        <Link to="/" aria-label="PT Trimas Sarana Garment Industry">
          <Logo />
        </Link>

        <nav className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 items-center gap-8 lg:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="nav-link text-sm font-medium tracking-widest"
              activeProps={{ className: "nav-link text-sm font-medium tracking-widest !text-gold !border-gold" }}
              activeOptions={{ exact: l.to === "/" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <button
          aria-label="Search"
          className="text-navy transition-colors hover:text-gold cursor-pointer"
        >
          <Search className="h-5 w-5" />
        </button>
      </div>
    </header>
  );
}

export function MobileNav() {
  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed inset-x-3 bottom-3 z-50 mx-auto flex max-w-md items-center justify-around rounded-full border border-navy/10 bg-white/95 px-1.5 py-2 shadow-[0_10px_30px_-12px_rgba(10,45,95,0.3)] backdrop-blur-xl lg:hidden"
    >
      {links.map((l) => {
        const Icon = l.icon;
        return (
          <Link
            key={l.to}
            to={l.to}
            className="flex flex-col items-center gap-0.5 rounded-full px-2 py-1.5 text-navy/55 transition-colors hover:text-navy"
            activeProps={{ className: "flex flex-col items-center gap-0.5 rounded-full px-2 py-1.5 !text-gold" }}
            activeOptions={{ exact: l.to === "/" }}
            aria-label={l.label}
          >
            <Icon className="h-5 w-5" strokeWidth={2.2} />
            <span className="font-sans text-[10px] font-semibold leading-none">{l.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

