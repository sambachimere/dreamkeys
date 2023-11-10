import { EditLayout } from "@/app/user/owner/edit/edit-layout";

export default async function Layout({ children }: { children: React.ReactNode }) {
  return <EditLayout>{children}</EditLayout>;
}
