import { test } from "node:test";
import assert from "node:assert/strict";
import Event from "../src/models/Event.js";
import User from "../src/models/User.js";

test("User conserva sus campos e ignora los desconocidos", () => {
  const data = {
    firstName: "Ada",
    lastName: "Lovelace",
    email: "ada@example.com",
    password: "clave-de-prueba",
  };

  assert.deepEqual({ ...new User({ ...data, extra: true }) }, data);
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
