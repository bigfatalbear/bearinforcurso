import test from "node:test";
import assert from "node:assert/strict";
import { localizeAuthError } from "../../js/auth-errors.js";

test("explains the email confirmation cooldown in Portuguese", () => {
  assert.equal(
    localizeAuthError("For security purposes, you can only request this after 56 seconds."),
    "Por segurança, aguarde 56 segundos antes de solicitar outro e-mail. Se já fez o cadastro, verifique sua caixa de entrada e clique no link de confirmação. Confira também a pasta de spam ou lixo eletrônico.",
  );
});

test("uses singular wording and preserves unrelated auth errors", () => {
  assert.match(localizeAuthError("For security purposes, you can only request this after 1 second."), /aguarde 1 segundo antes/);
  assert.equal(localizeAuthError("Invalid login credentials"), "Invalid login credentials");
});
