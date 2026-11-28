import test from "node:test";
import assert from "node:assert/strict";
import { parseAuthCallback } from "../../js/auth-callback.js";

test("parses valid confirmation and recovery callbacks", () => {
  const callback = parseAuthCallback("#access_token=access&refresh_token=refresh&expires_in=3600&type=recovery");
  assert.deepEqual(callback, {
    accessToken: "access",
    refreshToken: "refresh",
    expiresIn: 3600,
    type: "recovery",
  });
});

test("ignores normal app routes and rejects incomplete or failed callbacks", () => {
  assert.equal(parseAuthCallback("#/inicio"), null);
  assert.match(parseAuthCallback("#access_token=missing-refresh&expires_in=3600").error, /incompleto|expirou/i);
  assert.match(parseAuthCallback("#error=access_denied&error_description=expired").error, /expirou|usado/i);
});
