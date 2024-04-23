import { CreatePropertyStep } from "@/types/core/properties/create-properties/create-properties-step";

export function flattenOwnerCreatePropertySteps(steps: CreatePropertyStep[]): CreatePropertyStep[] {
  return steps.reduce((acc, step) => {
    if (step.children) {
      step.path && acc.push(step);
      acc.push(...flattenOwnerCreatePropertySteps(step.children));
    } else {
      acc.push(step);
    }

    return acc;
  }, []);
}

export function computedStepIndex(
  createPropertiesSteps: CreatePropertyStep[],
  createPropertiesStepToFind: CreatePropertyStep,
) {
  if (!createPropertiesSteps || !createPropertiesStepToFind) {
    return -1;
  }

  for (const [index, step] of createPropertiesSteps.entries()) {
    if (step.path === createPropertiesStepToFind.path) {
      return index;
    }

    if (step.children) {
      const childIndex = computedStepIndex(step.children, createPropertiesStepToFind);

      if (childIndex !== -1) {
        const childStepFraction = (childIndex + 1) / (step.children.length + 1);

        return index + childStepFraction; // [parentIndex].[childIndex] -> enables recursive depth compatibility & computation
      }
    }
  }

  return -1;
}
