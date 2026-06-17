type FAQ = { q: string; a: string };

export function FAQList({ items }: { items: FAQ[] }) {
  return (
    <div className="divide-y divide-navy-800 overflow-hidden rounded-2xl border border-navy-800 bg-navy-900/50">
      {items.map((f, i) => (
        <details key={i} className="group p-5 sm:p-6">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-white marker:content-['']">
            {f.q}
            <span
              aria-hidden="true"
              className="ml-auto flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-copper-500/40 text-copper-300 transition group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <p className="mt-3 prose-quiet">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
