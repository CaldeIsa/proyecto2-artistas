
const base = "/.netlify/functions";

export async function login(username, password) {
  const r = await fetch(`${base}/auth/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ username, password })
  });
  if (!r.ok) throw new Error("Login failed");
  return await r.json();
}

export async function me() {
  const r = await fetch(`${base}/auth/auth/me`, { credentials: "include" });
  if (!r.ok) return null;
  return await r.json();
}

export async function enqueue(action) {
  const r = await fetch(`${base}/enqueue`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(action) });
  return await r.json();
}

export async function listPaintings() {
  const r = await fetch(`${base}/queries/api/paintings`, { credentials: "include" });
  return await r.json();
}
export async function listMuseums() {
  const r = await fetch(`${base}/queries/api/museums`, { credentials: "include" });
  return await r.json();
}
export async function listPainters() {
  const r = await fetch(`${base}/queries/api/painters`, { credentials: "include" });
  return await r.json();
}
