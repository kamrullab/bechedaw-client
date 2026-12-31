export const conditions = ["Like new", "Used", "New", "Refurbished"];
export default function Filters({ cats, query, count }) {
  let params = new URLSearchParams(query);
  return (
    <>
      <form className="filters">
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
      <div className="flex gap-3 my-4">
        {Array.from({ length: Math.ceil(count / 8) }, (_, i) => {
          params.set("page", i + 1);
          return (
            <a className="btn" href={"?" + params} key={i}>
              {i + 1}
            </a>
          );
        })}
      </div>
    </>
  );
}
