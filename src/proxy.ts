import { NextRequest, NextResponse } from "next/server";
import { SESSION_COOKIE, decrypt } from "@/lib/session";
import { SIGNUP_ENABLED } from "@/lib/features";

const PUBLIC_ROUTES = ["/login", "/signup"];

// Optimistic check only (cookie, no DB). Real checks happen in the DAL.
export default async function proxy(req: NextRequest) {
  const path = req.nextUrl.pathname;
  // Sign-up is hidden: send /signup to the login page.
  if (path === "/signup" && !SIGNUP_ENABLED) {
    return NextResponse.redirect(new URL("/login", req.nextUrl));
  }
  const isPublic = PUBLIC_ROUTES.includes(path);
  const session = await decrypt(req.cookies.get(SESSION_COOKIE)?.value);

  if (!isPublic && !session) {
    return NextResponse.redirect(new URL("/login", req.nextUrl));
  }
  if (isPublic && session) {
    return NextResponse.redirect(new URL("/", req.nextUrl));
  }
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:png|jpg|svg|ico)$).*)",
  ],
};
