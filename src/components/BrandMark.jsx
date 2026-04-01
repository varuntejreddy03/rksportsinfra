export default function BrandMark({ className = 'h-10 w-10', title = 'RK Sports Infra' }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <title>{title}</title>
      <circle cx="43" cy="10" r="5" fill="currentColor" />
      <path
        d="M24 24L35 16L45 18L54 15L56 19L48 23L45 31L51 37L48 41L41 34L31 37L23 48L18 46L25 34L21 30L12 42L8 39L16 27L24 24Z"
        fill="currentColor"
      />
      <path d="M6 22H22" stroke="currentColor" strokeWidth="3" strokeLinecap="round" opacity="0.35" />
      <path d="M2 30H19" stroke="currentColor" strokeWidth="3" strokeLinecap="round" opacity="0.45" />
      <path d="M10 14H27" stroke="currentColor" strokeWidth="3" strokeLinecap="round" opacity="0.25" />
    </svg>
  );
}
