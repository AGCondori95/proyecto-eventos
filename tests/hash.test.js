import { test } from "node:test";
import assert from "node:assert/strict";
import { comparePassword, hashPassword } from "../src/utils/hash.js";

test("hashPassword no devuelve el texto plano y comparePassword lo reconoce", async () => {
  const hash = await hashPassword("Secreta123");

  assert.notEqual(hash, "Secreta123");
  assert.equal(await comparePassword("Secreta123", hash), true);
  assert.equal(await comparePassword("Otra1234", hash), false);
});
