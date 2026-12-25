import {
  ArrowUpRight, CreditCard, LockKeyhole, MapPin,
  MessageCircle, Package, Search, ShoppingBag, Sparkles, Store,
} from "lucide-react";

const issues = "https://github.com/kamrullab/bechedaw-client/issues";
const pages = {
  about: {
    label: "About Bechedaw",
    title: "Good things deserve a second life.",
    intro: "Buy and sell pre-loved goods with neighbors across Bangladesh.",
    action: ["Explore listings", "/browse"],
    rows: [
      [MapPin, "Find something nearby", "Filter local listings by price and location.", "/categories"],
      [Store, "Pass it on", "Apply to sell and list items you no longer need.", "/sell"],
      [MessageCircle, "Help the next buyer", "Review your order after delivery.", "/terms"],
    ],
  },
  contact: {
    label: "Contact us",
    title: "How can we help?",
    intro: "GitHub posts are public. Leave out personal and payment details.",
    action: ["View @kamrullab", "https://github.com/kamrullab"],
    rows: [
      [Search, "Check existing reports", "Find similar issues and solutions on GitHub.", issues],
      [MessageCircle, "Report a problem", "Sign in to GitHub and describe what happened.", issues + "/new?title=Bug%3A%20"],
      [Sparkles, "Suggest a feature", "Tell us what would make buying or selling easier for you.", issues + "/new?title=Suggestion%3A%20"],
    ],
  },
  terms: {
    label: "Marketplace terms",
    title: "Buying and selling on Bechedaw",
    intro: "Demo marketplace. Never upload real identity documents.",
    action: ["Contact us", "/contact"],
    rows: [
      [Package, "List your own items", "Show wear and faults in photos and descriptions."],
      [LockKeyhole, "Protect your account", "Keep passwords, sign-in codes and personal details private."],
      [CreditCard, "Test payments only", "Use Stripe test cards only. No real payments are collected."],
    ],
  },
};

export default function Info({ page }) {
  const data = pages[page];
  if (!data) {
    const denied = page === "unauthorized";
    return (
      <section className="panel">
        <h1 className="pageTitle">{denied ? "Access denied" : "404 · Page not found"}</h1>
        <p>{denied ? "Your account cannot open this page." : "Check the address or browse the marketplace."}</p>
        <a href="/">Return home</a>
      </section>
    );
  }
  return (
    <section className={"infoSheet " + page}>
      <div className="infoIntro">
        <div className="infoLabel"><ShoppingBag size={18} />{data.label}</div>
        <h1>{data.title}</h1>
        <p>{data.intro}</p>
        <a href={data.action[1]}>{data.action[0]} <ArrowUpRight size={18} /></a>
      </div>
      <div className="infoRows">
        {data.rows.map(([Icon, title, text, href]) => {
          const Row = href ? "a" : "div";
          return (
            <Row key={title} href={href}>
              <span><Icon size={21} /></span>
              <div><h2>{title}</h2><p>{text}</p></div>
              {href && <ArrowUpRight size={18} />}
            </Row>
          );
        })}
      </div>
    </section>
  );
}
