import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import User from '@/models/User';

export async function GET(request: NextRequest) {
  const email = request.nextUrl.searchParams.get('email');

  if (!email) {
    return new NextResponse(
      '<html><body style="font-family:Arial;text-align:center;padding:50px;"><h2>Invalid unsubscribe link</h2><p>No email address provided.</p></body></html>',
      { headers: { 'Content-Type': 'text/html' } }
    );
  }

  try {
    await connectDB();
    await User.findOneAndUpdate(
      { email },
      { subscribedToNewsletter: false, unsubscribedAt: new Date() }
    );

    return new NextResponse(
      `<html><body style="font-family:Arial;text-align:center;padding:50px;">
        <h2 style="color:#FF9933;">GovPrep AI</h2>
        <h3>Successfully Unsubscribed</h3>
        <p>You have been unsubscribed from GovPrep AI daily emails.</p>
        <p style="color:#64748b;margin-top:20px;">We'll miss you! You can always resubscribe from our website.</p>
        <a href="${process.env.NEXT_PUBLIC_SITE_URL || 'https://govprep.ai'}" style="display:inline-block;margin-top:20px;background:#FF9933;color:white;padding:10px 24px;border-radius:8px;text-decoration:none;">Visit GovPrep AI</a>
      </body></html>`,
      { headers: { 'Content-Type': 'text/html' } }
    );
  } catch (error) {
    console.error('Unsubscribe error:', error);
    return new NextResponse(
      '<html><body style="font-family:Arial;text-align:center;padding:50px;"><h2>Something went wrong</h2><p>Please try again later.</p></body></html>',
      { status: 500, headers: { 'Content-Type': 'text/html' } }
    );
  }
}
