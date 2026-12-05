export type DemoRole = "owner" | "tenant" | "admin";

export const DEMO_EMAILS: Record<string, DemoRole> = {
  "jules.cesar@dreamkeys-demo.fr": "owner",
  "claire.moreau@dreamkeys-demo.fr": "owner",
  "antoine.lefebvre@dreamkeys-demo.fr": "owner",
  "lucas.bernard@dreamkeys-demo.fr": "tenant",
  "sophie.dupont@dreamkeys-demo.fr": "tenant",
  "admin@dreamkeys-demo.fr": "admin",
};

export function getDemoRoleForEmail(email?: string | null): DemoRole | null {
  if (!email) return null;
  const lower = email.toLowerCase();
  return lower in DEMO_EMAILS ? DEMO_EMAILS[lower] : null;
}
