import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import MainLayout from "@/components/layout/MainLayout";
import { getArticle, readingMinutes, visibleArticles } from "@/lib/articles";
import ContentBlock from "@/components/ui/ContentBlock";
import { breadcrumbLd, ldHtml } from "@/lib/jsonld";
import { SITE, telLink, whatsappLink } from "@/lib/site";
import { getService } from "@/lib/services";

type Props = { params: Promise<{ slug: string }> };

// Pages render on demand too (OpenNext here has no incremental cache for prebuilt pages);
// unknown slugs and drafts still 404 via notFound() below.
export function generateStaticParams() {
  return visibleArticles().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = getArticle((await params).slug);
  if (!a) return {};
  const url = `/articles/${a.slug}`;
  return {
    title: `${a.title} | עו"ד הדר אלימלך`,
    description: a.description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: a.title,
      description: a.description,
      url,
      locale: "he_IL",
      publishedTime: a.date,
      images: ["/og.png"],
    },
  };
}

export default async function ArticlePage({ params }: Props) {
  const a = getArticle((await params).slug);
  if (!a) notFound();

  const url = `${SITE.url}/articles/${a.slug}`;
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: a.title,
        description: a.description,
        datePublished: a.date,
        dateModified: a.updated ?? a.date,
        inLanguage: "he",
        image: `${SITE.url}/og.png`,
        mainEntityOfPage: url,
        author: { "@id": `${SITE.url}/#hadar` },
        publisher: { "@id": `${SITE.url}/#office` },
      },
      breadcrumbLd([
        ["דף הבית", SITE.url],
        ["מאמרים", `${SITE.url}/articles`],
        [a.title, url],
      ]),
    ],
  };
  const more = visibleArticles().filter((x) => x.slug !== a.slug);
  const related = (a.services ?? []).map(getService).filter((s) => s !== undefined);

  return (
    <MainLayout>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldHtml(ld) }} />
      <article className="mx-auto max-w-3xl px-4 pb-24 pt-28 sm:px-6 lg:pt-36">
        <div className="glass-dark rounded-[2rem] p-6 sm:p-12">
          <nav aria-label="פירורי לחם" className="text-sm text-muted">
            <Link href="/" className="hover:text-gold">דף הבית</Link>
            <span className="mx-2">/</span>
            <Link href="/articles" className="hover:text-gold">מאמרים</Link>
          </nav>

          <h1 className="mt-5 font-serif text-3xl font-bold leading-tight text-ink sm:text-5xl">
            {a.title}
          </h1>
          <p className="mt-4 text-sm text-muted">
            עו&quot;ד הדר אלימלך · {new Date(a.date).toLocaleDateString("he-IL")}
            {a.updated && a.updated !== a.date && <> · עודכן {new Date(a.updated).toLocaleDateString("he-IL")}</>} · {readingMinutes(a)} דקות קריאה
          </p>

          <div className="mt-10 space-y-6 text-lg leading-8 text-ink/90">
            {a.blocks.map((b, i) => (
              <ContentBlock key={i} b={b} />
            ))}
          </div>

          {/* CTA */}
          <div className="mt-12 rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
            <p className="font-serif text-xl font-bold text-ink">רוצים לבדוק מה נכון במקרה שלכם?</p>
            <p className="mt-2 text-ink/80">פגישת ייעוץ ראשונה ללא התחייבות, בדיסקרטיות מלאה.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={telLink} dir="ltr" className="gold-bg rounded-full px-7 py-3.5 text-sm font-bold text-obsidian">
                {SITE.phone}
              </a>
              <a
                href={whatsappLink(`שלום, קראתי את המאמר "${a.title}" ואשמח לייעוץ`)}
                className="rounded-full border border-white/35 px-7 py-3.5 text-sm font-medium text-ink hover:border-gold/60"
              >
                וואטסאפ
              </a>
              <Link href="/#calculator" className="rounded-full px-4 py-3.5 text-sm text-ink/90 underline-offset-4 hover:text-gold hover:underline">
                השאירו פרטים לבדיקה
              </Link>
            </div>
          </div>

          <p className="mt-10 text-sm leading-6 text-muted">
            המידע במאמר הוא מידע כללי ואינו מהווה ייעוץ משפטי או תחליף לו. כל מקרה נבחן לגופו.
          </p>

          <div className="mt-6 text-sm text-muted">
            <p className="font-bold text-ink/80">מקורות</p>
            <ul className="mt-2 space-y-1">
              {a.sources.map((s) => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:text-gold hover:underline">
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {related.length > 0 && (
            <div className="mt-12 border-t border-white/10 pt-8">
              <p className="font-serif text-xl font-bold text-ink">תחומי עיסוק קשורים</p>
              <ul className="mt-4 space-y-3">
                {related.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/${s.slug}`} className="text-gold-soft underline-offset-4 hover:underline">
                      {s.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {more.length > 0 && (
            <div className="mt-12 border-t border-white/10 pt-8">
              <p className="font-serif text-xl font-bold text-ink">מאמרים נוספים</p>
              <ul className="mt-4 space-y-3">
                {more.map((m) => (
                  <li key={m.slug}>
                    <a href={`/articles/${m.slug}`} className="text-gold-soft underline-offset-4 hover:underline">
                      {m.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </article>
    </MainLayout>
  );
}
