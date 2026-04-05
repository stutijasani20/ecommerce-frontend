import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000/api/v1';

export async function GET() {
  try {
    const cookieStore = await cookies();
    const tokenCookie = cookieStore.get('access_token');

    if (!tokenCookie?.value) {
      return NextResponse.json({ detail: 'Not authenticated' }, { status: 401 });
    }

    const token = tokenCookie.value;

    const meRes = await fetch(`${API_URL}/users/me`, {
      headers: { Authorization: `Bearer ${token}` },
      cache: 'no-store',
    });

    if (!meRes.ok) {
      if (meRes.status === 401) {
        cookieStore.delete('access_token');
      }
      return NextResponse.json({ detail: 'Token invalid or expired' }, { status: 401 });
    }

    const user = await meRes.json();

    // Return user + token so the client can re-hydrate the axios interceptor on refresh
    return NextResponse.json({ user, token });
  } catch (error) {
    console.error('Check auth error:', error);
    return NextResponse.json({ detail: 'Internal server error' }, { status: 500 });
  }
}
