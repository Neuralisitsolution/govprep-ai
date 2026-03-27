import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import User from '@/models/User';
import { sendWelcomeEmail } from '@/lib/email';

export async function POST(request: NextRequest) {
  try {
    const { email, name } = await request.json();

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
      existingUser.unsubscribedAt = undefined;
      if (name) existingUser.name = name;
      await existingUser.save();
      console.log(`[Newsletter] Re-subscribed: ${email}`);

      // Send welcome email for re-subscribers too
      console.log(`[Newsletter] Sending welcome email to: ${email}`);
      sendWelcomeEmail(email, name || existingUser.name || '').then((success) => {
        if (success) console.log(`[Newsletter] Welcome email SENT to: ${email}`);
        else console.log(`[Newsletter] Welcome email FAILED for: ${email}`);
      }).catch((err) => {
        console.error(`[Newsletter] Welcome email ERROR for ${email}:`, err);
      });

      return NextResponse.json({ message: 'Successfully re-subscribed to newsletter' });
    }

    // Create new subscriber
    await User.create({
      email,
      name: name || undefined,
      subscribedToNewsletter: true,
    });
    console.log(`[Newsletter] New subscriber saved: ${email} (name: ${name || 'not provided'})`);

    // Send welcome email immediately after save - don't await to avoid blocking response
    console.log(`[Newsletter] Sending welcome email to: ${email}`);
    sendWelcomeEmail(email, name || '').then((success) => {
      if (success) console.log(`[Newsletter] Welcome email SENT successfully to: ${email}`);
      else console.log(`[Newsletter] Welcome email FAILED for: ${email}`);
    }).catch((err) => {
      console.error(`[Newsletter] Welcome email ERROR for ${email}:`, err);
    });

    return NextResponse.json({ message: 'Successfully subscribed to newsletter' });
  } catch (error) {
    console.error('[Newsletter] Signup error:', error);
    return NextResponse.json({ error: 'Failed to subscribe' }, { status: 500 });
  }
}
