export type PropertyFurnitureAndEquipment = {
  equipement: {
    letter_box: null | boolean;
    machine_connection: null | boolean;
    intercom: null | boolean;
    washing_machine: null | boolean;
    separate_toilet: null | boolean;
  };
  bedding: {
    double_bed: null | boolean;
    sofa_bed: null | boolean;
    single_bed: null | boolean;
  };
  kitchen: {
    freezer: null | boolean;
    refrigerator: null | boolean;
    dishwasher: null | boolean;
    plates: null | boolean;
    oven: null | boolean;
    microwave: null | boolean;
  };
  furnishings: {
    chairs: null | boolean;
    dressing_room: null | boolean;
    desk: null | boolean;
    tv: null | boolean;
    table: null | boolean;
    sofa: null | boolean;
  };
};
