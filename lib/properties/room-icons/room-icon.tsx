import { BalconIcon } from '@/components/ui/custom/svgs/room-icons/balcon-icon';
import { BathroomIcon } from '@/components/ui/custom/svgs/room-icons/bathroom-icon';
import { BedroomIcon } from '@/components/ui/custom/svgs/room-icons/bedroom-icon';
import { DiningRoomIcon } from '@/components/ui/custom/svgs/room-icons/dining-room-icon';
import { DressingIcon } from '@/components/ui/custom/svgs/room-icons/dressing-icon';
import { EntryIcon } from '@/components/ui/custom/svgs/room-icons/entry-icon';
import { GardenIcon } from '@/components/ui/custom/svgs/room-icons/garden-icon';
import { KitchenIcon } from '@/components/ui/custom/svgs/room-icons/kitchen-icon';
import { LivingRoomIcon } from '@/components/ui/custom/svgs/room-icons/living-room-icon';
import { OtherIcon } from '@/components/ui/custom/svgs/room-icons/other-icon';
import { RoomType } from '@/types/database/Properties/RoomType';
import { WindowIcon } from '@heroicons/react/24/outline';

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
