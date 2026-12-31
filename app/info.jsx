export default function Info({ page }) {
  const [title, description] = {
    about: [
      "About Bechedaw",
      "Our marketplace helps neighbors across Bangladesh keep useful things in circulation. Find a second-hand bike, furnish a room or sell something you no longer need.",
    ],
    contact: [
      "Contact us",
      "Reach the project maintainer on GitHub for feedback or support.",
    ],
    terms: [
      "Terms",
      "List only goods you own. Describe wear accurately. Never share account passwords. All payments use the Stripe sandbox. Do not enter real card details or upload real identity documents.",
    ],
    unauthorized: ["Access denied", "Your account cannot open this page."],
  }[page] || [
    "404 · Page not found",
    "Check the address or browse the marketplace.",
  ];
  return (
    <section className="panel">
      <h1 className="pageTitle">{title}</h1>
      <p>{description}</p>
      {page === "contact" && (
        <a href="https://github.com/kamrullab">@kamrullab ↗</a>
      )}
      <a href="/">Return home</a>
    </section>
  );
}

