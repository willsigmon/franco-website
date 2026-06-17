/**
 * Custom-drawn brand icons — replacement for default Lucide.
 * Each icon uses a heavier 1.8-stroke with industrial geometric forms.
 * No "rocket" / "shield-plus" SaaS tropes. Real restoration semantics:
 * phone, droplet, flame, wind, hammer, box, siren, map-pin, check-seal,
 * clock, shield-check, arrow-right, plus, chevron-right.
 */
type P = { className?: string; strokeWidth?: number };

const base = (className = "h-5 w-5") => ({
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "square" as const,
  strokeLinejoin: "miter" as const,
  className,
  "aria-hidden": true,
});

export function PhoneIcon({ className }: P) {
  return (
    <svg {...base(className)} strokeWidth={2}>
      <path d="M3 4.5A1.5 1.5 0 0 1 4.5 3h4A1.5 1.5 0 0 1 10 4.3l.8 3.6a1.5 1.5 0 0 1-.4 1.4l-1.8 1.7a14 14 0 0 0 6.4 6.4l1.7-1.8a1.5 1.5 0 0 1 1.4-.4l3.6.8a1.5 1.5 0 0 1 1.3 1.5v4A1.5 1.5 0 0 1 21.5 21 18 18 0 0 1 3 4.5z" />
    </svg>
  );
}

export function DropletIcon({ className, strokeWidth = 1.8 }: P) {
  return (
    <svg {...base(className)} strokeWidth={strokeWidth}>
      <path d="M12 2.5l5.5 8a6.5 6.5 0 1 1-11 0L12 2.5z" />
      <path d="M9 13.5a3 3 0 0 0 3 3" opacity="0.5" />
    </svg>
  );
}

export function FlameIcon({ className, strokeWidth = 1.8 }: P) {
  return (
    <svg {...base(className)} strokeWidth={strokeWidth}>
      <path d="M12 2c1 4 6 5 6 11a6 6 0 0 1-12 0c0-2 1-3 2-4 .5 2 1.5 3 2 3 0-4-1-7 2-10z" />
    </svg>
  );
}

export function WindIcon({ className, strokeWidth = 1.8 }: P) {
  return (
    <svg {...base(className)} strokeWidth={strokeWidth}>
      <path d="M3 8h10a2.5 2.5 0 1 0-2.5-2.5" />
      <path d="M3 13h14a2.5 2.5 0 1 1-2.5 2.5" />
      <path d="M3 18h8a2 2 0 1 1-2 2" />
    </svg>
  );
}

export function CloudRainIcon({ className, strokeWidth = 1.8 }: P) {
  return (
    <svg {...base(className)} strokeWidth={strokeWidth}>
      <path d="M7 18a4 4 0 0 1 0-8 5 5 0 0 1 9.6-1.3A3.5 3.5 0 0 1 17 18H7z" />
      <path d="M9 21l-1 1M13 21l-1 1M17 21l-1 1" opacity="0.7" />
    </svg>
  );
}

export function BoxIcon({ className, strokeWidth = 1.8 }: P) {
  return (
    <svg {...base(className)} strokeWidth={strokeWidth}>
      <path d="M3 7l9-4 9 4-9 4-9-4z" />
      <path d="M3 7v10l9 4 9-4V7" />
      <path d="M12 11v10" />
    </svg>
  );
}

export function HammerIcon({ className, strokeWidth = 1.8 }: P) {
  return (
    <svg {...base(className)} strokeWidth={strokeWidth}>
      <path d="M15 4l5 5-3 3-5-5 3-3z" />
      <path d="M12 7L3 16v5h5l9-9" />
    </svg>
  );
}

export function SirenIcon({ className, strokeWidth = 1.8 }: P) {
  return (
    <svg {...base(className)} strokeWidth={strokeWidth}>
      <path d="M7 13a5 5 0 0 1 10 0v5H7v-5z" />
      <path d="M5 18h14v3H5z" />
      <path d="M12 4V2M19 7l1.5-1.5M5 7L3.5 5.5" opacity="0.7" />
    </svg>
  );
}

