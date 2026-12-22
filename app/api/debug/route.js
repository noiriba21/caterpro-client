export const dynamic = "force-dynamic";

export async function GET() {
  const base = process.env.BETTER_AUTH_URL;
  const out = {};

  try {
    const res = await fetch(`${base}/api/auth/sign-up/email`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Origin: base },
      body: JSON.stringify({
        name: "Http Debug",
        email: `http${Date.now()}@example.com`,
        password: "Debug1234",
      }),
    });
    out.status = res.status;
    out.body = (await res.text()).slice(0, 400);
  } catch (e) {
    out.error = String(e?.message || e).slice(0, 300);
  }

  return Response.json(out);
}