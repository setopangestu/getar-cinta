import turso from "@/lib/turso";
import jwt from "jsonwebtoken";

export async function POST(req) {
  const token = req.headers.get("Authorization")?.split(" ")[1];
  if (!token) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  const { to_user } = await req.json();

  // Cek apakah mereka pairing
  const check = await turso.execute(
    "SELECT * FROM users WHERE id = ? AND paired_with = ?",
    [decoded.id, to_user]
  );

  if (check.rows.length === 0) {
    return Response.json({ error: "Kalian nggak pairing!" }, { status: 400 });
  }

  // Simpan riwayat getaran
  await turso.execute(
    "INSERT INTO getaran (from_user, to_user) VALUES (?, ?)",
    [decoded.id, to_user]
  );

  return Response.json({ success: true, message: "Getaran terkirim! 💕" });
}