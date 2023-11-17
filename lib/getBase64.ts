import { getPlaiceholder } from "plaiceholder";

export async function getBase64(imageUrl: string) {
  try {
    const res = await fetch(imageUrl);

    if (!res.ok) {
      throw new Error(`Failed to fetch image: ${res.status} ${res.statusText}`);
    }

    const buffer = await res.arrayBuffer();

    const { base64 } = await getPlaiceholder(Buffer.from(buffer));

    //console.log(`base64: ${base64}`)

    return base64;
  } catch (e) {
    if (e instanceof Error) console.log(e.stack);
  }
}

export async function getBase64FromBlobUrl(imageUrl: string) {
  try {
    const res = await fetch(imageUrl);

    if (!res.ok) {
      throw new Error(`Failed to fetch image: ${res.status} ${res.statusText}`);
    }

    const buffer = await res.arrayBuffer();

    const { base64 } = await getPlaiceholder(Buffer.from(buffer));

    //console.log(`base64: ${base64}`)

    return base64;
  } catch (e) {
    if (e instanceof Error) console.log(e.stack);
  }
}

// export async function addBlurredDataUrls(images) {
//   // Make all requests at once instead of awaiting each one - avoiding waterfall
//   const base64Promises = images.map((image) => getBase64(image.url));

//   const base64Results = await Promise.all(base64Promises);

//   const imagesWithBlur = images.map((image, index) => {
//     image.blurredDataUrl = base64Results[index];
//     return image;
//   });

//   return imagesWithBlur;
// }

export async function addBlurredDataUrls(interventionMediaSrcMap) {
  const updatedMediaSrcMap = {};

  for (const [filePath, blobUrl] of Object.entries(interventionMediaSrcMap) as [string, string][]) {
    const blurredDataUrl = await getBase64FromBlobUrl(blobUrl);
    updatedMediaSrcMap[filePath] = blobUrl; // Retain original blob URL
    updatedMediaSrcMap[`${filePath}-blurred-data-url`] = blurredDataUrl; // Add blurred data URL
  }

  return updatedMediaSrcMap;
}
