import fs from "node:fs";

const API = process.env.API_URL; // e.g. https://your-api.onrender.com
const OUT = "src/data/products.json";

async function tryFetch(attempt = 1) {
  try {
    const res = await fetch(`${API}/api/products`, {
      signal: AbortSignal.timeout(60000), // give a cold server up to 60s
    });
    if (!res.ok) throw new Error(`Status ${res.status}`);
    return await res.json();
  } catch (err) {
    if (attempt >= 3) throw err;
    console.log(`Attempt ${attempt} failed, retrying...`);
    return tryFetch(attempt + 1);
  }
}

try {
  const products = await tryFetch();
  fs.mkdirSync("src/data", { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify(products));
  console.log(`Saved ${products.length} products`);
} catch (err) {
  // Keep the last committed snapshot so the build never breaks
  console.warn(
    "Could not refresh products, using existing snapshot.",
    err.message,
  );
}
