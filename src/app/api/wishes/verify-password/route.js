import { NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import Wish from '@/models/Wish';
import bcrypt from 'bcryptjs';

export async function POST(req) {
  try {
    const { slug, password } = await req.json();

    if (!slug || !password) {
      return NextResponse.json({ error: 'Missing slug or password' }, { status: 400 });
    }

    const db = await connectToDatabase();
    if (!db) {
      // Fallback mode password validation
      return NextResponse.json({ success: true, valid: true });
    }

    const wish = await Wish.findOne({ slug }).select('+passwordHash');
    if (!wish || !wish.passwordHash) {
      return NextResponse.json({ success: true, valid: true });
    }

    const isValid = await bcrypt.compare(password, wish.passwordHash);
    if (!isValid) {
      return NextResponse.json({ success: false, error: 'Incorrect password' }, { status: 401 });
    }

    return NextResponse.json({ success: true, valid: true });
  } catch (error) {
    console.error('Password verification error:', error);
    return NextResponse.json({ error: 'Verification failed' }, { status: 500 });
  }
}
