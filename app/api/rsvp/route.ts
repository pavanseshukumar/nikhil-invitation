import { NextRequest, NextResponse } from 'next/server';
import { sendRSVPEmail } from '@/lib/email';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Basic validation
    if (!body.name || !body.email || !body.attending) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(body.email)) {
      return NextResponse.json(
        { error: 'Invalid email address' },
        { status: 400 }
      );
    }

    // Send email
    await sendRSVPEmail({
      name: body.name,
      email: body.email,
      phone: body.phone,
      guests: body.guests || 1,
      attending: body.attending,
      dietary: body.dietary,
      message: body.message,
    });

    return NextResponse.json(
      { success: true, message: 'RSVP received successfully' },
      { status: 200 }
    );
  } catch (error) {
    console.error('RSVP API error:', error);
    return NextResponse.json(
      { error: 'Failed to process RSVP' },
      { status: 500 }
    );
  }
}
