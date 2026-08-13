import { NextResponse } from 'next/server';
import { uploadToCloudinary } from '@/lib/cloudinary';

export async function POST(req) {
  try {
    const formData = await req.formData();
    const file = formData.get('file') || formData.get('music');

    if (!file) {
      return NextResponse.json({ error: 'No audio file provided' }, { status: 400 });
    }

    if (typeof file === 'string') {
      return NextResponse.json({ success: true, url: file, filename: 'Audio Track' });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Limit 15MB
    if (buffer.length > 15 * 1024 * 1024) {
      return NextResponse.json({ error: 'Audio file size exceeds 15MB limit' }, { status: 400 });
    }

    const url = await uploadToCloudinary(buffer, 'wishmakerz/music', 'video');

    return NextResponse.json({
      success: true,
      url: url,
      filename: file.name || 'Custom Track.mp3'
    });
  } catch (error) {
    console.error('Audio upload error:', error);
    return NextResponse.json({ error: error.message || 'Music upload failed' }, { status: 500 });
  }
}
