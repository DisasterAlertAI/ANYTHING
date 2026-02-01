const { getStore } = require("@netlify/blobs");

const STORE_NAME = "analytics";
const KEY = "globalViews";

exports.handler = async () => {
  const store = getStore(STORE_NAME);
  const val = await store.get(KEY, { consistency: "strong", type: "text" });
  const total = val ? parseInt(val, 10) : 0;

  return {
    statusCode: 200,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
    },
    body: JSON.stringify({ total }),
  };
};
