import { money, api, values } from "./api";
export default function Detail({ item: x, me, run }) {
  if (!x) return <div className="skeleton h-80" />;
  return (
    <section className="grid md:grid-cols-2 gap-8 my-10">
      <img className="rounded-3xl" src={x.images[0]} alt={x.title} />
      <div>
        {x.category} · {x.condition}
        <h2>{x.title}</h2>
        <strong>{money(x.price)}</strong>
        <p>{x.description}</p>
        {x.location} · {x.views} views
        <form
          onSubmit={(e) => {
            let body = values(e);
            run(async () => {
              location.href = (
                await api("checkout", { ...body, id: x._id }, true)
              ).url;
            });
          }}
        >
          {me ? (
            <>
              <input required name="address" placeholder="Shipping address" />
              <button className="button">Buy Now</button>
            </>
          ) : (
            <a className="button" href="/login">
              Sign in to buy
            </a>
          )}
        </form>
      </div>
    </section>
  );
}
