import { Mandates } from '@/services/client/mandates-legacy-service';
import { Profiles } from '@/services/server/profile-service';
import { Properties } from '@/services/server/properties-service';
import { MandateMetadata } from '@/types/database/profiles/mandata-metadata';

export type OnboardingMetadata = {
  currentProfile: Profiles['Row'];
  currentProperty: Properties['Row'];
  currentMandate: Mandates['Row'] & {
    mandate_metadata: MandateMetadata;
  };
};
