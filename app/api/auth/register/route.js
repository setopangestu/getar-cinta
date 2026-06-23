import turso from "@/lib/turso";
import bcrypt from "bcryptjs";

export async function POST(req) {
  const { username, password } = await req.json();

  // Cek user udah ada
  const existing = await turso.execute(
    "SELECT * FROM users WHERE username = ?",
    [username]
  );
  if (existing.rows.length > 0) {
    return Response.json({ error: "Username udah dipake!" }, { status: 400 });
  }

  // Hash password
  const hashed = await bcrypt.hash(password, 10);

  // Generate pair code random
  const pairCode = Math.random().toString(36).substring(2, 8).toUpperCase();

  await turso.execute(
    "INSERT INTO users (username, password, pair_code) VALUES (?, ?, ?)",
    [username, hashed, pairCode]
  );

  return Response.json({ success: true, message: "Akun berhasil dibuat!" });
}