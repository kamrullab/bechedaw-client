export async function api(path, body, secure = false) {
  const login = path === "auth/sign-in/email";
  const demo = login ? /^demo-(admin|buyer|seller)@bechedaw\.example$/i.test(body.email.trim())
    : sessionStorage.getItem("demoAdmin") === "yes";
  const preview = demo && (secure || path.startsWith("auth/")) && path !== "auth/sign-up/email";
  let headers = { "Content-Type": "application/json" };
  if (secure)
    headers.Authorization = "Bearer " + (await api("auth/token")).token;
  const r = await fetch((preview ? "/api/demo/" : "/api/") + path, {
    headers,
    ...(body ? { method: "POST", body: JSON.stringify(body) } : {}),
  });
  const data = await r.json().catch(() => null);
  if (!r.ok)
    throw Error(data?.message || "Unable to connect. Please try again.");
  if (login || path === "auth/sign-up/email" || path === "auth/sign-out") {
    if (login && demo) sessionStorage.setItem("demoAdmin", "yes");
    else sessionStorage.removeItem("demoAdmin");
  }
  if (preview && path === "auth/get-session" && !data) sessionStorage.removeItem("demoAdmin");
  return data;
}
export const money = (n) => "৳" + Number(n).toLocaleString("en-US");
export const values = (e) => {
  e.preventDefault();
  return Object.fromEntries(new FormData(e.currentTarget));
};
