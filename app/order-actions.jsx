import { api, money } from "./api";
export default function OrderActions({ x, admin, sales, send, run, id }) {
  function checkout(cancel) {
    run(async () => {
      const result = await api("checkout/status", { id: x._id, cancel }, true);
      if (result.url) location.href = result.url;
      else location.reload();
    });
  }
  return (
    <>
      <ol className="flex flex-wrap gap-3 my-4">
        {[
          ["Placed", "createdAt"],
          ["Paid", "paidAt"],
          ["Shipped", "shippedAt"],
          ["Delivered", "deliveredAt"],
        ].map(
          ([label, k]) =>
            x[k] && (
              <li className="badge badge-outline" key={k}>
                {label} · {new Date(x[k]).toLocaleDateString()}
              </li>
            ),
        )}
      </ol>
      {sales && x.status === "shipped" && !x.sellerDeliveredAt && (
        <button
          className="btn"
          onClick={() =>
            confirm("Report delivery to buyer?") &&
            send("order", { id: x._id, action: "seller delivered" })
          }
        >
          Report delivered
        </button>
      )}
      {admin &&
        x.refundRequested &&
        [false, true].map((reject) => (
          <button
            key={String(reject)}
            className="btn"
            onClick={() =>
              confirm("Confirm decision?") &&
              send("refund", { id: x._id, reject })
            }
          >
            {reject ? "Decline refund" : "Refund " + money(x.amount)}
          </button>
        ))}
      {!admin && !sales && x.status === "pending" && (
        <>
          <button className="btn" onClick={() => checkout(false)}>
            Check or resume payment
          </button>
          <button
            className="btn"
            onClick={() => confirm("Cancel order?") && checkout(true)}
          >
            Cancel order
          </button>
        </>
      )}
      {!admin && !sales && x.status === "confirmed" && !x.refundRequested && (
        <button
          className="btn"
          onClick={() =>
            confirm("Request refund?") &&
            send("order", { id: x._id, action: "request refund" })
          }
        >
          Request refund
        </button>
      )}
      {x.refundRequested && <p>Refund requested · Shipping paused</p>}
      {["paid", "refunded"].includes(x.paymentStatus) && (
        <button
          className="btn"
          onClick={() =>
            run(async () => {
              const { token } = await api("auth/token");
              const result = await fetch("/api/receipt/" + x._id, {
                headers: { Authorization: "Bearer " + token },
              });
              if (!result.ok) throw Error("Unable to download receipt");
              const link = document.createElement("a");
              link.href = URL.createObjectURL(await result.blob());
              link.download = "Bechedaw-" + x._id + ".pdf";
              link.click();
              setTimeout(() => URL.revokeObjectURL(link.href), 10000);
            })
          }
        >
          Download PDF receipt
        </button>
      )}
      {id && x.paymentStatus === "paid" && (
        <button className="btn" onClick={() => window.print()}>
          Print / Save PDF
        </button>
      )}
    </>
  );
}
