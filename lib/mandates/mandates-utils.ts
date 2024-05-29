import { Mandates, MandatesWithAllRelations } from "@/services/supabase/mandates/mandates-service";

export function truncateMnadateRelationships(mandatesWithAllRelations: MandatesWithAllRelations): Mandates["Row"] {
  const _mandate = structuredClone({ ...mandatesWithAllRelations });

  delete _mandate.profiles;
  delete _mandate.properties;

  return _mandate;
}
