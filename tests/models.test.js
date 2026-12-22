import { test } from "node:test";
import assert from "node:assert/strict";
import Event from "../src/models/Event.js";
import User from "../src/models/User.js";

const userData = {
  first_name: "Ana",
  last_name: "Pérez",
  email: "ana@mail.com",
  password: "hash-de-prueba",
};

test("User asigna el rol user por defecto", () => {
  const user = new User(userData);

  assert.equal(user.validateSync(), undefined);
  assert.equal(user.role, "user");
});

test("User rechaza un rol desconocido", () => {
  const error = new User({ ...userData, role: "root" }).validateSync();

  assert.ok(error.errors.role);
});

test("User exige sus campos obligatorios", () => {
  const error = new User({}).validateSync();

  assert.deepEqual(Object.keys(error.errors).sort(), [
    "email",
    "first_name",
    "last_name",
    "password",
  ]);
});

test("Event conserva sus campos e ignora los desconocidos", () => {
  const data = {
    title: "Taller de Node.js",
    description: "Introducción a las APIs REST con Express",
    date: "2027-03-15T18:00:00Z",
    location: "Auditorio central",
    capacity: 30,
  };

  assert.deepEqual({ ...new Event({ ...data, extra: true }) }, data);
});
