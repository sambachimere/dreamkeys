import { DreamKeysOffers, DreamKeysOffersLevels } from '@/types/database/dreamkeys-services-types';

export type DreamKeysOffer = {
  id: string;
  offerType: DreamKeysOffers;
  offerLevel: DreamKeysOffersLevels;
};
