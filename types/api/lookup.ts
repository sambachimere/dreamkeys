import { Lookup } from "../lib/HERE/lookup";

/** https://developer.here.com/documentation/geocoding-search-api/api-reference-swagger.html */
export type GETLookUpParams = {
  /** Location ID, which is the ID of a result item eg. of a Discover request */
  id: string;
  /** Select the preferred response language for result rendering from a list of BCP47 compliant Language Codes. String[] - commat-separated. */
  lang?: string;
  /** Toggle the political view. This parameter accepts a single ISO 3166-1 alpha-3 country code in all uppercase. */
  politicalView?: string;
  /** Select additional fields to be rendered in the response. */
  show?: "streetInfo";
};
export type GETLookUpResponse = Lookup;
