export const dynamic = "force-dynamic";

export async function GET() {
  const env = {
    MONGODB_URI: !!process.env.MONGODB_URI,
    DB_NAME: process.env.DB_NAME || null,
    BETTER_AUTH_SECRET: !!process.env.BETTER_AUTH_SECRET,
    BETTER_AUTH_URL: process.env.BETTER_AUTH_URL || null,
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL || null,
  };

  try {
    const { client } = await import("@/lib/mongodb");
    await client.connect();
    await client.db(process.env.DB_NAME).command({ ping: 1 });
    return Response.json({ env, db: "connected" });
  } catch (err) {
    return Response.json(
      { env, db: "failed", error: String(err.message).slice(0, 200) },
      { status: 500 }
    );
  }
}
