import { money } from "./api";
const labels = {
  _id: "ID",
  createdAt: "Created",
  isBanned: "Banned",
  active: "Active",
  status: "Status",
  featured: "Featured",
  paymentStatus: "Payment",
  orderId: "Order ID",
  transactionId: "Transaction ID",
  sellerId: "Seller ID",
  buyerId: "Buyer ID",
  rating: "Rating",
  price: "Price",
  amount: "Total",
  businessName: "Business",
  businessDescription: "About the business",
  sellerStatus: "Seller status",
  phone: "Phone",
  email: "Email",
  address: "Address",
  category: "Category",
  condition: "Condition",
  location: "Location",
  views: "Views",
  description: "Description",
  sellerName: "Seller",
  buyerName: "Buyer",
  method: "Method",
  comment: "Comment",
  reviewedAt: "Reviewed",
  listingId: "Listing ID",
  reviewerId: "Reviewer ID",
  sellerDeliveredAt: "Delivery reported",
};
function display(k, v) {
  if (k.endsWith("At"))
    return new Date(v).toLocaleString("en-GB", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  if (["price", "amount"].includes(k)) return money(v);
  if (typeof v === "boolean") return v ? "Yes" : "No";
  if (k === "rating") return "★".repeat(v);
  return String(v);
}
export function Record({ x, section }) {
  const img = x.listingSnapshot?.image || x.images?.[0] || x.image;
  return (
    <>
      <div className="recordTitle">
        {img && <img alt="" src={img} />}
        <div>
          <small>
            {section === "payments"
              ? "Stripe · Sandbox"
              : section === "orders" || section === "sales"
                ? "Order"
                : x.category || x.role || section}
          </small>
          <h3>
            {x.title ||
              x.name ||
              x.businessName ||
              x.buyerName ||
              x.comment ||
              "Record"}
          </h3>
        </div>
        {(x.status || x.sellerStatus) && (
          <span className="badge badge-outline">
            {x.status || x.sellerStatus}
          </span>
        )}
      </div>
      <dl className="recordFacts">
        {Object.entries({ ...x, ...x.listingSnapshot })
          .filter(
            ([k, v]) =>
              labels[k] &&
              v != null &&
              v !== "" &&
              k !== "status" &&
              k !== "sellerStatus" &&
              !(k === "comment" && !x.title),
          )
          .map(([k, v]) => (
            <div key={k}>
              <dt>{labels[k]}</dt>
              <dd>{display(k, v)}</dd>
            </div>
          ))}
      </dl>
    </>
  );
}
export function Moderation({ section, x, send }) {
  const account = x.isBanned ? ["unban"] : ["ban"];
  const actions =
    {
      users:
        x.role === "admin"
          ? []
          : [
              ...account,
              ...(x.role === "user" && !x.isBanned ? ["promote"] : []),
            ],
      sellers: [
        ...account,
        ...(x.sellerStatus === "pending" ? ["approve", "reject"] : []),
      ],
      sellerApplications: x.status === "pending" ? ["approve", "reject"] : [],
      listings: ["sold", "removed", "reserved"].includes(x.status)
        ? []
        : [
            ...(x.status === "approved"
              ? [x.featured ? "unfeature" : "feature"]
              : ["approved"]),
            ...(x.status === "pending" ? ["rejected"] : []),
            "removed",
          ],
      categories: ["delete category"],
      reviews: x.removed ? [] : ["delete review"],
    }[section] || [];
  return actions.map((action) => {
    const text =
      {
        approved: "Approve",
        rejected: "Reject",
        removed: "Remove",
        promote: "Promote to seller",
        ban: section === "sellers" ? "Suspend seller" : "Ban",
        unban: "Restore access",
      }[action] || action;
    return (
      <button
        key={action}
        className="btn capitalize"
        onClick={() =>
          confirm(text + " · " + (x.title || x.name || x._id) + "?") &&
          send("admin", { action, id: x._id })
        }
      >
        {text}
      </button>
    );
  });
}
