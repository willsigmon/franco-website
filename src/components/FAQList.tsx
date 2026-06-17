import { PlusIcon } from "@/components/icons";

type FAQ = { q: string; a: string };

export function FAQList({ items }: { items: FAQ[] }) {
  return (
    <div className="divide-y divide-navy-800 border border-navy-800 bg-navy-900/30">
      {items.map((f, i) => (
        <details key={i} className="group p-5 sm:p-6">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-bold text-white marker:content-['']">
            <span className="pr-4">{f.q}</span>
            <span
              aria-hidden="true"
              className="ml-auto flex h-7 w-7 shrink-0 items-center justify-center border border-copper-500/50 text-copper-300 transition group-open:rotate-45 group-open:bg-copper-500/10"
            >
              <PlusIcon className="h-3.5 w-3.5" strokeWidth={2.5} />
            </span>
          </summary>
          <p className="mt-3 prose-quiet">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
