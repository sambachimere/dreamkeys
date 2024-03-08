interface ConnectEmailTemplateProps {
  user_first_name: string;
  user_last_name: string;
  user_email: string;
  user_phone_number: string;
  owner_first_name: string;
  owner_last_name: string;
  owner_email: string;
  owner_phone_number: string;
}

export const ConnectEmailTemplate: React.FC<
  Readonly<ConnectEmailTemplateProps>
> = ({
  user_first_name,
  user_last_name,
  user_email,
  user_phone_number,
  owner_first_name,
  owner_last_name,
  owner_email,
  owner_phone_number,
}) => (
  <div>
    <div>
      <h1>
        From: {user_first_name} {user_last_name}
      </h1>
      <p>Email: {user_email}</p>
      <p>Phone Number: {user_phone_number}</p>
    </div>
    <div>
      <h1>Owner informations:</h1>
      <p>Owner First Name: {owner_first_name}</p>
      <p>Owner Last Name: {owner_last_name}</p>
      <p>Owner Email: {owner_email}</p>
      <p>Owner Phone Number: {owner_phone_number}</p>
    </div>
  </div>
);
