import { getSession } from "@/services/server/auth-service";
import { CreateInterventionPage } from "./owner-create-intervention-page";
import { getUserPropertiesWithAllRelations, getPropertyImagesUrlsFromStorage } from "@/services/server/properties-service";

type Props = {};

export default async function Page({}: Props) {
  const session = await getSession();

  const userProperties = (await getUserPropertiesWithAllRelations({ userId: session.user.id })) || [];

  const imageFetchPromises = userProperties.map((property) => getPropertyImagesUrlsFromStorage(property.property_id));
  const imagesResults = await Promise.all(imageFetchPromises);
  const propertiesImages = {};
  userProperties.forEach((property, index) => {
    propertiesImages[property.property_id] = imagesResults[index];
  });

  // console.log("propertyImages", propertyImages);

  return <CreateInterventionPage session={session} propertiesImages={propertiesImages} />;
}
