import Image from 'next/image';
import TrustpilotStars from '@/public/logos/trustpilot-stars.svg';
import DreamKeysGreyLogo from '@/public/logos/grey-dreamkeys.svg';
import TenantTestimonial from '@/public/images/tenant-testimonial.png';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from '@/components/ui/carousel';

export type CustomerReviewProps = {
  children?: React.ReactNode;
};
export function CustomerReview({ children }: CustomerReviewProps) {
  return (
    <div>
      <div className="space-y-2 py-5 text-center text-2xl font-semibold text-blackDK md:py-10 md:text-4xl lg:text-5xl">
        <h2>Nos clients en parlent</h2>
        <h2>mieux que nous</h2>
      </div>

      <div className="mx-auto flex w-full flex-col items-center">
        <Carousel className="w-full md:max-w-4xl lg:max-w-6xl xl:max-w-7xl">
          <CarouselContent>
            {Array.from({ length: 5 }).map((_, index) => (
              <CarouselItem key={index}>
                {/* <div className="p-10 flex gap-20"> */}
                <div className="grid gap-10 p-5 sm:gap-20 sm:p-10 sm:pb-20 md:grid-cols-2 lg:grid-cols-3">
                  <div className="lg:col-span-2">
                    <div className="flex items-center justify-between">
                      <h1 className="h-20 text-[150px] leading-none text-[#C2C2C2] lg:h-40 lg:text-[250px]">
                        “
                      </h1>
                      <div>
                        <Image
                          src={TrustpilotStars}
                          alt="Trustpilot star"
                          className="w-32 lg:w-52"
                        />
                      </div>
                    </div>
                    <div className="space-y-5 text-justify lg:text-xl xl:space-y-10 xl:text-2xl">
                      <p>
                        Un appartement identique à celui de la visite virtuelle.
                      </p>
                      <p>
                        Avant lorsque je passais par des agence classiques, je
                        me retrouvais à visiter des logements qui ne ressemblait
                        jamais à l'annonce à cause des photos prises en grand
                        angle. Avec dreamkeys l'experience est differente et
                        immersive
                      </p>
                    </div>
                    <div className="mt-10 flex items-center justify-between gap-5 md:mt-20">
                      <div className="text-lg lg:text-xl xl:text-2xl">
                        <p className="font-semibold text-darkBlueDK">Justine</p>
                        <p>Retour expérience locataire</p>
                      </div>
                      <div>
                        <Image
                          src={DreamKeysGreyLogo}
                          alt="DreamKeys grey logo"
                          className="w-28"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="relative mx-3">
                    <CarouselPrevious className="-left-5" />
                    <Image
                      src={TenantTestimonial}
                      alt="DreamKeys grey logo"
                      className="mx-auto rounded-2xl"
                    />
                    <CarouselNext className="-right-5" />
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          {/* <CarouselPrevious />
          <CarouselNext /> */}
        </Carousel>
      </div>
    </div>
  );
}
