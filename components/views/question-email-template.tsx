interface QuestionEmailTemplateProps {
  first_name: string;
  last_name: string;
  email: string;
  phone_number: string;
  question: string;
}

export const QuestionEmailTemplate: React.FC<Readonly<QuestionEmailTemplateProps>> = ({
  first_name,
  last_name,
  email,
  phone_number,
  question,
}) => (
  <div>
    <h1>
      From: {first_name} {last_name}
    </h1>
    <p>Email: {email}</p>
    <p>Phone Number: {phone_number}</p>
    <div>
      <p>Question :</p>
      <p>{question}</p>
    </div>
  </div>
);
