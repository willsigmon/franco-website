import { ChevronRightIcon } from "@/components/icons";
import Link from "next/link";

export type Crumb = { label: string; href?: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-[11px] font-bold uppercase tracking-[0.18em]">
      <ol className="flex flex-wrap items-center gap-1 text-navy-400">
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li key={`${item.label}-${i}`} className="flex items-center gap-1">
              {item.href && !last ? (
                <Link href={item.href} className="transition hover:text-copper-300">
                  {item.label}
                </Link>
              ) : (
                <span className={last ? "text-copper-300" : ""} aria-current={last ? "page" : undefined}>
                  {item.label}
                </span>
              )}
              {!last && <ChevronRightIcon className="h-3 w-3 text-navy-700" />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
