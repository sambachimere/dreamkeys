import { QuestionEmailTemplate } from '@/components/templates/question-email-template';
import { getSession } from '@/services/server/auth-service';
import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';

// TODO UNCOMMENT
// const resend = new Resend(process.env.RESEND_API_KEY);

// export async function POST(request: NextRequest) {
//   if (request.method !== "POST") {
//     return new NextResponse("Method Not Allowed", {
//       headers: { Allow: "POST" },
//       status: 405,
//     });
//   }

//   const session = await getSession();
//   // console.log("/api/question -> session", session);
//   const { first_name, last_name, email, phone_number } = session?.user?.user_metadata;

//   const formData = await request.formData();
//   const question = formData.get("question") as string;
//   // console.log("/api/question", question);

//   try {
//     const data = await resend.emails.send({
//       from: "Question Form <developer@dreamkeys.com>",
//       to: ["developer@dreamkeys.com", "direction@dreamkeys.com"],
//       subject: "Question",
//       react: QuestionEmailTemplate({
//         first_name: first_name,
//         last_name: last_name,
//         email: email,
//         phone_number: phone_number,
//         question: question,
//       }),
//     });
//     // console.log("/api/question -> data", data);
//     return NextResponse.json(data);
//   } catch (error) {
//     return NextResponse.json({ error });
//   }
// }
