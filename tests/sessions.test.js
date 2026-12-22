import { after, test } from "node:test";
import assert from "node:assert/strict";
import { once } from "node:events";
import app from "../src/app.js";

const server = app.listen(0);
await once(server, "listening");
after(() => server.close());

test("POST /api/sessions/login responde 501 mientras no haya autenticación", async () => {
  const res = await fetch(
    `http://localhost:${server.address().port}/api/sessions/login`,
    { method: "POST" },
  );

  assert.equal(res.status, 501);
  assert.equal((await res.json()).status, "error");
});
