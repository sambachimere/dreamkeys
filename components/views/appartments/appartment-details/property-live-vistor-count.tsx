"use client";

import { createClient as createClientInstance } from "@/lib/supabase/client";
import { Properties } from "@/services/client/properties-service";
import { RealtimeChannel } from "@supabase/supabase-js";
import { useEffect, useState } from "react";

export type PropertyLiveVistorCountProps = {
  property: Properties["Row"];
};
export function PropertyLiveVistorCount({ property }: PropertyLiveVistorCountProps) {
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
    <div className="mb-4 flex items-center justify-center gap-4 px-8 text-black sm:gap-3 md:px-0">
      <span className="aspect-square w-3 rounded-full bg-[#50FB94] shadow-[0px_0px_4px_1px_#50FB94]"></span>
      <p className="font-semibold">
        {liveVisitorCount} {liveVisitorCount > 1 ? "personnes visitent" : "personne visite"} ce logement en ce moment
      </p>
    </div>
  );
}
