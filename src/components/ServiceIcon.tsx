import { serviceIconMap, type ServiceIconName } from "@/components/icons";

export function ServiceIcon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const Icon = serviceIconMap[name as ServiceIconName] ?? serviceIconMap.droplets;
  return <Icon className={className ?? "h-6 w-6"} />;
}
