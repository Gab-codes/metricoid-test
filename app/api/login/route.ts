import db from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json();

    const [rows] = await db.query(
      "SELECT * FROM admins WHERE email = ? AND password = ?",
      [email, password],
    );

    const admins = rows as AdminUserProp[];

    if (admins.length === 0) {
      return new Response(JSON.stringify({ error: "Invalid credentials" }), {
        status: 401,
      });
    }

    const response = NextResponse.json({ message: "Login successful" });
    response.cookies.set("admin_session", String(admins[0].id), {
      httpOnly: true,
      maxAge: 60 * 60 * 24 * 7,
    });
    return response;
  } catch (error) {
    console.error(error);
    return new Response(JSON.stringify({ error: "Internal server error" }), {
      status: 500,
    });
  }
}
