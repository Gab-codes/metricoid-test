import db from "@/lib/db";
import { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  const { name, email, subject, description, priority } = await req.json();

  if (!name || !email || !subject || !description || !priority) {
    return new Response(JSON.stringify({ error: "All required are fields" }), {
      status: 400,
    });
  }

  await db.query(
    "INSERT INTO tickers (name, email, subject, description, priority) VALUES (?, ?, ?, ?, ?)",
    [name, email, subject, description, priority],
  );

  return new Response(
    JSON.stringify({ message: "Ticket created successfully" }),
    { status: 201 },
  );
}
