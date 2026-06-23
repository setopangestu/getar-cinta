import turso from "@/lib/turso";

export async function GET() {
  try {
    // Test insert
    await turso.execute(
      "INSERT INTO users (username, password, pair_code) VALUES (?, ?, ?)",
      ["testman", "hashed123", "TEST123"]
    );
    
    const result = await turso.execute("SELECT * FROM users WHERE username='testman'");
    return Response.json({ 
      success: true, 
      inserted: result.rows 
    });
  } catch (error) {
    return Response.json({ 
      success: false, 
      error: error.message 
    });
  }
}