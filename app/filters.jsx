import { useState } from "react";
import { Search, SlidersHorizontal, ArrowUpDown } from "lucide-react";

export const conditions = ["Like new", "Used", "New", "Refurbished"];
export default function Filters({ cats, query, count }) {
  const params = new URLSearchParams(query);

  const active = ["condition", "location", "min", "max"].filter(k => params.get(k)).length;
  const [expanded, expand] = useState(active > 0);
  const value = key => params.get(key) || "";
  return (
    <>
      <form className="catalogTools" key={query + cats.length}
        onSubmit={e => {
          const { min, max } = e.currentTarget.elements;
          if (max.value && Number(min.value) > Number(max.value)) {
            e.preventDefault();
            expand(true);
            max.setCustomValidity("Maximum must be at least the minimum");
            requestAnimationFrame(() => max.reportValidity());
          }
        }}
        onInput={e => e.currentTarget.elements.max.setCustomValidity("")}
      >
        <label className="catalogQuery">
          <Search size={19} />
          <input type="search" name="q" defaultValue={value("q")} aria-label="Search listings" placeholder="What are you looking for?" />
        </label>
        <select name="category" aria-label="Category" defaultValue={value("category")}>
          <option value="">All categories</option>
          {cats.map(c => <option key={c.name}>{c.name}</option>)}
        </select>
        <button className="filterToggle" type="button" aria-expanded={expanded} aria-controls="moreFilters"
          onClick={e => {
            const { min, max } = e.currentTarget.form.elements;
            if (expanded && max.value && Number(min.value) > Number(max.value)) {
              max.setCustomValidity("Maximum must be at least the minimum");
            }
            if (!expanded || e.currentTarget.form.reportValidity()) expand(!expanded);
          }}>
          <SlidersHorizontal size={17} /> Filters {active || ""}
        </button>
        <button className="button">Search</button>
        <div id="moreFilters" hidden={!expanded}>
          <label>Location<input name="location" placeholder="City or area" defaultValue={value("location")} /></label>
          <label>Condition<select name="condition" defaultValue={value("condition")}>
            <option value="">Any condition</option>
            {conditions.map(x => <option key={x}>{x}</option>)}
          </select></label>
          {["min","max"].map((k,i) => (
            <label key={k}>{i ? "Max price (৳)" : "Min price (৳)"}
              <input name={k} type="number" min="0" step="any" placeholder={i ? "No limit" : "0"} defaultValue={value(k)} />
            </label>
          ))}
        </div>
        <div className="catalogResults">
          <b>{count ?? 0} results</b>
          <a href="/browse">Clear filters</a>
          <label><ArrowUpDown size={15} />
            <select name="sort" aria-label="Sort listings" defaultValue={value("sort")}
              onChange={e => e.target.form.requestSubmit()}>
              <option value="">Newest</option>
              <option value="low">Lowest price</option>
              <option value="high">Highest price</option>
              <option value="popular">Most viewed</option>
            </select>
          </label>
        </div>
      </form>
    </>
  );
}

export function Pages({query, count}) {
  const params = new URLSearchParams(query);
  const current = Number(params.get("page") || 1);
  return (
    <>
      {count > 8 && <div className="catalogPages" role="navigation" aria-label="Listing pages">
        {Array.from({ length: Math.ceil(count / 8) }, (_, i) => {
          params.set("page", i + 1);
          return <a aria-current={current === i+1 ? "page" : undefined} href={"?" + params} key={i}>{i+1}</a>;
        })}
      </div>}
    </>
  );
}
