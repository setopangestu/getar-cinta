// Coba pake keduanya, STORAGE_URL atau TURSO_DATABASE_URL
import { createClient } from "@libsql/client";

const turso = createClient({
  url: process.env.STORAGE_URL || process.env.TURSO_DATABASE_URL,
  authToken: process.env.STORAGE_AUTH_TOKEN || process.env.TURSO_AUTH_TOKEN,
});

export async function GET() {
  try {
    const result = await turso.execute("SELECT * FROM users");
    return Response.json({ 
      total: result.rows.length, 
      users: result.rows 
    });
  } catch (error) {
    return Response.json({ 
      error: error.message,
      hint: "Cek environment variables di Vercel" 
    }, { status: 500 });
  }
}