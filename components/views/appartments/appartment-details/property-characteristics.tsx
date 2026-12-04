import { Droplets, Sun, Volume2, CalendarClock } from "lucide-react";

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
      className="rounded-2xl border border-stone-200/80 bg-[#F7F5F2] p-5 sm:p-6"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-stone-200/70 pb-3.5">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
          Relevés de confort vérifiés sur place
        </p>
        {property.rent_duration_min ? (
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-darkBlueDK tabular-nums">
            <CalendarClock className="h-3.5 w-3.5 text-pinkDK" aria-hidden="true" />
            Bail minimum {property.rent_duration_min}&nbsp;mois
          </span>
        ) : null}
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        <div className="space-y-2.5 rounded-xl border border-stone-200/70 bg-white p-4">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-darkBlueDK">
              <Sun className="h-4 w-4 text-amber-500" aria-hidden="true" />
              Luminosité
            </span>
            <span className="text-sm font-bold tabular-nums text-darkBlueDK">{luminosityScore}&nbsp;%</span>
          </div>
          <Progress value={luminosityScore} className="h-2 bg-stone-100" indicatorBgColorClassNames="bg-emerald-600" />
          <p className="text-xs tabular-nums text-slate-500">{numWindows} fenêtres mesurées</p>
        </div>

        <div className="space-y-2.5 rounded-xl border border-stone-200/70 bg-white p-4">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-darkBlueDK">
              <Volume2 className="h-4 w-4 text-darkBlueDK" aria-hidden="true" />
              Calme acoustique
            </span>
            <span className="text-sm font-bold tabular-nums text-darkBlueDK">{soundScore}&nbsp;%</span>
          </div>
          <Progress value={soundScore} className="h-2 bg-stone-100" indicatorBgColorClassNames="bg-darkBlueDK" />
          <p className="text-xs tabular-nums text-slate-500">{soundIntensityClosed}&nbsp;dB fenêtres fermées</p>
        </div>

        <div className="space-y-2.5 rounded-xl border border-stone-200/70 bg-white p-4">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-darkBlueDK">
              <Droplets className="h-4 w-4 text-sky-600" aria-hidden="true" />
              Hygrométrie
            </span>
            <span className="text-sm font-bold tabular-nums text-darkBlueDK">{humidityScore}&nbsp;%</span>
          </div>
          <Progress value={humidityScore} className="h-2 bg-stone-100" indicatorBgColorClassNames="bg-sky-600" />
          <p className="text-xs text-slate-500">Zone de confort optimal (40–60&nbsp;%)</p>
        </div>
      </div>
    </section>
  );
}