export function MapPinIcon({ className, strokeWidth = 1.8 }: P) {
  return (
    <svg {...base(className)} strokeWidth={strokeWidth}>
      <path d="M12 22s7-6 7-12a7 7 0 1 0-14 0c0 6 7 12 7 12z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

export function CheckSealIcon({ className, strokeWidth = 1.8 }: P) {
  return (
    <svg {...base(className)} strokeWidth={strokeWidth}>
      <path d="M12 2l2.4 2L18 3l.6 3.6L22 8l-1.8 3 1.8 3-3.4 1.4L18 21l-3.6-1L12 22l-2.4-2L6 21l-.6-3.6L2 16l1.8-3L2 10l3.4-1.4L6 5l3.6 1L12 2z" />
      <path d="M8.5 12l2.5 2.5 4.5-5" />
    </svg>
  );
}

export function ClockIcon({ className, strokeWidth = 1.8 }: P) {
  return (
    <svg {...base(className)} strokeWidth={strokeWidth}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

export function ShieldIcon({ className, strokeWidth = 1.8 }: P) {
  return (
    <svg {...base(className)} strokeWidth={strokeWidth}>
      <path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5l8-3z" />
      <path d="M8.5 12l2.5 2.5L16 9" />
    </svg>
  );
}

export function ArrowRightIcon({ className, strokeWidth = 1.8 }: P) {
  return (
    <svg {...base(className)} strokeWidth={strokeWidth}>
      <path d="M4 12h16M14 6l6 6-6 6" />
    </svg>
  );
}

export function ArrowLeftIcon({ className, strokeWidth = 1.8 }: P) {
  return (
    <svg {...base(className)} strokeWidth={strokeWidth}>
      <path d="M20 12H4M10 6l-6 6 6 6" />
    </svg>
  );
}

export function PlusIcon({ className, strokeWidth = 2 }: P) {
  return (
    <svg {...base(className)} strokeWidth={strokeWidth}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

export function ChevronRightIcon({ className, strokeWidth = 2 }: P) {
  return (
    <svg {...base(className)} strokeWidth={strokeWidth}>
      <path d="M9 6l6 6-6 6" />
    </svg>
  );
}

export function MailIcon({ className, strokeWidth = 1.8 }: P) {
  return (
    <svg {...base(className)} strokeWidth={strokeWidth}>
      <rect x="3" y="5" width="18" height="14" />
      <path d="M3 7l9 6 9-6" />
    </svg>
  );
}

export function StarIcon({ className, filled = true }: P & { filled?: boolean }) {
  return (
    <svg
      {...base(className)}
      strokeWidth={1.5}
      fill={filled ? "currentColor" : "none"}
    >
      <path d="M12 2.5l2.6 6.3 6.9.5-5.3 4.4 1.7 6.7L12 17.3 6.1 20.9l1.7-6.7L2.5 9.3l6.9-.5L12 2.5z" />
    </svg>
  );
}

export function BuildingIcon({ className, strokeWidth = 1.8 }: P) {
  return (
    <svg {...base(className)} strokeWidth={strokeWidth}>
      <rect x="4" y="3" width="16" height="18" />
      <path d="M8 7h2M14 7h2M8 11h2M14 11h2M8 15h2M14 15h2M10 21v-3h4v3" />
    </svg>
  );
}

export function AlertTriangleIcon({ className, strokeWidth = 1.8 }: P) {
  return (
    <svg {...base(className)} strokeWidth={strokeWidth}>
      <path d="M12 2L22 20H2L12 2z" />
      <path d="M12 9v5M12 17v.5" />
    </svg>
  );
}

export function CheckIcon({ className, strokeWidth = 2 }: P) {
  return (
    <svg {...base(className)} strokeWidth={strokeWidth}>
      <path d="M4 12l5 5L20 6" />
    </svg>
  );
}

export function CheckCircleIcon({ className, strokeWidth = 1.8 }: P) {
  return (
    <svg {...base(className)} strokeWidth={strokeWidth}>
      <circle cx="12" cy="12" r="9" />
      <path d="M7.5 12l3 3 6-6" />
    </svg>
  );
}

export function LoaderIcon({ className }: P) {
  return (
    <svg {...base(className)} strokeWidth={2} className={`${className ?? "h-5 w-5"} animate-spin`}>
      <path d="M12 3v3M21 12h-3M12 21v-3M3 12h3M18.4 5.6l-2.1 2.1M18.4 18.4l-2.1-2.1M5.6 18.4l2.1-2.1M5.6 5.6l2.1 2.1" />
    </svg>
  );
}

export function AlertIcon({ className, strokeWidth = 1.8 }: P) {
  return (
    <svg {...base(className)} strokeWidth={strokeWidth}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 8v5M12 16v.5" />
    </svg>
  );
}

export function MessageIcon({ className, strokeWidth = 1.8 }: P) {
  return (
    <svg {...base(className)} strokeWidth={strokeWidth}>
      <path d="M21 12a8 8 0 0 1-12 7L3 21l2-6a8 8 0 1 1 16-3z" />
    </svg>
  );
}

export function FacebookIcon({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M14 9h3V5h-3c-2.2 0-4 1.8-4 4v2H7v4h3v6h4v-6h3l1-4h-4V9c0-.5.5-1 1-1z" />
    </svg>
  );
}

/* === Service icon resolver === */
export const serviceIconMap = {
  droplets: DropletIcon,
  flame: FlameIcon,
  wind: WindIcon,
  "cloud-rain": CloudRainIcon,
  box: BoxIcon,
  hammer: HammerIcon,
  siren: SirenIcon,
} as const;

export type ServiceIconName = keyof typeof serviceIconMap;
