import { getSession } from "@/services/server/auth-service";
import { OwnerCreateInterventionPage } from "./owner-create-intervention-page";
import {
  getUserPropertiesWithAllRelations,
  getPropertyImagesUrlsFromStorage,
} from "@/services/server/properties-service";
import { ClientSideWrapper } from "@/components/utils/client-side-wrapper";

type Props = {};

export default async function Page({}: Props) {
  const session = await getSession();

  // const userProperties = (await getUserPropertiesWithAllRelations({ userId: session.user.id })) || [];
  // const imageFetchPromises = userProperties.map((property) => getPropertyImagesUrlsFromStorage(property.property_id));

  // const imagesResults = await Promise.all(imageFetchPromises);
  // const propertiesImages = {};

  // userProperties.forEach((property, index) => {
  //   propertiesImages[property.property_id] = imagesResults[index];
  // });

  return (
    <ClientSideWrapper>
      <OwnerCreateInterventionPage session={session} />
    </ClientSideWrapper>
  );
}
