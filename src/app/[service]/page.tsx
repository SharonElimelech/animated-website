import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import MainLayout from "@/components/layout/MainLayout";
import ContentBlock from "@/components/ui/ContentBlock";
import { getService, visibleServices } from "@/lib/services";
import { visibleArticles } from "@/lib/articles";
import { breadcrumbLd, ldHtml } from "@/lib/jsonld";
import { SITE, telLink, whatsappLink } from "@/lib/site";

type Props = { params: Promise<{ service: string }> };

// Same publishing model as articles: unknown slugs and drafts 404 via notFound().
export function generateStaticParams() {
  return visibleServices().map((s) => ({ service: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getService((await params).service);
  if (!s) return {};
  const url = `/${s.slug}`;
  return {
    title: `${s.metaTitle} | הדר אלימלך`,
    description: s.description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      title: s.title,
      description: s.description,
      url,
      locale: "he_IL",
      images: ["/og.png"],
    },
  };
}

export default async function ServicePage({ params }: Props) {
  const s = getService((await params).service);
  if (!s) notFound();

  const url = `${SITE.url}/${s.slug}`;
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: s.name,
        serviceType: s.name,
        description: s.description,
        url,
        provider: { "@id": `${SITE.url}/#office` },
        areaServed: { "@type": "Country", name: "Israel" },
        availableLanguage: "he",
      },
      {
        "@type": "FAQPage",
        mainEntity: s.faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      breadcrumbLd([
        ["דף הבית", SITE.url],
        [s.name, url],
      ]),
    ],
  };
  const related = visibleArticles().filter((a) => s.related.includes(a.slug));
  const others = visibleServices().filter((x) => x.slug !== s.slug);

  return (
    <MainLayout>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldHtml(ld) }} />
      <article className="mx-auto max-w-3xl px-4 pb-24 pt-28 sm:px-6 lg:pt-36">
        <div className="glass-dark rounded-[2rem] p-6 sm:p-12">
          <nav aria-label="פירורי לחם" className="text-sm text-muted">
            <Link href="/" className="hover:text-gold">דף הבית</Link>
            <span className="mx-2">/</span>
            <span>{s.name}</span>
          </nav>

          <h1 className="mt-5 font-serif text-3xl font-bold leading-tight text-ink sm:text-5xl">{s.title}</h1>
          <p className="mt-4 text-sm text-muted">
            עו&quot;ד הדר אלימלך · {SITE.address} · ייעוץ בכל הארץ
          </p>

          <div className="mt-10 space-y-6 text-lg leading-8 text-ink/90">
            {s.blocks.map((b, i) => (
              <ContentBlock key={i} b={b} />
            ))}
          </div>

          {/* FAQ: answers are plain HTML (not collapsed) so readers and crawlers both see them. */}
          <section className="mt-12">
            <h2 className="font-serif text-2xl font-bold text-gold-soft sm:text-3xl">שאלות נפוצות</h2>
            <dl className="mt-6 space-y-6">
              {s.faq.map((f) => (
                <div key={f.q}>
                  <dt className="text-lg font-bold text-ink">{f.q}</dt>
                  <dd className="mt-2 text-base leading-7 text-ink/85">{f.a}</dd>
                </div>
              ))}
            </dl>
          </section>

          <div className="mt-12 rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
            <p className="font-serif text-xl font-bold text-ink">רוצים לבדוק מה נכון במקרה שלכם?</p>
            <p className="mt-2 text-ink/80">פגישת ייעוץ ראשונה ללא עלות וללא התחייבות, בדיסקרטיות מלאה.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={telLink} dir="ltr" className="gold-bg rounded-full px-7 py-3.5 text-sm font-bold text-obsidian">
                {SITE.phone}
              </a>
              <a
                href={whatsappLink(`שלום, אשמח לייעוץ בנושא ${s.name}`)}
                className="rounded-full border border-white/35 px-7 py-3.5 text-sm font-medium text-ink hover:border-gold/60"
              >
                וואטסאפ
              </a>
              <Link href="/#calculator" className="rounded-full px-4 py-3.5 text-sm text-ink/90 underline-offset-4 hover:text-gold hover:underline">
                בדיקת זכאות חינם
              </Link>
            </div>
          </div>

          <p className="mt-10 text-sm leading-6 text-muted">
            המידע בעמוד הוא מידע כללי ואינו מהווה ייעוץ משפטי או תחליף לו. כל מקרה נבחן לגופו.
          </p>

          {(related.length > 0 || others.length > 0) && (
            <div className="mt-12 grid gap-8 border-t border-white/10 pt-8 sm:grid-cols-2">
              {related.length > 0 && (
                <div>
                  <p className="font-serif text-xl font-bold text-ink">מאמרים בנושא</p>
                  <ul className="mt-4 space-y-3">
                    {related.map((a) => (
                      <li key={a.slug}>
                        <a href={`/articles/${a.slug}`} className="text-gold-soft underline-offset-4 hover:underline">
                          {a.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {others.length > 0 && (
                <div>
                  <p className="font-serif text-xl font-bold text-ink">תחומים נוספים</p>
                  <ul className="mt-4 space-y-3">
                    {others.map((o) => (
                      <li key={o.slug}>
                        <a href={`/${o.slug}`} className="text-gold-soft underline-offset-4 hover:underline">
                          {o.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      </article>
    </MainLayout>
  );
}
