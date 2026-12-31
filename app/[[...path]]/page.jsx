import Market from "../market";
import { notFound } from "next/navigation";
export default async function Page({ params }) {
  const path = (await params).path || [];
  const [page, id] = path;
  if (page === "dashboard") {
    if (id && !["user", "seller", "admin"].includes(id)) notFound();
    if (path.length > 5) notFound();
  } else if (["listing", "checkout"].includes(page)) {
    if (!id || path.length !== 2) notFound();
  } else if (
    path.length > 1 ||
    (page &&
      ![
        "login",
        "register",
        "browse",
        "about",
        "contact",
        "sell",
        "categories",
        "terms",
        "unauthorized",
      ].includes(page))
  )
    notFound();
  return <Market path={path} />;
}
