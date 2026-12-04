"use client";

import { useState } from "react";
import { Faq } from "@/components/views/website/faq";
import { ProvenSuccess } from "@/components/views/website/proven-success";
import { HomeHero } from "@/components/views/website/home/home-hero";
import { CustomerReview } from "@/components/views/website/home/customer-review";
import { ApplicationExplaination } from "@/components/views/website/home/application-explaination";
import { SellsSpeech } from "@/components/views/website/home/sells-speech";
import { UserJourney } from "@/components/views/website/home/user-journey";
import { SpotlightProperties } from "@/components/views/website/home/spotlight-properties";
import { Properties } from "@/services/client/properties-service";
import { Profiles } from "@/services/client/profile-service";
import { initI18n } from "@/i18n/i18n";

initI18n();

export type HomePageProps = {
  userProfile: Profiles["Row"];
  featuredProperties: Properties["Row"][];
};
export function HomePage({ userProfile, featuredProperties }) {
  const [ownerTabIsActive, setOwnerTabIsActive] = useState(false);

  return (
    <div className="">
      <HomeHero />

      <SpotlightProperties featuredProperties={featuredProperties} />

      <UserJourney ownerTabIsActive={ownerTabIsActive} setOwnerTabIsActive={setOwnerTabIsActive} />

      <SellsSpeech />

      <CustomerReview />

      <ApplicationExplaination ownerTabIsActive={ownerTabIsActive} setOwnerTabIsActive={setOwnerTabIsActive} />

      <Faq />

      <ProvenSuccess />
    </div>
  );
}
