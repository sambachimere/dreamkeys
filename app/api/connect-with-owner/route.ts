import { ConnectEmailTemplate } from '@/components/templates/connect-email-template';
import { getSession } from '@/services/server/auth-service';
import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';

export async function POST(request: NextRequest) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: 'Email service is not configured.' }, { status: 503 });
  }

  const session = await getSession();
  if (!session?.user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { first_name, last_name, email, phone_number } = session.user.user_metadata || {};

  const formData = await request.formData();
  const owner_first_name = formData.get('owner_first_name') as string;
  const owner_last_name = formData.get('owner_last_name') as string;
  const owner_email = formData.get('owner_email') as string;
  const owner_phone_number = formData.get('owner_phone_number') as string;

  const from = process.env.RESEND_FROM_EMAIL || 'Mise en relation <no-reply@dreamkeys.iteru.agency>';
  const to = (process.env.RESEND_TO_EMAILS || 'contact@dreamkeys.com')
    .split(',')
    .map((addr) => addr.trim())
    .filter(Boolean);

  try {
    const resend = new Resend(apiKey);
    const data = await resend.emails.send({
      from,
      to,
      subject: 'Mise en relation avec un propriétaire',
      react: ConnectEmailTemplate({
        user_first_name: first_name,
        user_last_name: last_name,
        user_email: email,
        user_phone_number: phone_number,
        owner_first_name,
        owner_last_name,
        owner_email,
        owner_phone_number,
      }),
    });

    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error }, { status: 500 });
  }
}
