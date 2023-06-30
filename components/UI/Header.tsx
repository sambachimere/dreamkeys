import Link from "next/link";

type HeaderProps = {
  children?: React.ReactNode;
};

export function Header({ children }: HeaderProps) {
  return (
    <div className="w-full flex justify-center text-center">
      <div className="">
        <h3>User :</h3>
        <div className="space-x-4">
          {/* <Link href="/user">Account</Link> */}
          <Link href="/user/tenant">Locataire</Link>
          <Link href="/user/owner">Proprietaire</Link>
        </div>
      </div>
    </div>
  );
}
