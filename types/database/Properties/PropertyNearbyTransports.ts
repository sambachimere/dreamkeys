export type PropertyNearbyTransports = {
  type: null | string;
  train_type: null | string;
  line: null | string;
  station: null | string;
  distance: null | number;
};

export enum PropertyTransportTypes {
  METRO = "METRO",
  BUS = "BUS",
  TRAIN = "TRAIN",
}
