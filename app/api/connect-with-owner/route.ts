import { ConnectEmailTemplate } from '@/components/templates/connect-email-template';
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
//   // console.log("/api/connect-with-owner -> session", session);
//   const { first_name, last_name, email, phone_number } = session?.user?.user_metadata;

//   const formData = await request.formData();
//   const owner_first_name = formData.get("owner_first_name") as string;
//   const owner_last_name = formData.get("owner_last_name") as string;
//   const owner_email = formData.get("owner_email") as string;
//   const owner_phone_number = formData.get("owner_phone_number") as string;
//   // console.log("/api/connect-with-owner -> formData", formData);

//   try {
//     const data = await resend.emails.send({
//       from: "Mise en relation <developer@dreamkeys.com>",
//       to: ["developer@dreamkeys.com", "direction@dreamkeys.com"],
//       subject: "Mise en relation avec un propriétaire",
//       react: ConnectEmailTemplate({
//         user_first_name: first_name,
//         user_last_name: last_name,
//         user_email: email,
//         user_phone_number: phone_number,
//         owner_first_name: owner_first_name,
//         owner_last_name: owner_last_name,
//         owner_email: owner_email,
//         owner_phone_number: owner_phone_number,
//       }),
//     });
//     // console.log("/api/connect-with-owner -> data", data);
//     return NextResponse.json(data);
//   } catch (error) {
//     return NextResponse.json({ error });
//   }
// }
