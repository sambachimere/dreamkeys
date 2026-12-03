import { QuestionEmailTemplate } from '@/components/templates/question-email-template';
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
  const question = formData.get('question') as string;

  const from = process.env.RESEND_FROM_EMAIL || 'Question Form <no-reply@dreamkeys.iteru.agency>';
  const to = (process.env.RESEND_TO_EMAILS || 'contact@dreamkeys.com')
    .split(',')
    .map((addr) => addr.trim())
    .filter(Boolean);

  try {
    const resend = new Resend(apiKey);
    const data = await resend.emails.send({
      from,
      to,
      subject: 'Question',
      react: QuestionEmailTemplate({
        first_name,
        last_name,
        email,
        phone_number,
        question,
      }),
    });

    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error }, { status: 500 });
  }
}
