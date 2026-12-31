import { NextResponse, type NextRequest } from "next/server";
import { createHmac } from "crypto";

function isValid(session?: string) {
  if (!session) return false;
  const i = session.lastIndexOf(".");
  if (i < 0) return false;
  const expected = createHmac("sha256", process.env.AUTH_SECRET!)
    .update(session.slice(0, i))
    .digest("hex");
  return session.slice(i + 1) === expected;
}

export function proxy(req: NextRequest) {
  if (!isValid(req.cookies.get("session")?.value)) {
    return NextResponse.redirect(new URL("/login", req.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!login|api/login|_next|favicon.ico|images/).*)"],
};