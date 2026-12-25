import { useEffect } from "react";
import { Menu, Search, House, LayoutGrid, Tags, Info, Mail, FileText, LogIn, X } from "lucide-react";
export function Logo() {
  return (
    <a href="/" className="logo">
      <img src="/favicon.svg" width="34" height="34" alt="" />
      <span>Beche<span className="brandEnd">daw</span></span>
    </a>
  );
}
export function SearchBar() {
  return (
    <form action="/browse" className="search">
      
      <input
        name="q"
        type="search"
        placeholder="Search products"
        aria-label="Search listings"
      />
      <button aria-label="Search products"><Search size={17} /></button>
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
  useEffect(() => {
    function dismiss(e) {
      document.querySelectorAll("header details[open]").forEach((el) => {
        if (e.key === "Escape" || !el.contains(e.target)) el.open = false;
      });
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", dismiss);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", dismiss);
    };
  }, []);

  return (
    <header>
      <div className="wrap row">
        <Logo />
        <nav>{links}</nav>
        <SearchBar />
        {me ? (
          <details className="accountMenu">
            <summary
              aria-label="Account menu"
              className="flex items-center gap-2"
            >
              {me.image && (
                <img
                  alt=""
                  className="w-8 h-8 rounded-full object-cover"
                  src={me.image}
                />
              )}
              <span>{me.name} ▾</span>
            </summary>
            <aside>
              <a
                href={
                  "/dashboard/" +
                  (me.sellerStatus === "approved"
                    ? "seller"
                    : me.role === "admin"
                      ? "admin"
                      : "user")
                }
              >
                Dashboard
              </a>
              {me.sellerStatus === "approved" && (
                <a href="/dashboard/seller/listings">My Listings</a>
              )}
              <a
                href={
                  me.role === "admin"
                    ? "/dashboard/admin/orders"
                    : me.sellerStatus === "approved"
                      ? "/dashboard/seller/purchases"
                      : "/dashboard/user/orders"
                }
              >
                Orders
              </a>
              {me._id !== "preview" && (
                <a
                  href={
                    me.role === "admin"
                      ? "/dashboard/admin/profile"
                      : me.sellerStatus === "approved"
                        ? "/dashboard/seller/profile"
                        : "/dashboard/user/profile"
                  }
                >
                  Profile
                </a>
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
          <summary aria-label="Navigation menu">
            <Menu /><X />
          </summary>
          <aside>
            <SearchBar />
            <a href="/"><House />Home</a>
            <a href="/browse"><Tags />Browse listings</a>
            <a href="/categories"><LayoutGrid />Categories</a>
            <a href="/about"><Info />About us</a>
            <a href="/contact"><Mail />Contact</a>
            <a href="/terms"><FileText />Terms</a>
            {!me && <a className="menuLogin" href="/login"><LogIn />Login</a>}
          </aside>
        </details>
      </div>
    </header>
  );
}
