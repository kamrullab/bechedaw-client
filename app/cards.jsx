import { MapPin, Heart, ArrowUpRight } from "lucide-react";
import { money, api } from "./api";
export default function Cards({ data, me, run }) {
  if (!data) return <div className="skeleton h-64" />;
  return (
    <>
      {data.preview && <small>Preview catalog · Sample products only</small>}
      <div className="cards goods">
        {data.items.map((x) => (
          <article className="product" key={x._id}>
            <a href={"/listing/" + x._id}>
              <div className="cardPhoto"><img loading="lazy" src={x.images[0]} alt={x.title} /></div>
              <em>{x.condition}</em>
              <div className="info">
                <small>{x.category}</small>
                <h3>{x.title}</h3>
                <strong>{money(x.price)}</strong>
                <p>{x.description}</p>
                <small>
                  <MapPin size={14} /> {x.location}
                </small>
                <b>View Details <ArrowUpRight size={16} /></b>
              </div>
            </a>
            <button
              disabled={me?._id === "preview"}
              aria-label="Save listing"
              aria-pressed={!!me?.wishlist?.includes(x._id)}
              onClick={() =>
                me
                  ? run(async () => {
                      await api("wishlist", { id: x._id }, true);
                      location.reload();
                    })
                  : (location.href = "/login")
              }
            >
              <Heart
                size={18}
                fill={me?.wishlist?.includes(x._id) ? "tomato" : "none"}
              />
            </button>
          </article>
        ))}
      </div>
      {!data.items.length && (
        <p>
          No matches. <a href="/browse">Clear filters</a>
        </p>
      )}
    </>
  );
}
