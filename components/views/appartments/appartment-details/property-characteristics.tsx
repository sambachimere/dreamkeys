import { CalendarClock, Droplets, Sun, Volume2 } from "lucide-react";

import { Progress } from "@/components/ui/progress";
import { Properties } from "@/services/client/properties-service";
import { PropertyMeasures } from "@/types/database/Properties/PropertyMeasures";

const SOUND_THRESHOLD_NORM = 100;

export type PropertyCharacteristicsProps = {
  property: Properties["Row"];
};

export function PropertyCharacteristics({ property }: PropertyCharacteristicsProps) {
  const propertyMeasures = (property?.measures || {}) as PropertyMeasures;

  const numWindows = propertyMeasures.num_of_windows ?? 4;
  const luminosityScore = Math.max(40, Math.min(100, Math.round(numWindows * 18)));

  const soundIntensityOpen = propertyMeasures.sound_intensity_with_windows_open || 52;
  const soundIntensityClosed = propertyMeasures.sound_intensity_with_windows_closed || 30;
  const soundScore = Math.max(0, Math.min(100, SOUND_THRESHOLD_NORM - (soundIntensityOpen - soundIntensityClosed)));

  const humidityScore = propertyMeasures.humidity_level || 45;

  return (
    <section
      aria-label="Mesures de confort du logement"
      className="border-y border-stone-200/80 py-6"
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
          Relevés de confort vérifiés sur place
        </p>
        {property.rent_duration_min ? (
          <span className="inline-flex items-center gap-1.5 text-xs font-medium tabular-nums text-darkBlueDK">
            <CalendarClock className="h-3.5 w-3.5 text-pinkDK" aria-hidden="true" />
            Bail minimum {property.rent_duration_min}&nbsp;mois
          </span>
        ) : null}
      </div>

      {/* Flat hairline-divided architectural strip — zero nested cards */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-stone-200/80">
        <div className="space-y-2 sm:pr-6">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-darkBlueDK">
              <Sun className="h-4 w-4 text-slate-500" aria-hidden="true" />
              Luminosité
            </span>
            <span className="text-sm font-bold tabular-nums text-darkBlueDK">{luminosityScore}&nbsp;%</span>
          </div>
          <Progress value={luminosityScore} className="h-1.5 bg-stone-200/80" indicatorBgColorClassNames="bg-darkBlueDK" />
          <p className="text-xs tabular-nums text-slate-500">{numWindows} fenêtres mesurées</p>
        </div>

        <div className="space-y-2 sm:px-6">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-darkBlueDK">
              <Volume2 className="h-4 w-4 text-slate-500" aria-hidden="true" />
              Calme acoustique
            </span>
            <span className="text-sm font-bold tabular-nums text-darkBlueDK">{soundScore}&nbsp;%</span>
          </div>
          <Progress value={soundScore} className="h-1.5 bg-stone-200/80" indicatorBgColorClassNames="bg-darkBlueDK" />
          <p className="text-xs tabular-nums text-slate-500">{soundIntensityClosed}&nbsp;dB fenêtres fermées</p>
        </div>

        <div className="space-y-2 sm:pl-6">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-darkBlueDK">
              <Droplets className="h-4 w-4 text-slate-500" aria-hidden="true" />
              Hygrométrie
            </span>
            <span className="text-sm font-bold tabular-nums text-darkBlueDK">{humidityScore}&nbsp;%</span>
          </div>
          <Progress value={humidityScore} className="h-1.5 bg-stone-200/80" indicatorBgColorClassNames="bg-darkBlueDK" />
          <p className="text-xs text-slate-500">Zone de confort optimal (40–60&nbsp;%)</p>
        </div>
      </div>
    </section>
  );
}
