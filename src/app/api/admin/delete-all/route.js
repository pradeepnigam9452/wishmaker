import { NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import Wish from '@/models/Wish';
import { deleteAllInMemoryWishes } from '@/lib/inMemoryWishes';

export async function DELETE(req) {
  try {
    // 1. Clear in-memory wishes fallback
    deleteAllInMemoryWishes();

    // 2. Delete all documents in MongoDB
    const db = await connectToDatabase();
    let deletedCount = 0;

    if (db) {
      const result = await Wish.deleteMany({});
      deletedCount = result.deletedCount || 0;
    }

    return NextResponse.json({
      success: true,
      message: `All designs/wishes deleted successfully (${deletedCount} records removed from database).`,
      deletedCount,
    });
  } catch (error) {
    console.error('Error deleting all wishes:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to delete all wishes' },
      { status: 500 }
    );
  }
}
