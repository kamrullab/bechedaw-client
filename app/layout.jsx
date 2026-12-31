import "./style.css";
import { site } from "./seo";
export const metadata = {
  metadataBase: new URL(site),
  title: "Bechedaw | Community Marketplace",
  icons: {
    icon: [
      {url:"/icon-32.png", sizes:"32x32", type:"image/png"},
      {url:"/icon-512.png", sizes:"512x512", type:"image/png"},
      {url:"/favicon.svg", sizes:"any", type:"image/svg+xml"},
    ],
    apple: "/icon-180.png",
  },
};
export default function Root({ children }) {
  return (
    <html lang="en-BD" data-theme="light">
      <body>{children}</body>
    </html>
  );
}
