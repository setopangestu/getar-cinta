import turso from "@/lib/turso";
import jwt from "jsonwebtoken";

export async function POST(req) {
  const token = req.headers.get("Authorization")?.split(" ")[1];
  if (!token) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  const { pair_code } = await req.json();

  // Cari user dengan pair_code tersebut
  const target = await turso.execute(
    "SELECT * FROM users WHERE pair_code = ?",
    [pair_code]
  );

  if (target.rows.length === 0) {
    return Response.json({ error: "Kode nggak valid!" }, { status: 400 });
  }

  const targetUser = target.rows[0];

  // Jangan pairing sama diri sendiri
  if (targetUser.id === decoded.id) {
    return Response.json({ error: "Nggak bisa pairing sama diri sendiri!" }, { status: 400 });
  }

  // Cek apakah target udah pairing
  if (targetUser.paired_with) {
    return Response.json({ error: "User ini udah pairing sama orang lain!" }, { status: 400 });
  }

  // Pairing dua arah
  await turso.execute(
    "UPDATE users SET paired_with = ? WHERE id = ?",
    [targetUser.id, decoded.id]
  );
  await turso.execute(
    "UPDATE users SET paired_with = ? WHERE id = ?",
    [decoded.id, targetUser.id]
  );

  return Response.json({ success: true, message: "Berhasil pairing! 💕" });
}