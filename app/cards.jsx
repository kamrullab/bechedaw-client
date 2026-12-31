import { MapPin, Heart } from "lucide-react";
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
              <img loading="lazy" src={x.images[0]} alt={x.title} />
              <em>{x.condition}</em>
              <div className="info">
                <small>{x.category}</small>
                <h3>{x.title}</h3>
                <strong>{money(x.price)}</strong>
                <p>{x.description}</p>
                <small>
                  <MapPin size={14} /> {x.location}
                </small>
                <b>View Details ↗</b>
              </div>
            </a>
            <button
              aria-label="Save listing"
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
