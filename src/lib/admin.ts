import "server-only";
import { getCurrentUser } from "./dal";

/**
 * The one super admin. Public sign-up with this address is refused, so the
 * role can only belong to the existing account with this email.
 */
export const SUPERADMIN_EMAIL = "shovonbiswas.cse@gmail.com";

export const isSuperAdmin = (email: string) => email.trim().toLowerCase() === SUPERADMIN_EMAIL;

/** The current user if they are the super admin, otherwise null. */
export async function currentSuperAdmin() {
  const user = await getCurrentUser();
  return isSuperAdmin(user.email) ? user : null;
}
