import { BalconIcon } from "@/components/UI/svg/room-icons/balcon-icon";
import { BathroomIcon } from "@/components/UI/svg/room-icons/bathroom-icon";
import { BedroomIcon } from "@/components/UI/svg/room-icons/bedroom-icon";
import { DiningRoomIcon } from "@/components/UI/svg/room-icons/dining-room-icon";
import { DressingIcon } from "@/components/UI/svg/room-icons/dressing-icon";
import { EntryIcon } from "@/components/UI/svg/room-icons/entry-icon";
import { GardenIcon } from "@/components/UI/svg/room-icons/garden-icon";
import { KitchenIcon } from "@/components/UI/svg/room-icons/kitchen-icon";
import { LivingRoomIcon } from "@/components/UI/svg/room-icons/living-room-icon";
import { OtherIcon } from "@/components/UI/svg/room-icons/other-icon";
import { RoomType } from "@/types/database/Properties/RoomType";
import { WindowIcon } from "@heroicons/react/24/outline";

export const RoomIconMap = {
  [RoomType.Balcon]: <BalconIcon />,
  [RoomType.Bathroom]: <BathroomIcon />,
  [RoomType.Bedroom]: <BedroomIcon />,
  [RoomType.DiningRoom]: <DiningRoomIcon />,
  [RoomType.Dressing]: <DressingIcon />,
  [RoomType.Entry]: <EntryIcon />,
  [RoomType.Garden]: <GardenIcon />,
  [RoomType.Kitchen]: <KitchenIcon />,
  [RoomType.LivingRoom]: <LivingRoomIcon />,
  [RoomType.Window]: <WindowIcon />,
  [RoomType.Other]: <OtherIcon />,
};
