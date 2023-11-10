import { FinanceLayout } from "./finance-layout";

export default async function Layout({ children }: { children: React.ReactNode }) {
  return <FinanceLayout>{children}</FinanceLayout>;
}
