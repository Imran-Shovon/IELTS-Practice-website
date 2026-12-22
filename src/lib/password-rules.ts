/** Rules for a strong password (shared by the forms and the server). */
export const PASSWORD_RULES: { label: string; test: (pw: string) => boolean }[] = [
  { label: "At least 8 characters", test: (pw) => pw.length >= 8 },
  { label: "An uppercase letter (A–Z)", test: (pw) => /[A-Z]/.test(pw) },
  { label: "A lowercase letter (a–z)", test: (pw) => /[a-z]/.test(pw) },
  { label: "A number (0–9)", test: (pw) => /[0-9]/.test(pw) },
  { label: "A symbol, e.g. ! @ # $ %", test: (pw) => /[^A-Za-z0-9\s]/.test(pw) },
];

export const MAX_PASSWORD = 128;

/** The rules a password does not meet yet (empty when it is strong). */
export function passwordProblems(pw: string): string[] {
  if (pw.length > MAX_PASSWORD) return [`At most ${MAX_PASSWORD} characters`];
  return PASSWORD_RULES.filter((r) => !r.test(pw)).map((r) => r.label);
}
