import { LOGO_PIECES } from "@/lib/logo";

/* viewBox is the artwork's own bounds, shifted a touch so the heavier lower half looks centred. */
export default function LogoMark() {
  return (
    <svg className="logo" viewBox="20 25.5 478 434" fill="currentColor" aria-hidden focusable="false">
      {LOGO_PIECES.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}
