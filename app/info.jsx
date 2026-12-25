import {
  ArrowUpRight, CreditCard, LockKeyhole, MapPin,
  MessageCircle, Package, Search, ShoppingBag, Sparkles, Store,
} from "lucide-react";

const issues = "https://github.com/kamrullab/bechedaw-client/issues";
const pages = {
  about: {
    label: "About Bechedaw",
    title: "Good things deserve a second life.",
    intro: "Bechedaw brings buyers and sellers across Bangladesh together, one pre-loved find at a time.",
    action: ["Explore listings", "/browse"],
    rows: [
      [MapPin, "Find something nearby", "Look for a bicycle, a better desk or your next read. Filter by location and budget.", "/categories"],
      [Store, "Pass it on", "Give things you no longer use a new home. Apply to sell and create your first listing.", "/sell"],
      [MessageCircle, "Help the next buyer", "Share your experience after delivery so others can make informed choices.", "/terms"],
    ],
  },
  contact: {
    label: "Contact us",
    title: "How can we help?",
    intro: "Share feedback with the project maintainer on GitHub. Posts are public, so leave out personal and payment details.",
    action: ["View @kamrullab", "https://github.com/kamrullab"],
    rows: [
      [Search, "Check existing reports", "See if someone has already reported the same issue or found a solution.", issues],
      [MessageCircle, "Report a problem", "Include the page, your device and what happened. A GitHub account is required.", issues + "/new?title=Bug%3A%20"],
      [Sparkles, "Suggest a feature", "Tell us what would make buying or selling easier for you.", issues + "/new?title=Suggestion%3A%20"],
    ],
  },
  terms: {
    label: "Marketplace terms",
    title: "Buying and selling on Bechedaw",
    intro: "This is a demo marketplace. Use sample information and never upload real identity documents.",
    action: ["Contact us", "/contact"],
    rows: [
      [Package, "List your own items", "Only list goods you own. Use accurate photos and describe wear, faults and price clearly."],
      [LockKeyhole, "Protect your account", "Keep passwords and sign-in codes private. Leave personal details out of public reviews."],
      [CreditCard, "Test payments only", "Checkout uses Stripe test mode. Use test cards only. No real payments are collected."],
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
