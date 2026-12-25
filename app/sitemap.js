import {site, pages, readPublic} from "./seo";
export const dynamic = "force-dynamic";
export default async function sitemap() {
  const urls = new Set(Object.keys(pages).map(key=>site+"/"+key));
  const categories = await readPublic("categories");
  for(const c of categories || []) urls.add(site+"/browse?category="+encodeURIComponent(c.name));
  for(let page=1; page<=6250;page++){
    const result=await readPublic("listings?page="+page);
    if(!result) throw Error("Catalog temporarily unavailable");
    for(const item of result.items) urls.add(site+"/listing/"+encodeURIComponent(item._id));
    if(!result.items.length || page*8>=result.count) break;
  }
  return [...urls].slice(0,50000).map(url=>({url}));
}
