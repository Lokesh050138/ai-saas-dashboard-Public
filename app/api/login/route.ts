// FILE: app/api/login/route.ts
import { NextResponse } from "next/server";
import { createHmac } from "crypto";

export async function POST(req: Request) {
  const { email, password } = await req.json();

  if (
    email === process.env.ADMIN_EMAIL &&
    password === process.env.ADMIN_PASSWORD
  ) {
    const token = createHmac("sha256", process.env.AUTH_SECRET!)
      .update(email)
      .digest("hex");

    const res = NextResponse.json({ ok: true });
    res.cookies.set("session", `${email}.${token}`, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 8,
    });
    return res;
  }

  return NextResponse.json(
    { ok: false, error: "Invalid email or password" },
    { status: 401 }
  );
}