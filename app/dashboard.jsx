import { useState, useEffect } from "react";
import { Form, Editor } from "./editor";
import { api, money } from "./api";
import Info from "./info";
import Cards from "./cards";
export default function Dashboard({ me, path, cats, run }) {
  let [data, set] = useState(),
    [q, search] = useState(""),
    admin = me.role === "admin",
    seller = me.sellerStatus === "approved",
    role = seller ? "seller" : admin ? "admin" : "user";
  useEffect(() => {
    run(async () => set(await api("dashboard", null, true)));
  }, []);
  function send(url, body) {
    run(async () => {
      await api(url, body, true);
      location.href = "/dashboard/" + role;
    });
  }
  if (!data) return <div className="skeleton h-60" />;
  let [, area, key = "overview", id] = path;
  if (area && area !== role && !(area === "user" && seller))
    return <Info page="unauthorized" />;
  let tabs = [
    "overview",
    ...Object.keys(data).filter((k) => !["months", "inventory"].includes(k)),
    ...(me._id === "preview" ? [] : ["profile"]),
    ...(!seller && !admin ? ["become-seller"] : []),
  ];
  if (!tabs.includes(key)) return <Info page="unauthorized" />;
  return (
    <div className="grid md:grid-cols-[210px_1fr] gap-6">
      <section>
        <h3>{me.name}</h3>
        {role} · {me.sellerStatus}
        <div className="flex flex-wrap md:flex-col gap-2 my-6">
          {tabs.map((k) => (
            <a
              className={"btn capitalize " + (k === key ? "btn-success" : "")}
              key={k}
              href={"/dashboard/" + role + "/" + k}
            >
              {k}
            </a>
          ))}
        </div>
      </section>
      <section className="min-w-0">
        <h2 className="capitalize">{key}</h2>
        {me._id === "preview" && (
          <p className="alert">
            Evaluation preview · Sample records are read-only.
          </p>
        )}
        {key === "overview" ? (
          <>
            <div className="cards">
              {Object.entries(data)
                .filter(([k]) => !["months", "inventory"].includes(k))
                .map(([k, v]) => (
                  <article key={k}>
                    {k}
                    <h2>{v.length}</h2>
                  </article>
                ))}
            </div>
            <h3>Paid orders by month</h3>
            {!data.months.length && "No payments yet."}
            {data.months.map((m) => (
              <p key={m._id}>
                {m._id} · {m.orders} orders · {money(m.total)}{" "}
                <meter
                  value={m.total}
                  max={Math.max(...data.months.map((x) => x.total))}
                />
              </p>
            ))}
            {data.inventory?.map((x) => (
              <p key={x._id}>
                {x._id} · {x.count}
              </p>
            ))}
          </>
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
        ) : key === "listings" && id && seller ? (
          <Editor
            item={data.listings.find((x) => x._id === id)}
            {...{ cats, send }}
          />
        ) : (
          <>
            {key === "listings" && seller && (
              <a href="/dashboard/seller/listings/create" className="button">
                Create listing
              </a>
            )}
            {me._id !== "preview" && key === "categories" && (
              <Form
                fields="name"
                save={(b) =>
                  send("admin", { action: "category", id: "", ...b })
                }
              />
            )}
            <input
              className="my-4"
              placeholder="Search records"
              onChange={(e) => search(e.target.value.toLowerCase())}
            />
            {!data[key].length && <p>No records yet.</p>}
            {data[key]
              .filter(
                (x) =>
                  (!id || x._id === id) &&
                  JSON.stringify(x).toLowerCase().includes(q),
              )
              .map((x) => (
                <article key={x._id} className="mb-4 break-words">
                  <h3>{x.title || x.name || x.businessName || x._id}</h3>
                  {Object.entries(x)
                    .filter(([k, v]) => typeof v !== "object")
                    .map(([k, v]) => (
                      <div key={k}>
                        <b>{k}</b> {String(v)}
                      </div>
                    ))}
                  {admin &&
                    me._id !== "preview" &&
                    {
                      users: ["ban", "unban", "promote"],
                      sellerApplications: ["approve", "reject"],
                      listings: [
                        "approved",
                        "rejected",
                        "feature",
                        "unfeature",
                        "removed",
                      ],
                      categories: ["delete category"],
                      reviews: ["delete review"],
                    }[key]?.map((action) => (
                      <button
                        className="btn"
                        key={action}
                        onClick={() =>
                          confirm(action + "?") &&
                          send("admin", { action, id: x._id })
                        }
                      >
                        {action}
                      </button>
                    ))}
                  {seller && key === "listings" && (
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
                  {key === "sales" && x.status === "confirmed" && (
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
                      {x.paymentStatus === "paid" && (
                        <button className="btn" onClick={() => window.print()}>
                          Print receipt
                        </button>
                      )}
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
