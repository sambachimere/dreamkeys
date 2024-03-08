'use client';

import { useState } from 'react';
import { AuthModal } from '@/components/ui/custom/modals/auth-modal';
import { ContactModal } from '@/components/ui/custom/modals/contact-modal';
import { Faq } from '@/components/views/website/faq';
import { ProvenSuccess } from '@/components/views/website/proven-success';
import { HomeHero } from '@/components/views/website/home/home-hero';
import { CustomerReview } from '@/components/views/website/home/customer-review';
import { ApplicationExplaination } from '@/components/views/website/home/application-explaination';
import { SellsSpeech } from '@/components/views/website/home/sells-speech';
import { UserJourney } from '@/components/views/website/home/user-journey';
import { SpotlightProperties } from '@/components/views/website/home/spotlight-properties';
import { Properties } from '@/services/client/properties-service';
import { Profiles } from '@/services/client/profile-service';

export type HomePageProps = {
  userProfile: Profiles['Row'];
  featuredProperties: Properties['Row'][];
};
export function HomePage({ userProfile, featuredProperties }) {
  const [showModalSignInAccess, setShowModalSignInAcces] = useState(false);
  const [openContactModal, setOpenContactModal] = useState(false);
  const [ownerTabIsActive, setOwnerTabIsActive] = useState(false);

  return (
    <div className="">
      <HomeHero />

      <SpotlightProperties featuredProperties={featuredProperties} />

      <UserJourney
        ownerTabIsActive={ownerTabIsActive}
        setOwnerTabIsActive={setOwnerTabIsActive}
      />

      <SellsSpeech />

      <CustomerReview />

      <ApplicationExplaination
        ownerTabIsActive={ownerTabIsActive}
        setOwnerTabIsActive={setOwnerTabIsActive}
      />

      <div className="space-y-5 px-5 py-10 md:space-y-10 md:py-20">
        <div className="pb-5 md:pb-10">
          <h2 className="text-center text-2xl font-semibold leading-normal text-blackDK md:text-4xl lg:text-5xl">
            Des questions ? Voici des réponses.
          </h2>
        </div>
        <Faq />
      </div>

      <ProvenSuccess />

      <AuthModal
        openModal={showModalSignInAccess}
        setOpenModal={setShowModalSignInAcces}
        noRedirection
      />
      <ContactModal
        openContactModal={openContactModal}
        setOpenContactModal={() => setOpenContactModal(!openContactModal)}
      />
    </div>
  );
}
