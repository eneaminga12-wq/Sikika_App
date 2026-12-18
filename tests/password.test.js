import test from "node:test";
import assert from "node:assert/strict";
import { hashPassword, verifyPassword, withoutPassword } from "../src/auth/password.js";

test("stores a password hash and accepts only the original password", async () => {
  const hashed = await hashPassword("health-pass");
  assert.equal(hashed.passwordHash.length, 64);
  assert.equal(await verifyPassword("health-pass", hashed), true);
  assert.equal(await verifyPassword("other-pass", hashed), false);
  assert.equal("password" in withoutPassword({ password: "health-pass", ...hashed }), false);
});
