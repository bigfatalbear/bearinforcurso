export function localizeAuthError(message) {
  const cooldown = String(message).match(/for security purposes, you can only request this after (\d+) seconds?/i);
  if (!cooldown) return message;
  const seconds = Number(cooldown[1]);
  const wait = `${seconds} ${seconds === 1 ? "segundo" : "segundos"}`;
  return `Por segurança, aguarde ${wait} antes de solicitar outro e-mail. Se já fez o cadastro, verifique sua caixa de entrada e clique no link de confirmação. Confira também a pasta de spam ou lixo eletrônico.`;
}
