/** Generated with https://app.quicktype.io/?l=ts */
export interface Autocomplete {
  title: string;
  id: string;
  language: string;
  resultType: string;
  localityType: string;
  address: AutocompleteAddress;
  highlights: Highlights;
}

export interface AutocompleteAddress {
  label: string;
  countryCode: string;
  countryName: string;
  stateCode?: string;
  state?: string;
  county: string;
  city: string;
  postalCode: string;
  district?: string;
  countyCode?: string;
}

export interface Highlights {
  title: Title[];
  address: HighlightsAddress;
}

export interface HighlightsAddress {
  label: Title[];
  city?: Title[];
  district?: Title[];
}

export interface Title {
  start: number;
  end: number;
}
