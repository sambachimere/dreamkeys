export type OnboardingStep = {
  title: string;
  path: string;
  children?: OnboardingStep[];
};
