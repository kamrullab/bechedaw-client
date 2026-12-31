import { money, api, values } from "./api";
import { useState } from "react";
export default function Detail({ item: x, me, run, checkout }) {
  const [index, select] = useState(0);
  if (!x) return <div className="skeleton h-80" />;
  return (
    <section className="grid md:grid-cols-2 gap-8 my-10">
      <div>
        <img
          className="w-full rounded-3xl aspect-[4/3] object-cover"
          src={x.images[index]}
          alt={x.title}
        />
        {x.images.length > 1 && (
          <div className="flex gap-2 my-2">
            {x.images.map((src, i) => (
              <button key={i} onClick={() => select(i)}>
                <img
                  className="rounded-lg object-cover w-16 h-16"
                  src={src}
                  alt={"View " + (i + 1)}
                />
              </button>
            ))}
          </div>
        )}
      </div>
      <div>
        {x.category} · {x.condition}
        <h1 className="pageTitle">
          {checkout ? "Confirm order · " : ""}
          {x.title}
        </h1>
        <strong>{money(x.price)}</strong>
        <p>{x.description}</p>
        {x.location} · {x.views} views
        {x.seller && (
          <article className="my-5">
            <b>{x.seller.businessName || x.seller.name} · Verified seller</b>
            <p>
              {x.seller.count
                ? x.seller.rating.toFixed(1) +
                  " ★ · " +
                  x.seller.count +
                  " reviews"
                : "New seller"}
            </p>
          </article>
        )}
        {x.isSample && <p>Sample product for Stripe test mode only.</p>}
        {!me ? (
          <a className="button mt-5" href="/login">
            Sign in to buy
          </a>
        ) : me.role === "admin" || x.sellerId === me._id ? (
          <p>Buying is available to other customers.</p>
        ) : !checkout ? (
          <a href={"/checkout/" + x._id} className="button mt-4">
            Buy Now
          </a>
        ) : (
          <form
            onSubmit={(e) => {
              const body = values(e);
              run(async () => {
                location.href = (
                  await api("checkout", { ...body, id: x._id }, true)
                ).url;
              });
            }}
          >
            <p>Test checkout only. Use a Stripe test card. No real payments.</p>
            <label className="grid my-5">
              Shipping address
              <textarea
                required
                minLength={5}
                name="address"
                defaultValue={me.address}
              />
            </label>
            <button className="button">
              Continue to Stripe · {money(x.price)}
            </button>
          </form>
        )}
        {x.reviews?.map((r) => (
          <article className="my-3" key={r._id}>
            {r.rating} ★ · {r.comment}
          </article>
        ))}
      </div>
    </section>
  );
}

