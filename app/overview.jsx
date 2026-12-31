import { money } from "./api";
function Trend({ label, rows }) {
  if (!Array.isArray(rows)) return null;
  return (
    <article>
      <h3>{label}</h3>
      {!rows.length && <small>No activity yet</small>}
      {rows.map((row) => (
        <div
          key={row._id}
          className="flex justify-between items-center gap-2 my-3"
        >
          <span>{row._id}</span>
          <meter
            min="0"
            max={Math.max(...rows.map((r) => r.count), 1)}
            value={row.count}
          />
          <b>{row.count}</b>
        </div>
      ))}
    </article>
  );
}
export default function Overview({ data, me, seller }) {
  const stats =
    data.analytics ||
    Object.fromEntries(
      Object.entries(data)
        .filter(([k]) => !["inventory", "months"].includes(k))
        .map(([k, v]) => [k, v.length]),
    );
  const recent = seller ? data.sales : data.orders;
  return (
    <>
      <div className="cards">
        {Object.entries(stats)
          .filter(([, v]) => typeof v === "number")
          .map(([k, v]) => (
            <article key={k}>
              <small className="capitalize">
                {k === "revenue" && me.role !== "admin" && !seller
                  ? "Amount spent"
                  : k
                      .replace("awaitingShipment", "To ship")
                      .replace("pendingApplications", "Pending applications")}
              </small>
              <h3>{k === "revenue" ? money(v) : v}</h3>
            </article>
          ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-2 my-5">
        <Trend
          label="Payments by month (BDT)"
          rows={data.months.map((m) => ({ ...m, count: m.total }))}
        />
        <Trend label="Monthly orders" rows={stats.orderTrend} />
        <Trend label="Listing status" rows={data.inventory} />
        <Trend label="Top categories" rows={data.analytics?.categories || data.categories?.map(({name}) => ({
          _id: name,
          count: data.listings.filter(item => item.category === name).length,
        }))} />
        <Trend label="Monthly listings" rows={stats.listingTrend} />
        <Trend label="Applications" rows={stats.applications} />
        <Trend label="Seller approvals" rows={stats.approvals} />
      </div>
      <article>
        <h3>Recent orders</h3>
        {recent.slice(0, 4).map((x) => (
          <p key={x._id}>
            {x.title} · {money(x.amount)} · {x.status}
          </p>
        ))}
        {!recent.length && "No orders yet"}
      </article>
      <article>
        <h3>Recent reviews</h3>
        {(data.feedback || data.reviews).slice(0, 4).map((x) => (
          <p key={x._id}>
            {x.rating} ★ · {x.comment}
          </p>
        ))}
        {!(data.feedback || data.reviews).length && "No reviews yet"}
      </article>
    </>
  );
}
