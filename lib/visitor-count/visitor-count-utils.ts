import { Properties } from "@/services/client/properties-service";
import { getMinutes } from "date-fns";

export function getFakeVisitorCountIncrementByProperty(property: Properties["Row"]): number {
  const minimumCount = 7;
  const propertyBasedOffset = property.property_id % 9;
  const minuteBasedOffset = Math.ceil(getMinutes(new Date()) / 10) % 3;
  const fakeCountIncrement = minimumCount + propertyBasedOffset + minuteBasedOffset;

  return fakeCountIncrement;
}
