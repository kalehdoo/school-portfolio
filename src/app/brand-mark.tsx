export function BrandMark({ className = "brand-mark" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 36 36" className={className}>
      <path
        d="M7 25C8 12 16 6 29 7c0 12-6 21-19 22"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M10 28c5-7 10-11 17-16M17 20l-1-7m-1 13 8 1"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
