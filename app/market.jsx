"use client";
import { useState, useEffect } from "react";
import Dashboard from "./dashboard";
import Chat from "./chat";
import Nav from "./nav";
import Footer from "./footer";
import { Hero, Steps } from "./home";
import Categories from "./categories";
import Cards from "./cards";
import Detail from "./detail";
import Filters, { Pages } from "./filters";

import Account from "./account";
import Info from "./info";
import { api } from "./api";
export default function Market({ path, initial, categories, initialQuery }) {
  let [page = "", id] = path,
    [me, user] = useState(null),
    [data, set] = useState(initial),
    [reviews, testimonials] = useState([]),
    [cats, list] = useState(categories || []),
    [query, search] = useState(initialQuery),
    [error, warn] = useState(""),
    [busy, wait] = useState(true);
  async function run(fn) {
    wait(true);
    warn("");
    try {
      await fn();
    } catch (e) {
      warn(e.message);
    } finally {
      wait(false);
    }
  }
  useEffect(() => {
    run(async () => {
      let notice = sessionStorage.getItem("notice");
      if (notice) {
        sessionStorage.removeItem("notice");
        warn(notice);
        setTimeout(() => warn(""), 3000);
      }
      let q = location.search;
      search(q);
      await Promise.all([
        !categories && api("categories").then(list),
        !page &&
          api("testimonials")
            .then(testimonials)
            .catch(() => {}),
        api("auth/get-session")
          .then((s) => s?.user && api("me", null, true).then(user))
          .catch((err) => {
            if (page === "dashboard") throw err;
          }),
        initial ? null : page === "categories" ? api("listings").then(set) : !page || page === "browse"
          ? api("listings" + (page ? q : "?featured=true")).then(set)
          : ["listing", "checkout"].includes(page)
            ? api("listings/" + id).then(set)
            : null,
      ]);
    });
  }, []);
  let cards = <Cards {...{ data, me, run }} />,
    categoryLinks = <Categories cats={cats} standalone={page === "categories"} />;
  return (
    <>
      <Nav me={me} />
      <main
        aria-busy={busy}
        className={page === "dashboard" ? "wrap wide" : "wrap"}
      >
        {busy && <progress className="progress progress-success" />}
        {error && (
          <div
            role="alert"
            className={
              ["Signed in", "Changes saved", "Account created"].includes(error)
                ? "notice alert alert-success"
                : "notice alert alert-error"
            }
          >
            {error}
            <button onClick={() => warn("")}>×</button>
          </div>
        )}
        {!page ? (
          <>
            <Hero />
            {categoryLinks}
            <div className="row">
              <h2>Featured listings</h2>
              <a href="/browse">View all ↗</a>
            </div>
            {cards}
            <Steps />
            {reviews.length > 0 && (
              <>
                <h2>Community reviews</h2>
                <div className="cards">
                  {reviews.map((r) => (
                    <article key={r._id}>
                      {r.rating} ★<p>{r.comment}</p>
                    </article>
                  ))}
                </div>
              </>
            )}
          </>
        ) : page === "categories" ? (
          <>
            {categoryLinks}
            <div className="row latestHeading">
              <h2>Latest listings</h2>
              <a href="/browse">View all ↗</a>
            </div>
            {cards}
          </>
        ) : page === "browse" ? (
          <>
            <div className="browseTitle">
              <h1 className="pageTitle">Browse listings</h1>
              <button onClick={() => window.dispatchEvent(new Event("ask-bechedaw"))}>✦ Ask AI</button>
            </div>
            <Filters {...{ cats, query, count: data?.count }} />
            {cards}
            <Pages query={query} count={data?.count} />
          </>
        ) : ["listing", "checkout"].includes(page) ? (
          error && !data ? (
            <Info page="missing" />
          ) : (
            <Detail
              checkout={page === "checkout"}
              item={data}
              {...{ me, run }}
            />
          )
        ) : me && ["dashboard", "sell"].includes(page) ? (
          <Dashboard
            {...{ me, cats, run }}
            path={
              page === "sell"
                ? me.sellerStatus === "approved"
                  ? ["dashboard", "seller", "listings", "create"]
                  : ["dashboard", "user", "become-seller"]
                : path
            }
          />
        ) : ["login", "register", "sell", "dashboard"].includes(page) ? (
          busy ? (
            <div className="skeleton h-64" />
          ) : (
            <Account
              register={["sell", "register"].includes(page)}
              sell={page === "sell"}
              run={run}
            />
          )
        ) : (
          <Info page={page} />
        )}
      </main>
      <Footer />
      <Chat />
    </>
  );
}
