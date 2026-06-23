import turso from "@/lib/turso";
import bcrypt from "bcryptjs";

export async function POST(req) {
  try {
    const { username, password } = await req.json();

    if (!username || !password) {
      return Response.json({ error: "Username & password wajib diisi!" }, { status: 400 });
    }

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
    const pairCode = Math.random().toString(36).substring(2, 8).toUpperCase();

    // INSERT dengan try-catch khusus
    try {
      await turso.execute(
        "INSERT INTO users (username, password, pair_code) VALUES (?, ?, ?)",
        [username, hashed, pairCode]
      );
    } catch (insertError) {
      console.error("Insert error:", insertError);
      return Response.json({ 
        error: "Gagal simpan ke database: " + insertError.message 
      }, { status: 500 });
    }

    return Response.json({ 
      success: true, 
      message: "Akun berhasil dibuat!" 
    });

  } catch (error) {
    console.error("Register error:", error);
    return Response.json({ 
      error: "Terjadi error: " + error.message 
    }, { status: 500 });
  }
}