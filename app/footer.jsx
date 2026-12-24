import { Logo, links } from "./nav";
export default function Footer() {
  return (
    <footer>
      <div className="wrap grid gap-7 md:grid-cols-3">
        <div>
          <Logo />
          <p>Buy and sell second-hand goods across Bangladesh.</p>© Bechedaw.com
          2026
        </div>
        <div className="grid">
          {links}
          <a href="/terms">Terms</a>
        </div>
        <div>
          <a href="https://github.com/kamrullab">
            Contact @kamrullab on GitHub
          </a>{" "}
          · <a href="https://x.com/">𝕏</a>
          <p>Get marketplace updates</p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              e.target.reset();
              alert("Newsletter preview only.");
            }}
          >
            <input type="email" required placeholder="Email address" />
            <button>Subscribe</button>
          </form>
        </div>
      </div>
    </footer>
  );
}
