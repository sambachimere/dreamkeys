import { OwnerCreatePropertyLayout } from "@/app/user/owner/properties/create/owner-create-property-layout";

export type OnboardingProps = {
  children?: React.ReactNode; // will be a page or nested layout
};
export default function OnboardingLayout({ children }: OnboardingProps) {
  return <OwnerCreatePropertyLayout>{children}</OwnerCreatePropertyLayout>;
}
