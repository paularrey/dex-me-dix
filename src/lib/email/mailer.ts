export function isResendConfigured() {
  return Boolean(process.env.RESEND_API_KEY && getFromAddress());
}

export function getFromAddress() {
  return process.env.EMAIL_FROM?.trim() || "";
}
