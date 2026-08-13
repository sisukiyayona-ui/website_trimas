export function Logo({ className = "" }: { className?: string }) {
  return (
    <img
      src="/favicon.png"
      alt="TRIMAS Sarana Garment Industry"
      className={`h-32 w-auto ${className}`}
    />
  );
}
