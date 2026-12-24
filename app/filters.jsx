export const conditions = ["Like new", "Used", "New", "Refurbished"];
export default function Filters({ cats, query, count }) {
  let params = new URLSearchParams(query);
  const current = Number(params.get("page") || 1);
  return (
    <>
      <form
        key={query + cats.length}
        className="filters"
        onSubmit={(e) => {
          const { min, max } = e.currentTarget.elements;
          if (max.value && Number(min.value) > Number(max.value)) {
            e.preventDefault();
            max.setCustomValidity("Maximum must be at least the minimum");
            max.reportValidity();
          }
        }}
        onInput={(e) => e.currentTarget.elements.max.setCustomValidity("")}
      >
        {["q", "location", "min", "max"].map((k, i) => (
          <input
            key={k}
            name={k}
            type={i > 1 ? "number" : "text"}
            min="0"
            defaultValue={params.get(k) || ""}
            placeholder={["Search listings", "Location", "Min ৳", "Max ৳"][i]}
          />
        ))}
        {Object.entries({
          category: cats.map((x) => x.name),
          condition: conditions,
          sort: ["low", "high", "popular"],
        }).map(([k, opts]) => (
          <select key={k} name={k} defaultValue={params.get(k) || ""}>
            <option value="">{k === "sort" ? "Newest" : "Any " + k}</option>
            {opts.map((x) => (
              <option key={x} value={x}>
                {{
                  low: "Lowest price",
                  high: "Highest price",
                  popular: "Most viewed",
                }[x] || x}
              </option>
            ))}
          </select>
        ))}
        <button className="button">Search</button>
      </form>
      <div className="flex flex-wrap items-center gap-3 my-4">
        <a href="/browse">Clear filters</a>
        <span>{count ?? 0} results</span>
        {Array.from({ length: Math.ceil(count / 8) }, (_, i) => {
          params.set("page", i + 1);
          return (
            <a
              aria-current={current === i + 1 ? "page" : undefined}
              className={current === i + 1 ? "btn btn-success" : "btn"}
              href={"?" + params}
              key={i}
            >
              {i + 1}
            </a>
          );
        })}
      </div>
    </>
  );
}
