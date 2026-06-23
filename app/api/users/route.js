import turso from "@/lib/turso";

export async function GET() {
  try {
    const result = await turso.execute("SELECT id, username, pair_code, paired_with FROM users");
    return Response.json({ users: result.rows });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}