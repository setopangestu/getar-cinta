import turso from "@/lib/turso";
import jwt from "jsonwebtoken";

export async function GET(req) {
  const token = req.headers.get("Authorization")?.split(" ")[1];
  if (!token) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await turso.execute(
      "SELECT id, username, pair_code, paired_with FROM users WHERE id = ?",
      [decoded.id]
    );

    if (user.rows.length === 0) {
      return Response.json({ error: "User nggak ditemukan" }, { status: 404 });
    }

    return Response.json({ user: user.rows[0] });
  } catch {
    return Response.json({ error: "Token invalid" }, { status: 401 });
  }
}