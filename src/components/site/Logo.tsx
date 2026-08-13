export function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-col items-center leading-none ${className}`}>
      <svg viewBox="0 0 60 60" className="h-10 w-10" aria-hidden="true">
        <circle cx="30" cy="24" r="17" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <path
          d="M12 52 C 28 50, 40 40, 46 18"
          fill="none"
          stroke="var(--gold)"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
      <span className="font-display text-lg tracking-[0.18em] text-navy">TRIMAS</span>
      <span className="font-display text-[9px] leading-[10px] tracking-wide text-navy mt-0.5">
        Sarana Garment Industry
      </span>
    </div>
  );
}
