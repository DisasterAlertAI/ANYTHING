const { getStore } = require("@netlify/blobs");

const STORE_NAME = "analytics";
const KEY = "globalViews";

async function incrementCounter(store, key, maxRetries = 8) {
  for (let i = 0; i < maxRetries; i++) {
    const existing = await store.getWithMetadata(key, { consistency: "strong", type: "text" });

    const current = existing && existing.data ? parseInt(existing.data, 10) : 0;
    const next = current + 1;

    try {
      if (existing && existing.metadata && existing.metadata.etag) {
        await store.set(key, String(next), { onlyIfMatch: existing.metadata.etag });
      } else {
        await store.set(key, String(next), { onlyIfNew: true });
      }
      return next;
    } catch (e) {
      // write race -> retry
    }
  }

  const latest = await store.get(key, { consistency: "strong", type: "text" });
  return latest ? parseInt(latest, 10) : 0;
}

exports.handler = async () => {
  const store = getStore(STORE_NAME);
  const total = await incrementCounter(store, KEY);

  return {
    statusCode: 200,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
    },
    body: JSON.stringify({ total }),
  };
};
