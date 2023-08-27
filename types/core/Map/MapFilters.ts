export type MapFilters = {
  price: {
    min: number;
    max: number;
  };
  surface: {
    min: number;
    max: number;
  };
  /**
   * @example ["1", "2", "3", "4", "5", "studio"]
   */
  nbRooms: string[];
  nbFloor: {
    min: number;
    max: number;
  };
  /**
   * typeof PropertyFurnitures[]
   * @example ["FURNISHED", "NOT_FURNISHED", "PARTIALLY_FURNISHED"]
   */
  furnitures: string[];
  hasGarage: Boolean;
  hasElevator: Boolean;
};
