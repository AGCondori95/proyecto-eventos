import { after, test } from "node:test";
import assert from "node:assert/strict";
import { once } from "node:events";
import app from "../src/app.js";

// Puerto 0: el sistema asigna uno libre
const server = app.listen(0);
await once(server, "listening");
after(() => server.close());

test("GET /api/health responde 200 con el servidor activo", async () => {
  const res = await fetch(
    `http://localhost:${server.address().port}/api/health`,
  );

  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), {
    status: "ok",
    message: "Servidor activo",
  });
});
