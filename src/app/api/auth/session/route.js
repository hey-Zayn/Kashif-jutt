// Simple session API route for Next.js App Router

export async function GET(req) {
  // For demonstration, use a cookie named 'session' to check login status
  // In a real app, use a secure session mechanism (e.g., JWT, httpOnly cookie, etc.)
  const { cookies } = req;
  const session = cookies.get('session');

  if (!session) {
    // Not logged in
    return Response.json({ user: null }, { status: 200 });
  }

  // For demo, decode session as JSON. In real app, verify and fetch user from DB.
  try {
    const user = JSON.parse(decodeURIComponent(session.value));
    return Response.json({ user }, { status: 200 });
  } catch (err) {
    return Response.json({ user: null }, { status: 200 });
  }
}
