/** Schema.org helpers shared by page templates. */

/** Safe string for <script type="application/ld+json"> (no "</script>" breakout). */
export const ldHtml = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");

/** BreadcrumbList from ordered [name, absolute url] pairs. */
export const breadcrumbLd = (items: [name: string, url: string][]) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map(([name, item], i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    item,
  })),
});
