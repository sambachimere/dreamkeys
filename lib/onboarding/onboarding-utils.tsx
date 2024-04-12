import { OnboardingStep } from '@/types/core/onboarding/onboarding-step';

export function flattenOnboardingSteps(steps: OnboardingStep[]): OnboardingStep[] {
  return steps.reduce((acc, step) => {
    if (step.children) {
      acc.push(step);
      acc.push(...flattenOnboardingSteps(step.children));
    } else {
      acc.push(step);
    }

    return acc;
  }, []);
}

export function computedStepIndex(onboardingSteps: OnboardingStep[], onboardingStepToFind: OnboardingStep) {
  if (!onboardingSteps || !onboardingStepToFind) {
    return -1;
  }

  for (const [index, step] of onboardingSteps.entries()) {
    if (step.path === onboardingStepToFind.path) {
      return index;
    }

    if (step.children) {
      const childIndex = computedStepIndex(step.children, onboardingStepToFind);

      if (childIndex !== -1) {
        const childStepFraction = (childIndex + 1) / (step.children.length + 1);

        return index + childStepFraction; // [parentIndex].[childIndex] -> enables recursive depth compatibility & computation
      }
    }
  }

  return -1;
}
