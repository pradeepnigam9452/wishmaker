import { NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import Wish from '@/models/Wish';
import { generateSlug } from '@/lib/slug';
import { sampleWishes } from '@/lib/sampleWishes';
import { saveInMemoryWish, getAllInMemoryWishes } from '@/lib/inMemoryWishes';
import bcrypt from 'bcryptjs';

export async function POST(req) {
  try {
    const body = await req.json();
    const {
      occasion,
      senderName,
      recipientName,
      title,
      message,
      images,
      music,
      theme,
      template,
      customColors,
      story,
      timeline,
      secretMessage,
      surpriseReveal,
      passwordProtected,
      password,
      countdown,
      isPublic
    } = body;

    if (!senderName || !recipientName || !title || !message) {
      return NextResponse.json(
        { error: 'Please provide sender name, recipient name, title, and personal message.' },
        { status: 400 }
      );
    }

    const slug = generateSlug(title, recipientName);

    let passwordHash = '';
    if (passwordProtected && password) {
      const salt = await bcrypt.genSalt(10);
      passwordHash = await bcrypt.hash(password, salt);
    }

    const wishData = {
      slug,
      occasion: occasion || 'Birthday',
      senderName,
      recipientName,
      title,
      message,
      images: Array.isArray(images) ? images : [],
      music: music || { url: '', filename: '', startTime: '00:00', autoPlayTrigger: 'Immediately' },
      theme: theme || 'Romantic',
      template: template || 'Romantic',
      customColors: customColors || {},
      story: Array.isArray(story) ? story : [],
      timeline: Array.isArray(timeline) ? timeline : [],
      secretMessage: secretMessage || { enabled: false },
      surpriseReveal: surpriseReveal || { enabled: true, countdown: true },
      passwordProtected: Boolean(passwordProtected),
      passwordHash,
      countdown: countdown || { enabled: false },
      isPublic: isPublic !== undefined ? Boolean(isPublic) : true,
      views: 0
    };

    // Save to in-memory fallback store
    saveInMemoryWish(wishData);

    const db = await connectToDatabase();

    if (db) {
      try {
        const newWish = await Wish.create(wishData);
        return NextResponse.json({ success: true, wish: newWish }, { status: 201 });
      } catch (dbErr) {
        console.warn('MongoDB save warning, using in-memory store:', dbErr.message);
        return NextResponse.json({ success: true, wish: wishData, note: 'Mock mode' }, { status: 201 });
      }
    } else {
      console.log('MongoDB not connected, returning in-memory wish object with slug:', slug);
      return NextResponse.json({ success: true, wish: wishData, note: 'Mock mode' }, { status: 201 });
    }
  } catch (error) {
    console.error('Error creating wish:', error);
    return NextResponse.json({ error: error.message || 'Failed to create wish' }, { status: 500 });
  }
}

export async function GET(req) {
  try {
    const db = await connectToDatabase();
    if (db) {
      try {
        const wishes = await Wish.find({}).sort({ createdAt: -1 }).limit(100);
        if (wishes && wishes.length > 0) {
          return NextResponse.json({ success: true, wishes });
        }
      } catch (dbErr) {
        console.warn('MongoDB find error, falling back to in-memory wishes:', dbErr.message);
      }
    }
    return NextResponse.json({ success: true, wishes: getAllInMemoryWishes(), note: 'Mock mode' });
  } catch (error) {
    console.error('Error fetching wishes:', error);
    return NextResponse.json({ success: true, wishes: getAllInMemoryWishes() });
  }
}

