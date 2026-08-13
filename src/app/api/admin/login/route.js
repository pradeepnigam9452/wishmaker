import { NextResponse } from 'next/server';

export async function POST(req) {
  try {
    const { pin, email } = await req.json();

    // Fetch credentials from env or fallback
    const expectedPin = (process.env.ADMIN_PIN || '123456').trim();
    const expectedGmail = (process.env.ADMIN_Gmail || process.env.ADMIN_GMAIL || 'admin@gmail.com').trim().toLowerCase();

    const inputPin = (pin || '').trim();
    const inputEmail = (email || '').trim().toLowerCase();

    if (inputPin === expectedPin && inputEmail === expectedGmail) {
      return NextResponse.json({
        success: true,
        message: 'Admin authenticated successfully',
        token: 'authenticated-admin-session',
      });
    }

    return NextResponse.json(
      {
        success: false,
        error: 'Invalid Admin PIN or Admin Gmail address.',
      },
      { status: 401 }
    );
  } catch (error) {
    console.error('Admin login API error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error during login' },
      { status: 500 }
    );
  }
}
