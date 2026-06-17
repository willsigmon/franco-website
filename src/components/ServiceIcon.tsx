import {
  Droplets,
  Flame,
  Wind,
  CloudRain,
  Box,
  Hammer,
  Siren,
  type LucideIcon,
} from "lucide-react";

export const serviceIcons: Record<string, LucideIcon> = {
  droplets: Droplets,
  flame: Flame,
  wind: Wind,
  "cloud-rain": CloudRain,
  box: Box,
  hammer: Hammer,
  siren: Siren,
};

export function ServiceIcon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const Icon = serviceIcons[name] ?? Droplets;
  return <Icon className={className} aria-hidden="true" />;
}
