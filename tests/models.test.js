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

test("User asigna el rol user por defecto", async () => {
  const user = new User(userData);

  await user.validate();
  assert.equal(user.role, "user");
});

test("User rechaza un rol desconocido", async () => {
  await assert.rejects(
    new User({ ...userData, role: "root" }).validate(),
    (error) => Boolean(error.errors.role),
  );
});

test("User exige sus campos obligatorios", async () => {
  await assert.rejects(new User({}).validate(), (error) => {
    assert.deepEqual(Object.keys(error.errors).sort(), [
      "email",
      "first_name",
      "last_name",
      "password",
    ]);
    return true;
  });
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
