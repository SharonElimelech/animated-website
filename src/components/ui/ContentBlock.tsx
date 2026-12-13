import type { Block } from "@/lib/articles";

/** Renders one content block of an article or service page. */
export default function ContentBlock({ b }: { b: Block }) {
  if ("tldr" in b)
    return (
      <p className="rounded-2xl border border-gold/30 bg-gold/[0.07] p-5 text-base leading-7 text-ink sm:p-6">
        {b.tldr}
      </p>
    );
  if ("h2" in b)
    return <h2 className="pt-6 font-serif text-2xl font-bold text-gold-soft sm:text-3xl">{b.h2}</h2>;
  if ("ul" in b)
    return (
      <ul className="list-disc space-y-2 ps-6 marker:text-gold">
        {b.ul.map((li) => (
          <li key={li}>{li}</li>
        ))}
      </ul>
    );
  return <p>{b.p}</p>;
}
