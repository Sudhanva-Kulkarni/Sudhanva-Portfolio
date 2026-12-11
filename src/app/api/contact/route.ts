import { NextResponse } from 'next/server';
import { z } from 'zod';
import { profile } from '@/data/profile';

const contactSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters.').max(120),
  email: z.string().trim().email('Please provide a valid email address.').max(180),
  message: z
    .string()
    .trim()
    .min(10, 'Message must be at least 10 characters.')
    .max(4000),
});

/**
 * Handles portfolio contact submissions.
 * Uses Resend when RESEND_API_KEY is configured, otherwise forwards to FORMSPREE_ENDPOINT.
 */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid JSON request payload.' },
      { status: 400 }
    );
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0]?.message ?? 'Invalid input fields.';
    return NextResponse.json({ ok: false, error: firstIssue }, { status: 400 });
  }

  const { name, email, message } = parsed.data;
  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const formspreeEndpoint = process.env.FORMSPREE_ENDPOINT?.trim();

  if (resendApiKey) {
    const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || profile.email;
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL?.trim() || 'Portfolio <onboarding@resend.dev>';

    const resendRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `[Portfolio] New message from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      }),
    });

    if (!resendRes.ok) {
      return NextResponse.json(
        { ok: false, error: 'Email service failed to deliver message.' },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  }

  if (formspreeEndpoint) {
    const formspreeRes = await fetch(formspreeEndpoint, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name, email, message }),
    });

    if (!formspreeRes.ok) {
      return NextResponse.json(
        { ok: false, error: 'Contact provider rejected the submission.' },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  }

  return NextResponse.json(
    {
      ok: false,
      error:
        'Contact backend is not configured. Set FORMSPREE_ENDPOINT or RESEND_API_KEY in environment variables.',
    },
    { status: 503 }
  );
}
