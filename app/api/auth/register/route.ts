import { NextResponse } from 'next/server';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000/api/v1';

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Register user normally uses JSON payload
    const res = await fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: body.email,
        password: body.password,
        full_name: body.full_name,
        is_active: true,
        is_admin: false,
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      console.error('FastAPI Registration Error:', res.status, data);
      return NextResponse.json(
        { detail: data.detail || 'Registration failed' },
        { status: res.status }
      );
    }

    return NextResponse.json(data);
  } catch (error) {
    console.error('Registration error:', error);
    return NextResponse.json(
      { detail: 'Internal server error' },
      { status: 500 }
    );
  }
}
