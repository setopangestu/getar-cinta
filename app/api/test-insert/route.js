import turso from "@/lib/turso";

export async function GET() {
  try {
    // Coba insert manual
    await turso.execute(
      "INSERT INTO users (username, password, pair_code) VALUES (?, ?, ?)",
      ["testmanual", "test123", "MANUAL"]
    );
    
    const result = await turso.execute("SELECT * FROM users WHERE username='testmanual'");
    return Response.json({ 
      success: true, 
      message: "Insert berhasil!",
      user: result.rows[0] 
    });
  } catch (error) {
    return Response.json({ 
      success: false, 
      error: error.message,
      stack: error.stack 
    });
  }
}