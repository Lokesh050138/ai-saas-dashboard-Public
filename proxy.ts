// FILE: proxy.ts  (package.json के बगल में)
import { NextResponse, type NextRequest } from "next/server";
import { createHmac } from "crypto";

function isValid(session?: string) {
  if (!session) return false;
  const i = session.lastIndexOf(".");
  if (i < 0) return false;
  const email = session.slice(0, i);
  const token = session.slice(i + 1);
  const expected = createHmac("sha256", process.env.AUTH_SECRET!)
    .update(email)
    .digest("hex");
  return token === expected;
}

export function proxy(req: NextRequest) {
  const valid = isValid(req.cookies.get("session")?.value);
  if (!valid) {
    return NextResponse.redirect(new URL("/login", req.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!login|api/login|_next|favicon.ico).*)"],
};