import Link from "next/link";
import MainLayout from "@/components/layout/MainLayout";
import ContentBlock from "@/components/ui/ContentBlock";
import type { Block } from "@/lib/articles";

/** Shared shell for the privacy policy and accessibility statement pages. */
export default function LegalPage({ title, updated, blocks }: { title: string; updated: string; blocks: Block[] }) {
  return (
    <MainLayout>
      <article className="mx-auto max-w-3xl px-4 pb-24 pt-28 sm:px-6 lg:pt-36">
        <div className="glass-dark rounded-[2rem] p-6 sm:p-12">
          <nav aria-label="פירורי לחם" className="text-sm text-muted">
            <Link href="/" className="hover:text-gold">דף הבית</Link>
            <span className="mx-2">/</span>
            <span>{title}</span>
          </nav>
          <h1 className="mt-5 font-serif text-3xl font-bold leading-tight text-ink sm:text-5xl">{title}</h1>
          <p className="mt-4 text-sm text-muted">עודכן לאחרונה: {new Date(updated).toLocaleDateString("he-IL")}</p>
          <div className="mt-10 space-y-6 text-lg leading-8 text-ink/90">
            {blocks.map((b, i) => (
              <ContentBlock key={i} b={b} />
            ))}
          </div>
        </div>
      </article>
    </MainLayout>
  );
}
