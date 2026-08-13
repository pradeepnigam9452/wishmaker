import { NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import Wish from '@/models/Wish';
import { sampleWishes } from '@/lib/sampleWishes';
import { getInMemoryWish, updateInMemoryWish, deleteInMemoryWish } from '@/lib/inMemoryWishes';

export async function GET(req, { params }) {
  try {
    const { slug } = await params;
    const db = await connectToDatabase();

    if (db) {
      try {
        const wish = await Wish.findOneAndUpdate(
          { slug },
          { $inc: { views: 1 } },
          { new: true }
        );

        if (wish) {
          // Strip sensitive passwordHash before returning
          const wishObj = wish.toObject();
          delete wishObj.passwordHash;
          return NextResponse.json({ success: true, wish: wishObj });
        }
      } catch (dbErr) {
        console.warn('MongoDB query error for slug, falling back to in-memory:', dbErr.message);
      }
    }

    // Check in-memory store & sample wishes fallback
    const wishFallback = getInMemoryWish(slug);
    if (wishFallback) {
      const copy = { ...wishFallback };
      delete copy.passwordHash;
      return NextResponse.json({ success: true, wish: copy });
    }

    return NextResponse.json({ error: 'Wish not found' }, { status: 404 });
  } catch (error) {
    console.error('Error fetching wish by slug:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function PUT(req, { params }) {
  try {
    const { slug } = await params;
    const body = await req.json();

    // Update in-memory fallback store
    const updatedInMemory = updateInMemoryWish(slug, body);

    const db = await connectToDatabase();
    if (db) {
      try {
        const updatedWish = await Wish.findOneAndUpdate({ slug }, body, { new: true });
        if (updatedWish) {
          return NextResponse.json({ success: true, wish: updatedWish });
        }
      } catch (dbErr) {
        console.warn('MongoDB update error:', dbErr.message);
      }
    }

    if (updatedInMemory) {
      return NextResponse.json({ success: true, wish: updatedInMemory });
    }

    return NextResponse.json({ error: 'Wish not found' }, { status: 404 });
  } catch (error) {
    console.error('Error updating wish:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(req, { params }) {
  try {
    const { slug } = await params;

    // Delete from in-memory fallback store
    const deletedFromMemory = deleteInMemoryWish(slug);

    const db = await connectToDatabase();
    if (db) {
      try {
        await Wish.findOneAndDelete({ slug });
      } catch (dbErr) {
        console.warn('MongoDB delete error:', dbErr.message);
      }
    }

    return NextResponse.json({ success: true, message: 'Wish deleted successfully' });
  } catch (error) {
    console.error('Error deleting wish:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

