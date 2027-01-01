import { useState, useEffect } from "react";
import { Form, Editor } from "./editor";
import { api, money } from "./api";
import Overview from "./overview";
import OrderActions from "./order-actions";
import { Record, Moderation } from "./record";
import Info from "./info";
import Cards from "./cards";
export default function Dashboard({ me, path, cats, run }) {
  let [failed, fail] = useState(false),
    [data, set] = useState(),
    [status, filter] = useState(""),
    [sort, orderBy] = useState("newest"),
    [date, pick] = useState(""),
    [payment, paid] = useState(""),
    [documentView, showDocument] = useState(null),
    [q, search] = useState(""),
    admin = me.role === "admin",
    seller = me.sellerStatus === "approved",
    role = seller ? "seller" : admin ? "admin" : "user";
  useEffect(() => {
    if (
      (path[2] === "become-seller" && seller) ||
      (!path[1] && path[0] === "dashboard")
    ) {
      location.replace("/dashboard/" + role);
      return;
    }
    run(async () => {
      try {
        set(await api("dashboard", null, true));
      } catch (e) {
        fail(true);
        throw e;
      }
    });
  }, []);
  function send(url, body) {
    run(async () => {
      await api(url, body, true);
      sessionStorage.setItem("notice", "Changes saved");
      if (url === "inventory" || url === "apply")
        location.href = "/dashboard/" + role + (seller ? "/listings" : "");
      else location.reload();
    });
  }
  if (failed)
    return (
      <article className="panel">
        <h3>Dashboard unavailable</h3>
        <button className="btn" onClick={() => location.reload()}>
          Retry
        </button>
        <a href="/">Return home</a>
      </article>
    );
  if (!data) return <div className="skeleton h-60" />;
  let [, area, key = "overview", id] = path;
  if (key === "purchases" && seller) key = "orders";
  if (key === "transactions" && admin) key = "payments";
  if (key === "become-seller" && seller) key = "overview";
  if (area === "seller" && me.sellerStatus === "pending")
    return (
      <article className="panel">
        <h2>Application pending</h2>
        <p>We will notify you when your application has been reviewed.</p>
        <a href="/dashboard/user">Buyer dashboard</a>
      </article>
    );
  if (area && area !== role && !(area === "user" && seller))
    return <Info page="unauthorized" />;
  let tabs = [
    "overview",
    ...Object.keys(data).filter(
      (k) => !["months", "inventory", "analytics"].includes(k),
    ),
    ...(me._id === "preview" ? [] : ["profile"]),
    ...(!seller && !admin && me._id !== "preview" ? ["become-seller"] : []),
  ];
  if (!tabs.includes(key)) return <Info page="unauthorized" />;
  const labels = {
    overview: "Overview",
    sellerApplications: "Applications",
    orders: seller ? "My purchases" : admin ? "Orders" : "My orders",
    payments: admin ? "Transactions" : "Payments",
    listings: seller ? "My listings" : "Listings",
    feedback: "Seller feedback",
    "become-seller": "Become a seller",
    sales: "My sales",
  };
  const visible = Array.isArray(data[key])
    ? data[key]
        .filter(
          (x) =>
            (!status || status === (x.status || x.sellerStatus)) &&
            (!payment || payment === x.paymentStatus) &&
            (!date || x.createdAt?.startsWith(date)) &&
            (!id || x._id === id) &&
            JSON.stringify(x).toLowerCase().includes(q),
        )
        .sort((a, b) =>
          sort === "price"
            ? a.price - b.price
            : (sort === "oldest" ? 1 : -1) *
              (new Date(a.createdAt) - new Date(b.createdAt)),
        )
    : [];
  if (
    id &&
    key === "listings" &&
    seller &&
    id !== "create" &&
    !data.listings.some((x) => x._id === id)
  )
    return <Info page="missing" />;
  if (id && key === "orders" && !data.orders.some((x) => x._id === id))
    return <Info page="missing" />;
  return (
    <div className="dashboard grid md:grid-cols-[210px_minmax(0,1fr)] gap-6">
      <section>
        {me.image && (
          <img
            src={me.image}
            alt=""
            className="rounded-full w-16 h-16 object-cover"
          />
        )}
        <h3>{me.name}</h3>
        {role} · {me.sellerStatus}
        <div className="flex flex-wrap md:flex-col gap-2 my-6">
          {tabs.map((k) => (
            <a
              className={"btn capitalize " + (k === key ? "btn-success" : "")}
              key={k}
              href={
                "/dashboard/" +
                role +
                "/" +
                (k === "overview"
                  ? ""
                  : seller && k === "orders"
                    ? "purchases"
                    : admin && k === "payments"
                      ? "transactions"
                      : k)
              }
            >
              {labels[k] || k}
            </a>
          ))}
        </div>
      </section>
      <section className="min-w-0">
        <h2 className="capitalize">
          {id === "create"
            ? "New listing"
            : id && key === "listings"
              ? "Edit listing"
              : id
                ? "Order details"
                : labels[key] || key}
        </h2>
        {me.sellerStatus === "pending" && (
          <p className="alert">
            Your seller application is awaiting review. You can still shop as a
            buyer.
          </p>
        )}
        {me._id === "preview" && (
          <p className="alert">
            Evaluation preview · Sample records are read-only.
          </p>
        )}
        {me.notifications?.length > 0 && (
          <details className="my-3">
            <summary>Notifications ({me.notifications.length})</summary>
            {me.notifications.map((n, i) => (
              <p key={i}>
                {new Date(n.createdAt).toLocaleDateString()} · {n.message}
              </p>
            ))}
          </details>
        )}
        {key === "overview" ? (
          <Overview {...{ data, me, seller }} />
        ) : key === "profile" ? (
          <Form
            fields={
              "name image phone address" +
              (seller ? " businessName businessDescription" : "")
            }
            record={me}
            save={(body) => send("profile", body)}
          />
        ) : key === "become-seller" ? (
          me.sellerStatus === "pending" ? (
            "Application pending review"
          ) : (
            <Form
              fields="businessName businessDescription document"
              save={(body) => send("apply", body)}
            />
          )
        ) : key === "wishlist" ? (
          <Cards data={{ items: data.wishlist }} {...{ me, run }} />
        ) : key === "listings" && id && seller && me._id !== "preview" ? (
          <Editor
            item={data.listings.find((x) => x._id === id)}
            {...{ cats, send }}
          />
        ) : (
          <>
            {key === "listings" && seller && me._id !== "preview" && (
              <a href="/dashboard/seller/listings/create" className="button">
                Create listing
              </a>
            )}
            {me._id !== "preview" && key === "categories" && (
              <Form
                fields="name description image active"
                options={{ active: ["Active", "Inactive"] }}
                save={(b) =>
                  send("admin", { action: "category", id: "", ...b })
                }
              />
            )}
            {!id && (
              <>
                <input
                  className="my-4"
                  placeholder="Search records"
                  onChange={(e) => search(e.target.value.toLowerCase())}
                />
                <div className="flex flex-wrap gap-2 mb-5">
                  <select onChange={(e) => filter(e.target.value)}>
                    <option value="">Any status</option>
                    {[
                      ...new Set(
                        data[key]
                          .map((x) => x.status || x.sellerStatus)
                          .filter(Boolean),
                      ),
                    ].map((v) => (
                      <option key={v}>{v}</option>
                    ))}
                  </select>
                  <select onChange={(e) => orderBy(e.target.value)}>
                    <option>newest</option>
                    <option>oldest</option>
                    <option>price</option>
                  </select>
                  {key === "orders" && (
                    <>
                      <input
                        type="date"
                        onChange={(e) => pick(e.target.value)}
                      />
                      <select onChange={(e) => paid(e.target.value)}>
                        <option value="">Any payment</option>
                        <option>paid</option>
                        <option>unpaid</option>
                        <option>failed</option>
                        <option>refunded</option>
                      </select>
                    </>
                  )}
                </div>
              </>
            )}
            {!data[key].length && <p>No records yet.</p>}
            {!visible.length && data[key].length > 0 && (
              <p>No matching records.</p>
            )}
            {visible.map((x) => (
              <article key={x._id} className="record mb-4 break-words">
                <Record x={x} section={key} />
                {me._id !== "preview" && ["orders", "sales"].includes(key) && (
                  <OrderActions
                    {...{ x, id, run, send }}
                    admin={admin}
                    sales={key === "sales"}
                  />
                )}
                {admin && ["users", "sellers"].includes(key) && (
                  <details>
                    <summary>Listings and order history</summary>
                    {[...data.listings, ...data.orders]
                      .filter((v) => [v.buyerId, v.sellerId].includes(x._id))
                      .map((v) => (
                        <p key={v._id}>
                          {v.title} · {v.status} · {money(v.price || v.amount)}
                        </p>
                      ))}
                  </details>
                )}
                {admin && me._id !== "preview" && key === "categories" && (
                  <details>
                    <summary>Edit category</summary>
                    <Form
                      fields="name description image active"
                      record={{
                        ...x,
                        active: x.active ? "Active" : "Inactive",
                      }}
                      options={{ active: ["Active", "Inactive"] }}
                      save={(b) =>
                        send("admin", {
                          ...b,

                          id: x._id,
                          action: "category",
                        })
                      }
                    />
                  </details>
                )}
                {key === "sellerApplications" &&
                  admin &&
                  me._id !== "preview" &&
                  x.businessDescription && (
                    <>
                      <button
                        className="btn"
                        onClick={() =>
                          run(async () =>
                            showDocument({
                              id: x._id,
                              src: (await api("document/" + x._id, null, true))
                                .document,
                            }),
                          )
                        }
                      >
                        Review document
                      </button>
                      {documentView?.id === x._id && (
                        <img
                          alt="Verification document"
                          src={documentView.src}
                        />
                      )}
                    </>
                  )}
                {admin && me._id !== "preview" && (
                  <Moderation section={key} x={x} send={send} />
                )}
                {key === "orders" && admin && !id && (
                  <a className="btn" href={"/dashboard/admin/orders/" + x._id}>
                    Order details
                  </a>
                )}
                {seller && me._id !== "preview" &&
                  key === "listings" &&
                  ["approved", "pending", "rejected"].includes(x.status) && (
                    <>
                      <a
                        className="btn"
                        href={"/dashboard/seller/listings/" + x._id + "/edit"}
                      >
                        Edit
                      </a>
                      <button
                        className="btn"
                        onClick={() =>
                          confirm("Remove listing?") &&
                          send("inventory", { id: x._id, remove: true })
                        }
                      >
                        Delete
                      </button>
                    </>
                  )}
                {key === "sales" &&
                  !x.refundRequested &&
                  x.status === "confirmed" && (
                    <button
                      className="btn"
                      onClick={() =>
                        send("order", { action: "ship", id: x._id })
                      }
                    >
                      Mark shipped
                    </button>
                  )}
                {key === "orders" && !admin && (
                  <>
                    <a
                      className="btn"
                      href={"/dashboard/" + role + "/orders/" + x._id}
                    >
                      Order details
                    </a>
                    {x.status === "shipped" && (
                      <button
                        className="btn"
                        onClick={() =>
                          send("order", { action: "deliver", id: x._id })
                        }
                      >
                        Mark delivered
                      </button>
                    )}
                    {x.status === "delivered" &&
                      !data.reviews.some((r) => r._id === x._id) && (
                        <Form
                          fields="rating comment"
                          save={(b) =>
                            send("order", {
                              ...b,
                              id: x._id,
                              action: "review",
                            })
                          }
                        />
                      )}
                  </>
                )}
              </article>
            ))}
          </>
        )}
      </section>
    </div>
  );
}
