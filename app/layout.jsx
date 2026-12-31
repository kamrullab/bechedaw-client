import "./style.css";
export const metadata = {
  title: "Bechedaw.com • Community marketplace",
  description: "Find pre-owned goods in Bangladesh.",
};
export default function Root({ children }) {
  return (
    <html lang="en" data-theme="light">
      <body>{children}</body>
    </html>
  );
}
