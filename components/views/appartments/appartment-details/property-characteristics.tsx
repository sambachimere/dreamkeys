import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import { Properties } from '@/services/client/properties-service';
import { PropertyMeasures } from '@/types/database/Properties/PropertyMeasures';
import InformationCircleIcon from '@heroicons/react/24/outline/InformationCircleIcon';

/**
 * Actual threshold is 103db since 7 august 2017,
 * but rounded to 100 to prevent the needs for a cross-multiplication and percentage conversion
 */
const SOUND_THRESHOLD_NORM = 100;

export type PropertyCharacteristicsProps = {
  property: Properties['Row'];
};
export function PropertyCharacteristics({ property }: PropertyCharacteristicsProps) {
  const propertyMeasures = (property?.measures || {}) as PropertyMeasures;

  // Luminosity score
  const numWindows = propertyMeasures.num_of_windows ?? 3;
  const luminosityScore = Math.max(0, Math.min(100, (15 - numWindows) * 10));

  // Sound score
  const soundIntensityOpen = propertyMeasures.sound_intensity_with_windows_open || 0;
  const soundIntensityClosed = propertyMeasures.sound_intensity_with_windows_closed || 0;
  const soundScore = Math.max(0, SOUND_THRESHOLD_NORM - (soundIntensityOpen - soundIntensityClosed));

  // Humidity score
  const humidityScore = propertyMeasures.humidity_level || 0;

  return (
    <div className="property-characteristics grid rounded-xl bg-lightGrayDK p-4 md:grid-cols-[8fr_10fr]">
      <div className="flex flex-col gap-1 md:px-5 text-black">
        <p className="mb-2 text-lg font-bold ">{property.webpage_title}</p>
        {/* TODO */}
        <p className="text-base">{property.webpage_subtitle}</p>
        <p className="text-base">{property.floor}</p>
        <p className="text-base font-semibold ">Location minimum {property.rent_duration_min} mois</p>
      </div>

      <div
        className={cn(
          'mt-5 flex flex-col justify-center gap-2 border-t-2 border-gray-300 pt-5',
          'md:ml-5 md:mt-0 md:border-l-2 md:border-t-0 md:pl-5 md:pt-0',
        )}
      >
        <div className="grid grid-cols-[4fr_10fr] gap-3 text-black md:grid-cols-[3fr_10fr_4fr]">
          <div className="flex justify-end">
            <p className="text-base font-semibold">Luminosité</p>
          </div>
          <div className="flex items-center gap-2 text-black">
            <Progress value={luminosityScore} className="mx-2 h-3" indicatorBgColorClassNames="bg-[#21B86E]" />
            <p>{luminosityScore}%</p>
            <InformationCircleIcon className="ml-2 w-7 text-black" />
          </div>
          <div className="hidden items-center gap-2 text-gray-400 md:flex">
            <span className="h-4 border-l-2 border-gray-400"></span>
            <p>{propertyMeasures.num_of_windows} Fenêtres</p>
          </div>
        </div>

        <div className="grid grid-cols-[4fr_10fr] gap-3 text-black md:grid-cols-[3fr_10fr_4fr]">
          <div className="flex justify-end">
            <p className="text-base font-semibold">Son</p>
          </div>
          <div className="flex items-center gap-2 text-black">
            <Progress value={soundScore} className="mx-2 h-3" indicatorBgColorClassNames="bg-[#FFCF00]" />
            <p>{soundScore}%</p>
            <InformationCircleIcon className="ml-2 w-7 text-black" />
          </div>
          <div className="hidden items-center gap-2 text-gray-400 md:flex">
            <span className="h-4 border-l-2 border-gray-400"></span>
            <p>{propertyMeasures.sound_intensity_with_windows_closed}db</p>
          </div>
        </div>

        <div className="grid grid-cols-[4fr_10fr] gap-3 text-black md:grid-cols-[3fr_10fr_4fr]">
          <div className="flex justify-end">
            <p className="text-base font-semibold">Humidité</p>
          </div>
          <div className="flex items-center gap-2 text-black">
            <Progress value={humidityScore} className="mx-2 h-3" indicatorBgColorClassNames="bg-[#FA8388]" />
            <p>{humidityScore}%</p>
            <InformationCircleIcon className="ml-2 w-7 text-black" />
          </div>
        </div>
      </div>
    </div>
  );
}
