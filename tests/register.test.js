import { after, afterEach, mock, test } from "node:test";
import assert from "node:assert/strict";
import { once } from "node:events";
import app from "../src/app.js";
import User from "../src/models/User.js";
import { comparePassword } from "../src/utils/hash.js";

const server = app.listen(0);
await once(server, "listening");
after(() => server.close());
afterEach(() => mock.restoreAll());

const validBody = {
  first_name: "Ana",
  last_name: "Pérez",
  email: "Ana@Mail.com ",
  password: "Secreta123",
};

const register = async (body) => {
  const res = await fetch(
    `http://localhost:${server.address().port}/api/sessions/register`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: typeof body === "string" ? body : JSON.stringify(body),
    },
  );
  return { status: res.status, body: await res.json() };
};

// Reemplaza el acceso a MongoDB: los tests no necesitan una base de datos
const mockDb = ({ existing = null, createError } = {}) => {
  mock.method(User, "findOne", async () => existing);
  return mock.method(User, "create", async (data) => {
    if (createError) throw createError;
    return new User(data);
  });
};

test("registra: normaliza el email, hashea y no devuelve la contraseña", async () => {
  const create = mockDb();
  const { status, body } = await register(validBody);
  const saved = create.mock.calls[0].arguments[0];

  assert.equal(status, 201);
  assert.ok(body.payload.id);
  assert.deepEqual(body, {
    status: "success",
    payload: {
      id: body.payload.id,
      first_name: "Ana",
      last_name: "Pérez",
      email: "ana@mail.com",
      role: "user",
    },
  });
  assert.equal(saved.email, "ana@mail.com");
  assert.notEqual(saved.password, validBody.password);
  assert.equal(await comparePassword(validBody.password, saved.password), true);
});

test("ignora el role enviado en el body", async () => {
  mockDb();
  const { status, body } = await register({ ...validBody, role: "admin" });

  assert.equal(status, 201);
  assert.equal(body.payload.role, "user");
});

test("responde 400 si falta un campo, está vacío o no es texto", async () => {
  const create = mockDb();

  for (const field of Object.keys(validBody)) {
    for (const value of [undefined, "  ", { $gt: "" }]) {
      const { status, body } = await register({ ...validBody, [field]: value });

      assert.equal(status, 400, `${field}: ${JSON.stringify(value)}`);
      assert.equal(body.message, "Faltan campos obligatorios");
    }
  }
  assert.equal(create.mock.callCount(), 0);
});

test("responde 400 si el email o la contraseña no son válidos", async () => {
  const create = mockDb();
  const invalid = [
    { email: "ana-mail.com" },
    { email: "ana@mail" },
    { email: "ana@mail..com" },
    { password: "Corta12" },
    { password: "a".repeat(73) },
  ];

  for (const fields of invalid) {
    const { status } = await register({ ...validBody, ...fields });
    assert.equal(status, 400, JSON.stringify(fields));
  }
  assert.equal(create.mock.callCount(), 0);
});

test("responde 409 si el email ya existe", async () => {
  const create = mockDb({ existing: new User(validBody) });
  const { status, body } = await register(validBody);

  assert.equal(status, 409);
  assert.deepEqual(body, {
    status: "error",
    message: "El email ya está registrado",
  });
  assert.equal(create.mock.callCount(), 0);
});

test("responde 409 si el índice único detecta el duplicado", async () => {
  mockDb({ createError: Object.assign(new Error("E11000"), { code: 11000 }) });
  const { status } = await register(validBody);

  assert.equal(status, 409);
});

test("responde 400 en JSON si el cuerpo está mal formado", async () => {
  const { status, body } = await register("{mal");

  assert.equal(status, 400);
  assert.deepEqual(body, { status: "error", message: "JSON mal formado" });
});
