import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import User from '@/models/User';

export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json();

    if (!email || typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'Please enter a valid email address' }, { status: 400 });
    }

    await connectDB();

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      if (existingUser.subscribedToNewsletter) {
        return NextResponse.json({ error: 'This email is already subscribed' }, { status: 409 });
      }
      existingUser.subscribedToNewsletter = true;
      await existingUser.save();
      return NextResponse.json({ message: 'Successfully re-subscribed to newsletter' });
    }

    await User.create({ email, subscribedToNewsletter: true });

    return NextResponse.json({ message: 'Successfully subscribed to newsletter' });
  } catch (error) {
    console.error('Newsletter signup error:', error);
    return NextResponse.json({ error: 'Failed to subscribe' }, { status: 500 });
  }
}
