import Market from "../market";
import { notFound } from "next/navigation";
import { generateMetadata, context, schema, readPublic } from "../seo";
export { generateMetadata };
export default async function Page({ params, searchParams }) {
  const path = (await params).path || [];
  const [page, id] = path;
  if (page === "dashboard") {
    if (id && !["user", "seller", "admin"].includes(id)) notFound();
    if (path.length > 5) notFound();
  } else if (["listing", "checkout"].includes(page)) {
    if (!id || path.length !== 2) notFound();
  } else if (
    path.length > 1 ||
    (page &&
      ![
        "login",
        "register",
        "browse",
        "about",
        "contact",
        "sell",
        "categories",
        "terms",
        "unauthorized",
      ].includes(page))
  )
    notFound();
  const meta = await context({params,searchParams});
  if (page === "listing" && meta.item === null) notFound();
  const query = new URLSearchParams();
  for (const [key,value] of Object.entries(meta.query)) {
    if (typeof value === "string") query.set(key,value);
  }
  const [initial, categories] = await Promise.all([
    !page ? readPublic("listings?featured=true") :
      page === "categories" ? readPublic("listings") :
      page === "browse" ? readPublic("listings?" + query) : meta.item,
    !page || page === "browse" || page === "categories" ? readPublic("categories") : undefined,
  ]);
  const structured = schema(meta);
  return <>
    {structured && <script type="application/ld+json" dangerouslySetInnerHTML={{
      __html: JSON.stringify(structured).replace(/</g, "\\u003c")
    }} />}
    <Market path={path} initial={initial} categories={categories} initialQuery={query.toString()} />
  </>;
}
