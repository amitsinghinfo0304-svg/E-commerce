const BASE = "https://dummyjson.com";

async function get(path) {
  const res = await fetch(BASE + path);
  if (!res.ok) throw new Error("Could not load data. Please try again.");
  return res.json();
}

// Search and category filter: search hits the API, category is applied on the result.
export async function fetchProducts({ q = "", category = "" } = {}) {
  if (q) {
    const data = await get(`/products/search?q=${encodeURIComponent(q)}&limit=30`);
    return category ? data.products.filter((p) => p.category === category) : data.products;
  }
  if (category) {
    const data = await get(`/products/category/${encodeURIComponent(category)}?limit=30`);
    return data.products;
  }
  const data = await get("/products?limit=30");
  return data.products;
}

export function fetchCategories() {
  return get("/products/category-list");
}

// DummyJSON demo login (for example: emilys / emilyspass)
export async function apiLogin(username, password) {
  const res = await fetch(`${BASE}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error("Wrong email/username or password.");
  return data;
}
