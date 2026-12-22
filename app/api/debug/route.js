export const dynamic = "force-dynamic";

const short = (e) => String(e?.message || e).slice(0, 300);

export async function GET() {
  const out = {};

  try {
    const { auth } = await import("@/lib/auth");
    out.authLoaded = true;

    try {
      const jwks = await auth.api.getJwks();
      out.jwks = `ok (${jwks.keys?.length ?? 0} keys)`;
    } catch (e) {
      out.jwks = "failed: " + short(e);
    }

    try {
      await auth.api.signUpEmail({
        body: {
          name: "Debug User",
          email: `debug${Date.now()}@example.com`,
          password: "Debug1234",
        },
      });
      out.signUp = "ok";
    } catch (e) {
      out.signUp = "failed: " + short(e);
    }
  } catch (e) {
    out.authLoaded = "failed: " + short(e);
  }

  return Response.json(out);
}