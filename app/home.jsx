import {
  ArrowUpRight,
  Plus,
  Sparkles,
  UserPlus,
  Search,
  CreditCard,
  Star,
} from "lucide-react";
import { motion } from "motion/react";
export function Hero() {
  return (
    <motion.section initial={{ y: 8 }} animate={{ y: 0 }} className="heroBox">
      <div>
        <b>● &nbsp; BANGLADESH COMMUNITY MARKETPLACE</b>
        <h1>
          Great finds.
          <br />
          Second lives.
        </h1>
        <p>
          Buy pre-loved goods from your community or give your own things a new
          home.
        </p>
        <div className="flex gap-3 flex-wrap">
          <a href="/sell" className="button">
            <Plus size={18} /> Start Selling
          </a>
          <a href="/browse" className="button outlineBtn">
            Explore Listings <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
      <button
        onClick={() => window.dispatchEvent(new Event("ask-bechedaw"))}
        className="tag"
      >
        <Sparkles size={18} /> Find it with AI ↗
      </button>
    </motion.section>
  );
}
export function Steps() {
  return (
    <>
      <h2>How Bechedaw works</h2>
      <div className="cards">
        {[UserPlus, Search, CreditCard, Star].map((Icon, i) => (
          <article key={i}>
            <Icon />
            <h3>
              {
                [
                  "Create an account",
                  "Browse or list",
                  "Pay securely",
                  "Receive & review",
                ][i]
              }
            </h3>
            <p>
              {
                [
                  "Choose buying or selling.",
                  "Find a match in your area.",
                  "Confirm delivery details at checkout.",
                  "Share your experience after delivery.",
                ][i]
              }
            </p>
          </article>
        ))}
      </div>
      <section className="pitch">
        <h2>Why Bechedaw?</h2>
        <p>
          Seller verification, moderated listings, secure checkout, community
          reviews and shopping assistance.
        </p>
        <a href="/sell" className="button">
          Start Selling ↗
        </a>
      </section>
    </>
  );
}
