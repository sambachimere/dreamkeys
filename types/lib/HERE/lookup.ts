export interface Lookup {
  title:                  ID;
  id:                     ID;
  politicalView:          ID;
  resultType:             string;
  houseNumberType:        string;
  addressBlockType:       string;
  localityType:           string;
  administrativeAreaType: string;
  houseNumberFallback:    boolean;
  address:                Address;
  position:               Position;
  access:                 Position[];
  mapView:                MapView;
  categories:             Category[];
  chains:                 Chain[];
  references:             Reference[];
  foodTypes:              Category[];
  contacts:               Contact[];
  openingHours:           OpeningHour[];
  timeZone:               TimeZone;
  extended:               Extended;
  phonemes:               Phonemes;
  streetInfo:             StreetInfo[];
  countryInfo:            CountryInfo;
}

export interface Position {
  lat: number;
  lng: number;
}

export interface Address {
  label:       ID;
  countryCode: ID;
  countryName: ID;
  stateCode:   ID;
  state:       ID;
  countyCode:  ID;
  county:      ID;
  city:        ID;
  district:    ID;
  subdistrict: ID;
  street:      ID;
  streets:     ID[];
  block:       ID;
  subblock:    ID;
  postalCode:  ID;
  houseNumber: ID;
  building:    ID;
}

export enum ID {
  String = "string",
}

export interface Category {
  id:      ID;
  name:    ID;
  primary: boolean;
}

export interface Chain {
  id: string;
}

export interface Contact {
  phone:    Email[];
  mobile:   Email[];
  tollFree: Email[];
  fax:      Email[];
  www:      Email[];
  email:    Email[];
}

export interface Email {
  label:      ID;
  value:      ID;
  categories: Category[];
}

export interface CountryInfo {
  alpha2: ID;
  alpha3: ID;
}

export interface Extended {
}

export interface MapView {
  west:  number;
  south: number;
  east:  number;
  north: number;
}

export interface OpeningHour {
  categories: Category[];
  text:       ID[];
  isOpen:     boolean;
  structured: Structured[];
}

export interface Structured {
  start:      ID;
  duration:   ID;
  recurrence: ID;
}

export interface Phonemes {
  placeName:   Block[];
  countryName: Block[];
  state:       Block[];
  county:      Block[];
  city:        Block[];
  district:    Block[];
  subdistrict: Block[];
  street:      Block[];
  block:       Block[];
  subblock:    Block[];
}

export interface Block {
  value:     ID;
  language:  ID;
  preferred: boolean;
}

export interface Reference {
  supplier: Chain;
  id:       ID;
}

export interface StreetInfo {
  baseName:           ID;
  streetType:         ID;
  streetTypePrecedes: boolean;
  streetTypeAttached: boolean;
  prefix:             ID;
  suffix:             ID;
  direction:          ID;
  language:           ID;
}

export interface TimeZone {
  name:      ID;
  utcOffset: ID;
}
