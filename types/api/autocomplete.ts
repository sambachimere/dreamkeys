import { Autocomplete } from '../lib/HERE/autocomplete';

export enum AutocompleteTypes {
  ADDRESS = 'address',
  AREA = 'area',
  CITY = 'city',
  HOUSE_NUMBER = 'houseNumber',
  POSTAL_CODE = 'postalCode',
  STREET = 'street',
}

/** https://developer.here.com/documentation/geocoding-search-api/api-reference-swagger.html */
export type GETAutoCompleteParams = {
  /** search text */
  q: string;
  /** format {latitude},{longitude} -> -13.163068,-72.545128 (Machu Picchu Mountain, Peru) */
  atGeocode?: string;
  /** Format countryCode:{countryCode}[,{countryCode}] -> countryCode:CAN,MEX,USA */
  in?: string;
  /** Maximum number of results to be returned. */
  limit?: number;
  /** ALPHA cityLookup - Lookup cities by postal code */
  postalCodeMode?: string;
  /** Items Enum?: "area" | "city" | "postalCode" */
  types?: `${AutocompleteTypes}`;
  /** Select the preferred response language for result rendering from a list of BCP47 compliant Language Codes. String[] - commat-separated. */
  lang?: string;
  /** Toggle the political view. This parameter accepts a single ISO 3166-1 alpha-3 country code in all uppercase. */
  politicalView?: string;
  /** Select additional fields to be rendered in the response. */
  show?: 'streetInfo';
};
export type GETAutoCompleteResponse = {
  items: Autocomplete[];
};
