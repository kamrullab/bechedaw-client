import { ShoppingBag, Menu, Search, Heart } from "lucide-react";
export function Logo() {
  return (
    <a href="/" className="logo">
      <ShoppingBag size={30} />
      Bechedaw<span>.com</span>
    </a>
  );
}
export function SearchBar() {
  return (
    <form action="/browse" className="search">
      <Search size={20} />
      <input
        name="q"
        placeholder="Search pre-loved finds…"
        aria-label="Search listings"
      />
    </form>
  );
}
export const links = (
  <>
    <a href="/">Home</a>
    <a href="/browse">Browse Listings</a>
    <a href="/categories">Categories</a>
    <a href="/about">About Us</a>
    <a href="/contact">Contact</a>
  </>
);
export default function Nav({ me }) {
  return (
    <header>
      <div className="wrap row">
        <Logo />
        <nav>{links}</nav>
        <SearchBar />
        {me ? (
          <details>
            <summary>{me.name} ▾</summary>
            <aside>
              <a href="/dashboard">Dashboard</a>
              <a
                href={
                  me.role === "admin"
                    ? "/dashboard/admin/orders"
                    : "/dashboard/user/orders"
                }
              >
                Orders
              </a>
              {me._id !== "preview" && (
                <a href="/dashboard/user/profile">Profile</a>
              )}
              <button
                onClick={async () => {
                  await fetch("/api/auth/sign-out", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: "{}",
                  });
                  location.href = "/";
                }}
              >
                Logout
              </button>
            </aside>
          </details>
        ) : (
          <>
            <a className="login" href="/login">
              Login
            </a>
            <a className="button" href="/register">
              Register
            </a>
          </>
        )}
        <details className="mobile">
          <summary>
            <Menu />
          </summary>
          <aside>
            {links}
            <SearchBar />
            {!me && <a href="/login">Login</a>}
          </aside>
        </details>
      </div>
    </header>
  );
}
