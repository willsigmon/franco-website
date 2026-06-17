import Link from "next/link";

/**
 * Franco Restorations wordmark — custom SVG mark, not "FR" + label.
 * A hexagonal hard-hat/copper-rivet shield with an interior rule that
 * reads as a structural beam. Industrial-grade, not a SaaS logo.
 */
export function Wordmark({
  size = "md",
  withSubline = true,
  as = "link",
  className = "",
}: {
  size?: "sm" | "md" | "lg";
  withSubline?: boolean;
  as?: "link" | "div";
  className?: string;
}) {
  const markSize = size === "sm" ? "h-9 w-9" : size === "lg" ? "h-14 w-14" : "h-11 w-11";
  const titleSize =
    size === "sm" ? "text-base" : size === "lg" ? "text-2xl" : "text-lg";
  const subSize = size === "sm" ? "text-[9px]" : size === "lg" ? "text-[11px]" : "text-[10px]";

  const inner = (
    <span className={`group flex items-center gap-3 ${className}`}>
      <span
        aria-hidden="true"
        className={`relative ${markSize} shrink-0 text-copper-400 transition-transform duration-500 group-hover:rotate-[-3deg]`}
      >
        <svg
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full drop-shadow-[0_2px_8px_rgba(229,134,36,0.35)]"
        >
          {/* Hexagon frame — structural, restoration-industrial */}
          <path
            d="M24 1.5l19.7 11.3v22.4L24 46.5 4.3 35.2V12.8L24 1.5z"
            fill="#0a1622"
            stroke="#e58624"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          {/* Interior rule — like a structural beam */}
          <path
            d="M12 17h24M12 31h24"
            stroke="#e58624"
            strokeWidth="1.5"
            strokeLinecap="square"
            opacity="0.45"
          />
          {/* FR monogram — heavy condensed */}
          <text
            x="24"
            y="29"
            textAnchor="middle"
            fontFamily="Oswald, Arial Narrow, sans-serif"
            fontWeight="700"
            fontSize="16"
            fill="#f3eee3"
            letterSpacing="-1"
          >
            FR
          </text>
          {/* Copper rivets at vertices — industrial detail */}
          <circle cx="24" cy="1.5" r="1.6" fill="#e58624" />
          <circle cx="24" cy="46.5" r="1.6" fill="#e58624" />
          <circle cx="43.7" cy="12.8" r="1.6" fill="#e58624" />
          <circle cx="43.7" cy="35.2" r="1.6" fill="#e58624" />
          <circle cx="4.3" cy="12.8" r="1.6" fill="#e58624" />
          <circle cx="4.3" cy="35.2" r="1.6" fill="#e58624" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display ${titleSize} font-bold uppercase tracking-tight text-white`}
        >
          Franco <span className="text-copper-400">Restorations</span>
        </span>
        {withSubline && (
          <span
            className={`mt-1 ${subSize} font-semibold uppercase tracking-[0.28em] text-navy-300`}
          >
            24/7 Emergency · Triangle NC
          </span>
        )}
      </span>
    </span>
  );

  if (as === "div") return inner;
  return (
    <Link href="/" className="block" aria-label="Franco Restorations — home">
      {inner}
    </Link>
  );
}
