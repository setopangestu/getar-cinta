import turso from "@/lib/turso";

export async function GET() {
  try {
    // Tabel users
    await turso.execute(`
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        pair_code TEXT UNIQUE,
        paired_with INTEGER,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Tabel getaran (riwayat)
    await turso.execute(`
      CREATE TABLE IF NOT EXISTS getaran (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        from_user INTEGER NOT NULL,
        to_user INTEGER NOT NULL,
        pattern TEXT DEFAULT 'default',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    return Response.json({ success: true, message: "Tabel berhasil dibuat!" });
  } catch (error) {
    return Response.json({ success: false, error: error.message });
  }
}