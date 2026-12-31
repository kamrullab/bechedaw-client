import { cache } from "react";

export const site = "https://bechedaw-kamrullab.vercel.app";
export const pages = {
  "": ["Buy & Sell Second-Hand Goods in Bangladesh", "Find pre-owned electronics, furniture, bikes and more near you. Browse local listings or give your belongings a second life on Bechedaw."],
  browse: ["Browse Second-Hand Goods in Bangladesh", "Compare local listings by price, condition and location. Discover used phones, laptops, furniture and everyday essentials in Bangladesh."],
  categories: ["Shop by Category", "Explore electronics, furniture, fashion, vehicles, books and appliances from sellers across Bangladesh."],
  about: ["About Bechedaw", "Learn how Bechedaw connects buyers and sellers in Bangladesh to keep useful goods in circulation."],
  contact: ["Contact Bechedaw", "Get help with Bechedaw, report an issue or send feedback to the marketplace maintainer."],
  terms: ["Marketplace Terms", "Read Bechedaw's rules for listing items, protecting your account and using the test checkout."],
};

const origin = process.env.API_URL || (process.env.NODE_ENV === "development"
  ? "http://127.0.0.1:4000" : "https://bechedaw-api-kamrullab.vercel.app");

export const readPublic = cache(async (path) => {
  try {
    const res = await fetch(origin + "/api/" + path, {
      cache: "no-store", signal: AbortSignal.timeout(5000),
    });
    if (res.status === 404) return null;
    if (res.ok) return await res.json();
  } catch {
    // The browser retries if the public API is temporarily unavailable.
  }
  return undefined;
});

export function imageUrl(src) {
  if (src?.startsWith("/") && !src.startsWith("//")) return site + src;
  if (/^https:\/\//i.test(src)) return src;
  return site + "/og.jpg";
}

export async function context({ params, searchParams }) {
  const [page = "", id] = (await params).path || [];
  const query = await searchParams;
  const item = page === "listing" && id ? await readPublic("listings/" + encodeURIComponent(id)) : undefined;
  const category = page === "browse" && typeof query.category === "string" &&
    (await readPublic("categories"))?.some(c => c.name === query.category) ? query.category : "";
  const canonical = site + "/" + (item ? "listing/" + encodeURIComponent(id) : page) +
    (category ? "?category=" + encodeURIComponent(category) : "");
  return { page, item, category, canonical, query };
}

export async function generateMetadata(props) {
  const { page, item, category, canonical, query } = await context(props);
  const entry = Object.hasOwn(pages, page) && pages[page];
  if (!entry && !item) {
    const label = {login:"Sign in",register:"Register",sell:"Start selling",dashboard:"Dashboard",checkout:"Checkout"}[page];
    return { title: (typeof label === "string" ? label : "Page unavailable") + " | Bechedaw", robots: { index:false, follow:false } };
  }
  const [heading, description] = item
    ? [item.title + " in " + item.location, [item.condition, "BDT " + item.price, item.description].join(". ").slice(0, 160)]
    : category ? [category + " for Sale in Bangladesh", "Browse local " + category.toLowerCase() + " listings on Bechedaw. Compare prices, locations and item condition."] : entry;
  const title = heading + " | Bechedaw";
  const url = imageUrl(item?.images?.[0]);
  const filtered = page === "browse" && Object.keys(query).some(key => key !== "category" || !category);
  return {
    title, description, alternates: { canonical },
    robots: { index: !filtered, follow:true, googleBot: { index: !filtered, follow:true, "max-image-preview":"large" } },
    openGraph: { title, description, url:canonical, type:"website", siteName:"Bechedaw", locale:"en_BD",
      images:[{url, alt:item?.title || "Bechedaw | Buy and sell across Bangladesh", ...(url === site + "/og.jpg" ? {width:1200,height:630} : {})}] },
    twitter: { card:"summary_large_image", title, description, images:[url] },
  };
}

export function schema({page, item, canonical, category}) {
  if (!page) return { "@context":"https://schema.org", "@type":"WebSite", name:"Bechedaw", url:site };
  if (!item && !Object.hasOwn(pages,page)) return null;
  const crumbs = [["Home",site]];
  if (item || category) crumbs.push(["Browse",site+"/browse"]);
  crumbs.push([item?.title || category || pages[page][0],canonical]);
  const graph = [{ "@type":"BreadcrumbList", itemListElement:crumbs.map(([name,item],i)=>({
    "@type":"ListItem", position:i+1, name, item
  })) }];
  if (item) graph.push({ "@type":"Product", name:item.title, description:item.description,
    category:item.category, image:item.images.map(imageUrl),
    ...(!item.isSample && {offers:{ "@type":"Offer", url:canonical, price:item.price, priceCurrency:"BDT",
      itemCondition:"https://schema.org/"+(item.condition==="New"?"NewCondition":item.condition==="Refurbished"?"RefurbishedCondition":"UsedCondition")
    }})
  });
  return {"@context":"https://schema.org","@graph":graph};
}
