import { after, test } from "node:test";
import assert from "node:assert/strict";
import { once } from "node:events";
import app from "../src/app.js";

const server = app.listen(0);
await once(server, "listening");
after(() => server.close());

test("GET /api/events responde 200 con una lista vacía", async () => {
  const res = await fetch(
    `http://localhost:${server.address().port}/api/events`,
  );

  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { status: "success", payload: [] });
});
