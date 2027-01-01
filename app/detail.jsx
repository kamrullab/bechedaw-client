import { money, api, values } from "./api";
import { MapPin, Eye, BadgeCheck, Link2, ChevronRight } from "lucide-react";
import { useState } from "react";
export default function Detail({ item: x, me, run, checkout }) {
  const [index, select] = useState(0);
  const [copy, setCopy] = useState("Copy link");
  if (!x) return <div className="skeleton h-80" />;
  return (
    <>
      <div className="itemTrail">
        <a href="/browse">Browse</a><ChevronRight size={15} />
        <a href={"/browse?category=" + encodeURIComponent(x.category)}>{x.category}</a>
        <button onClick={async () => {
          try {
            await navigator.clipboard.writeText(location.origin + "/listing/" + x._id);
            setCopy("Copied!");
          } catch { setCopy("Copy failed"); }
          setTimeout(() => setCopy("Copy link"), 2200);
        }}><Link2 size={16} /><span aria-live="polite">{copy}</span></button>
      </div>
      <section className="itemLayout">
      <div>
        <img
          className="itemPicture"
          src={x.images[index]}
          alt={x.title}
        />
        {x.images.length > 1 && (
          <div className="flex flex-wrap gap-2 my-2">
            {x.images.map((src, i) => (
              <button key={i} aria-pressed={i === index} onClick={() => select(i)}>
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
      <div className="itemFacts">
        <div className="itemBadges"><span>{x.category}</span><span>{x.condition}</span></div>
        <h1 className="pageTitle">
          {checkout ? "Confirm order · " : ""}
          {x.title}
        </h1>
        <strong>{money(x.price)}</strong>
        <p>{x.description}</p>
        <div className="itemMeta"><MapPin size={16} />{x.location}<Eye size={16} />{x.views} {x.views === 1 ? "view" : "views"}</div>
        {x.seller && (
          <article className="sellerInfo">
            <b><BadgeCheck size={18} />{x.seller.businessName || x.seller.name}</b>
            <p>
              Verified seller · {x.seller.count
                ? x.seller.rating.toFixed(1) +
                  " ★ · " +
                  x.seller.count +
                  " reviews"
                : "New seller"}
            </p>
          </article>
        )}
        {x.isSample && <small>Demo listing · Stripe test payments only</small>}
        {!me ? (
          <a className="button mt-5" href="/login">
            Sign in to buy
          </a>
        ) : me._id === "preview" ? (
          <p>Read-only demo · Checkout is disabled.</p>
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
    </>
  );
}
