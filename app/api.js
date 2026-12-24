export async function api(path, body, secure = false) {
  let headers = { "Content-Type": "application/json" };
  if (secure)
    headers.Authorization = "Bearer " + (await api("auth/token")).token;
  const r = await fetch("/api/" + path, {
    headers,
    ...(body ? { method: "POST", body: JSON.stringify(body) } : {}),
  });
  const data = await r.json().catch(() => null);
  if (!r.ok)
    throw Error(data?.message || "Unable to connect. Please try again.");
  return data;
}
export const money = (n) => "৳" + Number(n).toLocaleString("en-US");
export const values = (e) => {
  e.preventDefault();
  return Object.fromEntries(new FormData(e.currentTarget));
};
