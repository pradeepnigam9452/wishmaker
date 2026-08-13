import { NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import Wish from '@/models/Wish';
import { sampleWishes } from '@/lib/sampleWishes';
import { getAllInMemoryWishes } from '@/lib/inMemoryWishes';

export async function GET() {
  try {
    const db = await connectToDatabase();

    if (!db) {
      const wishesData = getAllInMemoryWishes();
      const totalWishes = wishesData.length;
      const birthdayWishes = wishesData.filter(w => w.occasion === 'Birthday').length;
      const anniversaryWishes = wishesData.filter(w => w.occasion === 'Anniversary').length;
      const loveWishes = wishesData.filter(w => ['Love', 'Romantic', 'Proposal', "Valentine's Day"].includes(w.occasion)).length;
      const totalImages = wishesData.reduce((acc, curr) => acc + (curr.images?.length || 0), 0);
      const totalMusicUploads = wishesData.filter(w => w.music?.url).length;

      return NextResponse.json({
        totalWishes,
        todaysWishes: wishesData.length > 0 ? 1 : 0,
        birthdayWishes,
        anniversaryWishes,
        loveWishes,
        totalImages,
        totalMusicUploads,
        mode: 'sample'
      });
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const [
      totalWishes,
      todaysWishes,
      birthdayWishes,
      anniversaryWishes,
      loveWishes,
      allWishes
    ] = await Promise.all([
      Wish.countDocuments(),
      Wish.countDocuments({ createdAt: { $gte: today } }),
      Wish.countDocuments({ occasion: 'Birthday' }),
      Wish.countDocuments({ occasion: 'Anniversary' }),
      Wish.countDocuments({ occasion: { $in: ['Love', 'Romantic', 'Proposal', 'Valentine\'s Day'] } }),
      Wish.find({}, 'images music')
    ]);

    const totalImages = allWishes.reduce((acc, curr) => acc + (curr.images?.length || 0), 0);
    const totalMusicUploads = allWishes.filter(w => w.music?.url).length;

    return NextResponse.json({
      totalWishes,
      todaysWishes,
      birthdayWishes,
      anniversaryWishes,
      loveWishes,
      totalImages,
      totalMusicUploads,
      mode: 'live'
    });
  } catch (error) {
    console.error('Error fetching admin stats:', error);
    const wishesData = getAllInMemoryWishes();
    return NextResponse.json({
      totalWishes: wishesData.length,
      todaysWishes: 1,
      birthdayWishes: wishesData.filter(w => w.occasion === 'Birthday').length,
      anniversaryWishes: wishesData.filter(w => w.occasion === 'Anniversary').length,
      loveWishes: wishesData.filter(w => ['Love', 'Romantic', 'Proposal', "Valentine's Day"].includes(w.occasion)).length,
      totalImages: wishesData.reduce((acc, curr) => acc + (curr.images?.length || 0), 0),
      totalMusicUploads: wishesData.filter(w => w.music?.url).length,
      mode: 'fallback'
    });
  }
}

