"use client";

import { createClient as createClientInstance } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";
import { Properties } from "@/services/client/properties-service";
import { RealtimeChannel } from "@supabase/supabase-js";
import { useEffect, useState } from "react";

export type PropertyLiveVistorCountProps = {
  property: Properties["Row"];
  suffixMessage?: string;
  /** hex color code */
  bgColor?: string;
  classNames?: string;
};
export function PropertyLiveVistorCount({
  property,
  suffixMessage,
  bgColor = "#FF385D",
  classNames,
}: PropertyLiveVistorCountProps) {
  const supabase = createClientInstance();
  const [liveVisitorCount, setLiveVisitorCount] = useState(0);

  useEffect(() => {
    if (!property) return;
    const liveVisitorCountChannel$ = getLiveVisitorCount();

    return () => {
      liveVisitorCountChannel$.unsubscribe();
      return;
    };
  }, [property]);

  function getLiveVisitorCount(): RealtimeChannel {
    const propertyLiveVisitorCountChannel$ = supabase.channel(`property-${property.property_id}-live-visitors-count`);

    return propertyLiveVisitorCountChannel$
      .on("presence", { event: "sync" }, () => {
        console.log("Synced presence state: ", propertyLiveVisitorCountChannel$.presenceState());
        setLiveVisitorCount(Object.keys(propertyLiveVisitorCountChannel$.presenceState()).length);
      })
      .subscribe(async (status) => {
        if (status === "SUBSCRIBED") {
          await propertyLiveVisitorCountChannel$.track({ online_at: new Date().toISOString() });
        }
      });
  }

  return (
    <div className={cn(classNames, "flex items-center justify-center gap-4 px-8 text-black sm:gap-3 md:px-0")}>
      <div className="relative aspect-square h-3 w-3">
        <span
          className={cn(
            "duration-[2000ms] absolute left-0 top-0 aspect-square h-3 w-3 animate-ping rounded-full",
            `bg-[${bgColor}] shadow-[0px_0px_4px_1px_${bgColor}]`,
          )}
        ></span>
        <span
          className={cn(
            "absolute left-0 top-0 aspect-square h-3 w-3 rounded-full",
            `bg-[${bgColor}] shadow-[0px_0px_4px_1px_${bgColor}]`,
          )}
        ></span>
      </div>
      <p className="font-semibold">
        {liveVisitorCount}
        {suffixMessage ? (
          <span> {suffixMessage}</span>
        ) : (
          <span> {liveVisitorCount > 1 ? "personnes visitent" : "personne visite"} ce logement en ce moment</span>
        )}
      </p>
    </div>
  );
}
