import { ArrowRight, MapPin } from "lucide-react";
import { Logo } from "./nav";

export default function Footer() {
  return (
    <footer className="siteFooter">
      <div className="wrap">
        <div className="footerGrid">
          <div>
            <Logo />
            <p>Find a local deal or give something you love a second life.</p>
            <small><MapPin size={16} /> Bangladesh</small>
          </div>
          <div>
            <h3>Marketplace</h3>
            <a href="/">Home</a>
            <a href="/browse">Browse listings</a>
            <a href="/categories">Categories</a>
            <a href="/sell">Start selling</a>
          </div>
          <div>
            <h3>Bechedaw</h3>
            <a href="/about">About us</a>
            <a href="/contact">Contact</a>
            <a href="/terms">Terms</a>
          </div>
          <div>
            <h3>Get marketplace updates</h3>
            <p>New finds and selling tips in your inbox.</p>
            <form onSubmit={(e) => {
              e.preventDefault();
              e.currentTarget.reset();
              alert("Newsletter preview only.");
            }}>
              <input type="email" required placeholder="Email address" aria-label="Email address" />
              <button aria-label="Subscribe" title="Subscribe"><ArrowRight size={20} /></button>
            </form>
          </div>
        </div>
        <div className="footerBase">
          <span>© {new Date().toLocaleString("en-US", {year:"numeric", timeZone:"Asia/Dhaka"})} Bechedaw</span>
          <a href="https://github.com/kamrullab">GitHub · @kamrullab</a>
          <a href="https://x.com/" aria-label="X">𝕏</a>
        </div>
      </div>
    </footer>
  );
}
