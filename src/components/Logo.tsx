import { BADGE, LOCKUP } from "@/brand/paths";

// Dark-site palette: paper mark, light-gold accent. The badge letters are knocked out
// (even-odd fill), so the page background shows through them.
const PAPER = "#efebe4";
const GOLD_LIGHT = "#c4a574";

type LogoProps = {
  variant?: "badge" | "lockup";
  /** Rendered height in px. Defaults: badge 92, lockup 56. */
  size?: number;
  className?: string;
};

export function Logo({ variant = "badge", size, className }: LogoProps) {
  if (variant === "lockup") {
    const height = size ?? 56;
    const width = Math.round((height * LOCKUP.width) / LOCKUP.height);
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox={LOCKUP.viewBox}
        width={width}
        height={height}
        role="img"
        aria-label="KeyNetStudio"
        className={className}
      >
        <path fill={PAPER} fillRule="evenodd" d={LOCKUP.badge} />
        <path fill={PAPER} d={LOCKUP.keynet} />
        <path fill={PAPER} d={LOCKUP.studio} />
        <rect
          fill={GOLD_LIGHT}
          x={LOCKUP.accent.x}
          y={LOCKUP.accent.y}
          width={LOCKUP.accent.w}
          height={LOCKUP.accent.h}
        />
      </svg>
    );
  }

  const height = size ?? 92;
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={BADGE.viewBox}
      width={height}
      height={height}
      role="img"
      aria-label="KeyNetStudio"
      className={className}
    >
      <path fill={PAPER} fillRule="evenodd" d={BADGE.d} />
    </svg>
  );
}
