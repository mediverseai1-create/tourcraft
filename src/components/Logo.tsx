export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2">
      <svg width="28" height="30" viewBox="0 0 28 30" fill="none" aria-hidden>
        <path d="M4 4h14l6 5H10L4 4Z" fill="#e8338f" />
        <path d="M24 14H10l-6 5h14l6-5Z" fill="#e8338f" opacity=".8" />
        <path d="M4 24h14l6 5H10L4 24Z" fill="#e8338f" opacity=".6" />
      </svg>
      <span className={`text-[21px] font-semibold sm:text-[26px] tracking-tight ${light ? "text-white" : "text-plum-950"}`}>
        tourcraft
      </span>
    </span>
  );
}
