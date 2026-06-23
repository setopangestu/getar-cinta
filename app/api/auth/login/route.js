import turso from "@/lib/turso";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export async function POST(req) {
  const { username, password } = await req.json();

  const user = await turso.execute(
    "SELECT * FROM users WHERE username = ?",
    [username]
  );

  if (user.rows.length === 0) {
    return Response.json({ error: "User nggak ditemukan!" }, { status: 401 });
  }

  const valid = await bcrypt.compare(password, user.rows[0].password);
  if (!valid) {
    return Response.json({ error: "Password salah!" }, { status: 401 });
  }

  const token = jwt.sign(
    { id: user.rows[0].id, username: user.rows[0].username },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );

  return Response.json({ token, user: user.rows[0] });
}