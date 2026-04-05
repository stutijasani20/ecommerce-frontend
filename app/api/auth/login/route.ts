import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000/api/v1';

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // FastAPI OAuth2PasswordRequestForm expects form-encoded data
    const formData = new URLSearchParams();
    if (body.email) formData.append('username', body.email);
    if (body.password) formData.append('password', body.password);

    const tokenRes = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: formData.toString(),
    });

    const tokenData = await tokenRes.json();

    if (!tokenRes.ok) {
      return NextResponse.json(
        { detail: tokenData.detail || 'Login failed' },
        { status: tokenRes.status },
      );
    }

    const accessToken: string = tokenData.access_token;

    // Persist in HTTP-only cookie (protects against XSS reading via document.cookie)
    const cookieStore = await cookies();
    cookieStore.set({
      name: 'access_token',
      value: accessToken,
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60, // 1 hour — matches inactivity timeout
    });

    // Fetch user profile
    const meRes = await fetch(`${API_URL}/users/me`, {
      headers: { Authorization: `Bearer ${accessToken}` },
    });

    if (!meRes.ok) {
      return NextResponse.json({ detail: 'Could not retrieve user profile' }, { status: 500 });
    }

    const user = await meRes.json();

    // Return both user and token so the client can hydrate the axios interceptor
    return NextResponse.json({ user, token: accessToken });
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json({ detail: 'Internal server error' }, { status: 500 });
  }
}
